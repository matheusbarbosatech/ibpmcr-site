// Vercel Serverless Function — Proxy seguro CORS-free para Expo Push API
// Permite que o Painel Pastoral Web (https://app-ibpmcr.vercel.app/admin) dispare
// notificações Push reais para os celulares dos membros sem bloqueio de CORS no navegador.

const SUPABASE_URL = 'https://vfqkvpylffeeeyvyceaj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_R1Bq_IdPBqwMTLmN1Thoww_FYgi1s7f';
const EXPO_PUSH_URL = 'https://exp.host/--/api/v2/push/send';

const ALLOWED_ORIGINS = new Set([
  'https://app-ibpmcr.vercel.app',
  'https://ibpm-carvalho-ramos.vercel.app',
  'http://localhost:8081',
  'http://localhost:4173',
  'http://127.0.0.1:4173',
]);

export default async function handler(req, res) {
  const origin = req.headers.origin || '';
  if (ALLOWED_ORIGINS.has(origin) || origin.endsWith('.vercel.app')) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://app-ibpmcr.vercel.app');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Valida JWT de usuário autenticado no Supabase da IBPMCR
  const authHeader = req.headers.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!bearer) {
    return res.status(401).json({ error: 'Autenticação necessária para disparar Push.' });
  }

  try {
    const userCheck = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${bearer}`,
      },
    });
    if (!userCheck.ok) {
      return res.status(401).json({ error: 'Sessão Supabase inválida ou expirada.' });
    }
  } catch (err) {
    return res.status(502).json({ error: 'Falha ao validar sessão Supabase.' });
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  const messages = Array.isArray(body.messages) ? body.messages : [];
  if (messages.length === 0) {
    return res.status(400).json({ error: 'Lista de mensagens vazia.' });
  }

  // Sanitiza e limita em lotes de 100 conforme especificação da Expo Push API
  const validMessages = messages
    .filter(
      (m) =>
        m &&
        typeof m.to === 'string' &&
        (m.to.startsWith('ExponentPushToken[') || m.to.startsWith('ExpoPushToken[')) &&
        typeof m.title === 'string' &&
        typeof m.body === 'string'
    )
    .slice(0, 500)
    .map((m) => ({
      to: m.to,
      title: m.title.slice(0, 120),
      body: m.body.slice(0, 320),
      sound: 'default',
      channelId: 'ibpmcr_geral',
      priority: 'high',
      data: m.data && typeof m.data === 'object' ? m.data : { route: '/inicio' },
    }));

  let sent = 0;
  const tickets = [];

  for (let i = 0; i < validMessages.length; i += 100) {
    const chunk = validMessages.slice(i, i + 100);
    const expoRes = await fetch(EXPO_PUSH_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Accept-encoding': 'gzip, deflate',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(chunk),
    });
    const expoJson = await expoRes.json().catch(() => ({}));
    if (expoRes.ok) {
      const dataArr = Array.isArray(expoJson.data) ? expoJson.data : [];
      sent += dataArr.filter((t) => t.status === 'ok').length || chunk.length;
      tickets.push(...dataArr);
    }
  }

  return res.status(200).json({
    ok: true,
    requested: validMessages.length,
    sent,
    tickets,
  });
}

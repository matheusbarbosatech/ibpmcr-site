export const SITE_URL = 'https://ibpm-carvalho-ramos.vercel.app';
export const APP_URL = 'https://app-ibpmcr.vercel.app';

export const CHURCH = {
  nomeCurto: 'IBPM Carvalho Ramos',
  nomeCompleto: 'Igreja Batista Pentecostal Mundial em Carvalho Ramos',
  lema: 'Uma igreja de coração ardente!',
  cnpj: '30.039.267/0002-34',
  endereco: 'Rua Punta Del Este, 18 — Campo Grande (Carvalho Ramos)',
  cidadeUf: 'Rio de Janeiro — RJ • CEP 23078-415',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Rua+Punta+Del+Este+18+Campo+Grande+Rio+de+Janeiro+RJ',
  googleMapsEmbed:
    'https://www.google.com/maps?q=Rua+Punta+Del+Este+18+Campo+Grande+Rio+de+Janeiro+RJ&output=embed',
  youtubeUrl: 'https://www.youtube.com/@ibpmcr',
  instagramUrl: 'https://www.instagram.com/ibpmcr',
  whatsappSecretaria: '5521964314263',
  pix: {
    chaveExibicao: '21 96431-4263',
    chaveEmv: '+5521964314263',
    banco: 'Banco Bradesco',
    titular: 'IBPM CARVALHO RAMOS',
    cidade: 'RIO DE JANEIRO',
    versiculo:
      '"Cada um dê conforme determinou em seu coração, não com pesar ou por obrigação, pois Deus ama quem dá com alegria."',
    versiculoRef: '2 Coríntios 9:7',
  },
  horariosFixos: [
    {
      dia: 'Domingo',
      horario: '09:00',
      titulo: 'EBD & Aulas de Batismo',
      detalhe: 'Escola Bíblica Dominical para todas as idades',
    },
    {
      dia: 'Domingo',
      horario: '18:00',
      titulo: 'Domingo de Celebração',
      detalhe: '1º Dom: Santa Ceia • Interpretação em LIBRAS • YouTube',
    },
    {
      dia: 'Segunda',
      horario: '19:30',
      titulo: 'RCA — Reunião de Corações Ardentes',
      detalhe: 'Pequenos grupos nos lares de Campo Grande',
    },
    {
      dia: 'Terça',
      horario: '19:00',
      titulo: 'Missões: Sopão Solidário',
      detalhe: 'Saída missionária na porta do templo',
    },
    {
      dia: 'Quarta',
      horario: '08:00',
      titulo: 'Jardim de Oração',
      detalhe: '08h às 09h • ideal para quem trabalha por escala',
    },
    {
      dia: 'Quarta',
      horario: '19:30',
      titulo: 'Quarta Profética',
      detalhe: 'Culto de Poder, Palavra e Milagres • YouTube',
    },
    {
      dia: 'Domingo',
      horario: '06:30',
      titulo: 'Missões: Café Social',
      detalhe: 'Acolhimento a pessoas em situação de rua',
    },
  ],
  appModules: [
    {
      num: '01 · IBPMCR PLAY (STREAMING)',
      titulo: 'Cultos ao vivo, Cortes, Kids sem anúncios e Anotações',
      desc: 'Assista às celebrações no YouTube sem sair do app, compartilhe cortes no WhatsApp, deixe as crianças na aba Kids segura e salve suas anotações da pregação.',
      img: '/images/app/play.webp',
      badge: 'IBPMCR PLAY • CULTOS, CORTES & KIDS',
      href: `${APP_URL}/videos`,
      cta: 'Abrir IBPMCR Play',
    },
    {
      num: '02 · IBPMCR JOGOS & SALINHA KIDS',
      titulo: 'Jogos bíblicos para adultos, jovens e crianças na salinha',
      desc: 'Termo Bíblico compartilhável no WhatsApp, Conexões, Quiz EBD, Ranking das RCAs + Modo Salinha Kids (3–5 e 6–10 anos) e Modo Professora para as aulas de domingo.',
      img: '/images/app/jogos.webp',
      badge: 'IBPMCR JOGOS • ADULTOS + SALINHA KIDS',
      href: `${APP_URL}/jogos`,
      cta: 'Jogar Agora',
    },
    {
      num: '03 · MODO CULTO & CHECK-IN KIDS',
      titulo: 'Tudo para acompanhar o culto e proteger as crianças',
      desc: 'Modo Culto de Domingo com Bíblia, Letras do Louvor & Harpa, Devocional de 3 min, Escalas de Voluntários e Check-in Seguro da Salinha Kids com código único K-XXX.',
      img: '/images/app/modo-culto.webp',
      badge: 'MODO CULTO • LOUVOR & CHECK-IN KIDS',
      href: `${APP_URL}/modo-culto`,
      cta: 'Abrir Modo Culto',
    },
    {
      num: '04 · CANTINA DIGITAL',
      titulo: 'Reserve antes do fim do culto e retire sem fila',
      desc: 'Cardápio do dia ao vivo editado pela equipe, PIX BACEN com valor exato (taxa zero) e senha expressa #74 para retirar no corredor sem confusão de troco.',
      img: '/images/app/cantina.webp',
      badge: 'CANTINA • FICHA #74 + PIX EXATO',
      href: `${APP_URL}/cantina`,
      cta: 'Abrir Cantina de Hoje',
    },
    {
      num: '05 · COMUNHÃO, ORAÇÃO & RCAS',
      titulo: 'Refúgio Silencioso em 1 toque, Mural e RCAs nos lares',
      desc: '5 botões anônimos para lutas invisíveis, Mural "Estou Orando", Gabinete Pastoral, RCAs por bairro, Face a Face no Sítio Peniel, Rifas, Profissionais e Batismo.',
      img: '/images/app/comunhao.webp',
      badge: 'COMUNHÃO • ORAÇÃO, RCAS & AÇÕES',
      href: `${APP_URL}/comunidade-hub`,
      cta: 'Abrir Comunhão',
    },
    {
      num: '06 · PIX 1-TOQUE & CARTEIRINHA',
      titulo: 'Contribuição identificada por projeto direto no Bradesco',
      desc: 'Escolha Dízimo, Oferta, Salinha Kids & EBD, Ação Social, Missões no Piauí ou Centro de Comunhão com valores rápidos, QR Code oficial e taxa zero.',
      img: '/images/app/pix.webp',
      badge: 'MEMBRO • PIX 1-TOQUE (TAXA ZERO)',
      href: `${APP_URL}/perfil`,
      cta: 'Contribuir pelo App',
    },
  ],
  timeline: [
    {
      ano: '2002 — 27 DE JUNHO DE 2009',
      titulo: 'O Primeiro Culto nos Lares',
      desc: 'Nascemos em oração na casa do irmão Júlio e da irmã Cátia, caminhando por uma pequena lojinha e garagem até a organização oficial da IBPM Carvalho Ramos.',
      highlight: false,
    },
    {
      ano: 'TEMPLO PRÓPRIO • CAMPO GRANDE',
      titulo: 'Rua Punta Del Este, 18',
      desc: 'Firmamos raízes com cultos em LIBRAS, Escola Bíblica Dominical, Jardim de Oração às quartas 08h, Café Social aos domingos 06h30 e Sopão Solidário às terças.',
      highlight: false,
    },
    {
      ano: 'EXPANSÃO & MISSÕES',
      titulo: 'Salim, Tingui, Piauí & Portugal',
      desc: 'Centro de Comunhão no bairro Salim, Escola Corações Ardentes no Tingui, obra missionária no Sertão do Piauí e extensão do Reino em Portugal.',
      highlight: false,
    },
    {
      ano: '2027 • RUMO AOS 18 ANOS',
      titulo: 'Ecossistema Digital & Festividade',
      desc: 'Unindo tradição bíblica, cuidado pastoral e tecnologia acessível — ouvindo os 84 cultos de 2026 para servir cada família de Campo Grande com excelência.',
      highlight: true,
    },
  ],
  faqs: [
    {
      q: 'Preciso me cadastrar ou pagar algo para visitar um culto?',
      a: 'De forma alguma! Todos os nossos cultos são abertos e gratuitos. Venha como você está — nossa equipe de recepção terá alegria em acolher você e sua família.',
    },
    {
      q: 'Os cultos têm tradução em LIBRAS e espaço para crianças?',
      a: 'Sim! Nossos cultos de Domingo às 18h contam com interpretação em LIBRAS e Departamento Infantil dedicado para acolher seus filhos com carinho e segurança.',
    },
    {
      q: 'Como funciona o aplicativo da igreja no iPhone e no Android?',
      a: 'Você pode abrir o WebApp agora mesmo no navegador (Safari ou Chrome) sem ocupar memória — e, se quiser, adicionar à tela inicial ou instalar nosso aplicativo oficial.',
    },
    {
      q: 'O PIX do aplicativo cobra alguma taxa da igreja?',
      a: 'Zero taxa! O QR Code e o Copia-e-Cola seguem o padrão oficial do Banco Central direto para a conta Bradesco da IBPM Carvalho Ramos (chave telefone 21 96431-4263).',
    },
    {
      q: 'Como participo de uma RCA (Reunião de Corações Ardentes)?',
      a: 'As RCAs acontecem às segundas-feiras às 19h30 nos lares de Campo Grande. Abra a aba RCA no WebApp para escolher o bairro mais próximo e falar direto com o líder no WhatsApp.',
    },
  ],
};

function tlv(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}

function crc16Ccitt(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) !== 0 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function gerarPixBrCode(txid = 'IBPMCRSITE'): string {
  const merchantAccount = tlv('00', 'br.gov.bcb.pix') + tlv('01', CHURCH.pix.chaveEmv);
  const base =
    tlv('00', '01') +
    tlv('26', merchantAccount) +
    tlv('52', '0000') +
    tlv('53', '986') +
    tlv('58', 'BR') +
    tlv('59', CHURCH.pix.titular) +
    tlv('60', CHURCH.pix.cidade) +
    tlv('62', tlv('05', txid)) +
    '6304';
  return base + crc16Ccitt(base);
}

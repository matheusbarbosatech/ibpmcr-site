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
      num: '01 · CANTINA DIGITAL',
      titulo: 'Reserve antes do fim do culto e retire sem fila',
      desc: 'Cardápio do dia ao vivo editado pela equipe, PIX BACEN com valor exato (taxa zero) e senha expressa #74 para retirar no corredor sem confusão de troco.',
      img: '/images/app/cantina.webp',
      badge: 'CANTINA • FICHA #74 + PIX EXATO',
      href: `${APP_URL}/cantina`,
      cta: 'Abrir Cantina de Hoje',
    },
    {
      num: '02 · REFÚGIO SILENCIOSO',
      titulo: 'Socorro em 1 toque para lutas invisíveis',
      desc: '5 botões 100% anônimos para ansiedade, insônia ou peso no peito — com Modo Devocional Noturno, Mural de Clamor, Testemunhos e Gabinete Pastoral.',
      img: '/images/app/refugio.webp',
      badge: 'REFÚGIO SILENCIOSO • 100% ANÔNIMO',
      href: `${APP_URL}/oracao`,
      cta: 'Abrir Mural & Refúgio',
    },
    {
      num: '03 · PIX DISCRIMINADO',
      titulo: 'Transparência por projeto direto no Bradesco',
      desc: 'Escolha Dízimo, Oferta, Ação Social, Missões no Piauí, Centro de Comunhão ou Mídia/LIBRAS — com QR Code oficial e envio do comprovante no WhatsApp em 1 toque.',
      img: '/images/app/pix.webp',
      badge: 'PIX DISCRIMINADO • TAXA ZERO',
      href: `${APP_URL}/perfil`,
      cta: 'Contribuir pelo App',
    },
    {
      num: '04 · FACE A FACE COM DEUS',
      titulo: 'Encontrista, Trabalhador ou Apadrinhamento',
      desc: 'Inscrição simplificada para o retiro no Sítio Peniel (individual ou casal) e cota solidária de R$ 55 para apadrinhar uma vida que não pode pagar.',
      img: '/images/app/face-a-face.webp',
      badge: 'FACE A FACE • SÍTIO PENIEL',
      href: `${APP_URL}/face-a-face`,
      cta: 'Ver Face a Face',
    },
    {
      num: '05 · COMUNIDADE & BATISMO',
      titulo: 'Rifas digitais, EBD, Profissionais da Casa e Trilha',
      desc: 'Cartela interativa de rifas (01 a 50), encomenda da Revista EBD, diretório de serviços dos irmãos e Trilha Digital "Quero me Batizar" em 4 lições.',
      img: '/images/app/comunidade.webp',
      badge: 'COMUNIDADE • RIFAS & BATISMO',
      href: `${APP_URL}/comunidade`,
      cta: 'Explorar Comunidade',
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

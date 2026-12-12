export const BUSINESS = {
  slug: 'confeitaria-lar-doces',
  storageKey: 'lar_doces_cart_v1',
  name: 'Confeitaria Lar Doces',
  shortName: 'Lar Doces',
  neighborhood: 'Miguel Badra · Suzano - SP',
  tagline: 'Docinhos artesanais, Kit Festa completo, fatias de bolo chocolatudas, brownies e barras recheadas feitas com carinho.',
  heroImage: '/images/hero-doces.webp',
  heroAlt: 'Mesa de doces da Confeitaria Lar Doces com brigadeiros gourmet, fatia de bolo e brownies',
  heroOverlay:
    'linear-gradient(100deg,rgba(20,13,11,0.93)_0%,rgba(20,13,11,0.74)_52%,rgba(20,13,11,0.42)_100%)',
  address: 'Av. Miguel Badra, 2134 — Badra, Suzano - SP (CEP 08690-010)',
  mapsUrl:
    'https://www.google.com/maps/place/Confeitaria+Lar+doces/@-23.4938353,-46.3907522,13z/data=!4m11!1m2!2m1!1sdoceria+confeitaria+Suzano+SP!3m7!1s0x94ce7bb668379d3b:0x83bc50a285c18202!8m2!3d-23.4938353!4d-46.3186544',
  hoursText: 'Seg e Sex 16h–20h · Ter–Qui, Sáb e Dom 13h–20h',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 13h / 16h',
  rating: '5,0',
  ratingLabel: '5,0 no Google · Miguel Badra',
  // WhatsApp de demonstração (substituir por 5511959534571 na ativação oficial da Lar Doces)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Docinhos & Kit Festa', categoryId: 'kitfesta' },
  secondaryCta: { label: 'Fatias, Brownies & Barras', categoryId: 'doces' },
  searchPlaceholder: 'Buscar brigadeiro, ninho, paçoca, kit festa, brownie, bolo, barra...',
  emptySearchHint: 'Tente buscar por brigadeiro, kit festa, brownie, bolo ou barra recheada.',
  footerSubtext: 'Encomendas de Kit Festa, pronta entrega e retirada no Miguel Badra — Suzano.',
  paymentSummary: 'Pix, Crédito, Débito e Dinheiro',
  orderTypes: [
    { id: 'retirada', label: 'Retirada' },
    { id: 'delivery', label: 'Entrega' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
  highlights: [
    'Docinhos gourmet artesanais: Brigadeiro Tradicional, Ninho, Paçoca, Surpresa de Uva e Bicho de Pé',
    'Kit Festa sob medida (P, M e G — R$ 80, R$ 150 e R$ 220) com pedido organizado no WhatsApp',
    'Brownies, fatias de bolo e barras recheadas para adoçar o dia sem sair de casa',
  ],
  upgradeOffer: {
    fromCategory: 'doces',
    targetItemId: 'kit-festa',
    title: 'Vai comemorar aniversário ou reunião?',
    subtitlePrefix: 'Conheça o Kit Festa Completo',
    ctaLabel: 'Ver Kit Festa',
  },
  tutorialTitle: 'Como este catálogo faz a Lar Doces vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Catálogo elegante no Instagram, WhatsApp e Google Maps',
      title: 'Chega de ficar mandando 10 fotos soltas no WhatsApp',
      desc: 'Quem procura a Confeitaria Lar Doces já vê Kit Festa, Cardápio de Docinhos, Brownies, Fatias de Bolo e Barras Recheadas organizados com foto e preço em um único link.',
      tip: 'Perfeito para colocar na bio do Instagram e responder clientes em 1 clique.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Mais Kit Festa e caixinhas de doces',
      title: 'Seleção de sabores e tamanhos que aumenta o pedido',
      desc: 'O cliente escolhe os sabores dos docinhos (Ninho, Paçoca, Surpresa de Uva, Bicho de Pé) e o tamanho do Kit Festa direto no cardápio — facilitando encomendas de ticket alto.',
      tip: 'Zero dúvida de preços e encomendas mais rápidas.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Encomenda organizada no WhatsApp',
      title: 'Sabores, tamanho do Kit Festa e data/retirada prontos',
      desc: 'O resumo chega mastigado para você apenas confirmar a disponibilidade e enviar o Pix.',
      sample: [
        '*NOVO PEDIDO - CONFEITARIA LAR DOCES*',
        '*Cliente:* Amanda · *Modalidade:* Retirada',
        '- 1x Kit Festa Completo (R$ 150,00) > Kit Médio',
        '- 1x Caixa Brigadeiros Gourmet (R$ 28,00) > Ninho + Tradicional',
        '*Total:* R$ 178,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + atualização rápida',
      title: '100% do lucro fica com a Lar Doces',
      desc: 'Sem taxas de aplicativo e com manutenção mensal inclusa para incluir sabores de Páscoa, Dia das Mães, Natal ou novos bolos.',
      tip: 'Teste agora montar uma caixa de brigadeiros ou um Kit Festa!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'kitfesta', name: 'Kit Festa & Docinhos', subtitle: 'Encomendas especiais e caixas com os docinhos mais pedidos' },
  { id: 'doces', name: 'Bolos, Brownies & Barras', subtitle: 'Pronta entrega deliciosa feita artesanalmente' },
  { id: 'bebidas', name: 'Acompanhamentos', subtitle: 'Para completar seu momento doce' },
]

export const FEATURED_IDS = ['kit-festa', 'caixa-brigadeiros', 'fatia-bolo', 'barra-recheada']
export const CROSS_SELL_DRINK_IDS = ['agua-mineral', 'refri-lata']

export const ITEMS = [
  {
    id: 'kit-festa',
    category: 'kitfesta',
    name: 'Kit Festa Completo (P, M ou G)',
    price: 80.0,
    tag: 'Encomenda',
    image: '/images/kit-festa.webp',
    desc: 'Bolo decorado artesanal + docinhos variados da casa. Escolha o tamanho ideal para sua festa (R$ 80, R$ 150 ou R$ 220).',
    options: [
      {
        id: 'tam-kit',
        label: 'Tamanho do Kit Festa',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [1],
        choices: [
          { label: 'Kit P (até 10 pessoas)', delta: 0 },
          { label: 'Kit M (até 20 pessoas)', delta: 70 },
          { label: 'Kit G (até 35 pessoas)', delta: 140 },
        ],
      },
      {
        id: 'doces-kit',
        label: 'Sabores favoritos nos docinhos',
        hint: 'Grátis',
        type: 'multi',
        defaults: [0, 2],
        choices: ['Brigadeiro Tradicional', 'Brigadeiro Branco', 'Leite Ninho', 'Paçoca', 'Bicho de Pé', 'Surpresa de Uva'],
      },
    ],
  },
  {
    id: 'caixa-brigadeiros',
    category: 'kitfesta',
    name: 'Cardápio Docinhos & Mini Trufas',
    price: 26.0,
    tag: 'Mais pedido',
    image: '/images/brigadeiros.webp',
    desc: 'Brigadeiro Tradicional, Branco, Ninho, Paçoca, Surpresa de Uva, Bicho de Pé e Mini Trufas artesanais.',
    options: [
      {
        id: 'qtd-doces',
        label: 'Quantidade',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [0],
        choices: [
          { label: 'Caixa 12 unidades', delta: 0 },
          { label: 'Caixa 25 unidades', delta: 24 },
          { label: 'Cento (100 unidades)', delta: 134 },
        ],
      },
      {
        id: 'sabores-doces',
        label: 'Sabores desejados',
        hint: 'Grátis',
        type: 'multi',
        defaults: [0, 2],
        choices: ['Brigadeiro Tradicional', 'Brigadeiro Branco', 'Ninho', 'Paçoca', 'Surpresa de Uva', 'Bicho de Pé', 'Mini Trufas'],
      },
    ],
  },
  {
    id: 'fatia-bolo',
    category: 'doces',
    name: 'Fatia de Bolo Artesanal',
    price: 16.0,
    tag: 'Chocolatuda',
    image: '/images/bolo-fatia.webp',
    desc: 'Massa fofinha bem molhadinha com camadas generosas de recheio cremoso e cobertura.',
    options: [
      { id: 'sabor-bolo', label: 'Sabor do dia', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Brigadeiro c/ Morango', 'Ninho c/ Nutella', 'Prestígio', 'Dois Amores'] },
    ],
  },
  {
    id: 'barra-recheada',
    category: 'doces',
    name: 'Barra de Chocolate Recheada',
    price: 28.0,
    tag: 'Sucesso',
    image: '/images/barra-brownie.webp',
    desc: 'Barra artesanal generosa com casca crocante de chocolate nobre e recheio super cremoso.',
    options: [
      { id: 'sabor-barra', label: 'Recheio', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Ninho c/ Avelã', 'Brigadeiro Cremoso', 'Oreo', 'Maracujá'] },
    ],
  },
  {
    id: 'brownie-artesanal',
    category: 'doces',
    name: 'Brownie Recheado',
    price: 12.0,
    image: '/images/brownie.webp',
    desc: 'Brownie úmido por dentro com casquinha craquelada e cobertura cremosa.',
  },
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri-lata.webp',
    desc: 'Para acompanhar.',
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.0,
    image: '/images/agua.webp',
    desc: 'Sem gás ou com gás.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const now = new Date()
  const day = now.getDay()
  const h = now.getHours()
  if (day === 1 || day === 5) return h >= 16 && h < 20
  return h >= 13 && h < 20
}

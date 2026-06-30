/**
 * 📞 CONFIGURAÇÃO DO SITE — Ateliê da Doçura
 * ==========================================
 *
 * Altere apenas os valores abaixo para personalizar o site.
 * Todas as informações são centralizadas aqui.
 */

export const site = {
  /** Nome do estabelecimento */
  name: 'Ateliê da Doçura',
  alternateName: 'Ateliê da Doçura Buffet de Eventos',
  slogan: 'Transformando celebrações em memórias inesquecíveis',

  /** URL do site */
  url: 'https://ateliedocura.com.br',

  /** WhatsApp - número com DDI e DDD (apenas dígitos) */
  whatsapp: '5511970539958',

  /** WhatsApp - número formatado para exibição */
  phoneDisplay: '(11) 97053-9958',

  /** Email de contato */
  email: 'deborabslima@gmail.com.br',

  /** Endereço completo para SEO local */
  address: 'Rua Caçapava, Bairro Soberana, Guarulhos/SP',
  addressLocality: 'Guarulhos',
  addressRegion: 'SP',
  addressCountry: 'BR',
  geoLatitude: -23.4628,
  geoLongitude: -46.5333,

  /** Google Maps URL (para links de localização) */
  googleMapsUrl: 'https://maps.google.com/?q=Rua+Caçapava,+Bairro+Soberana,+Guarulhos/SP',

  /** Horário de funcionamento */
  hours: 'Seg-Sáb: 9h às 19h',
  openingHours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '19:00' },
  ],

  /** Área de atendimento */
  areaServed: ['São Paulo', 'Região Metropolitana de São Paulo'],

  /** Tipos de culinária servidos */
  servesCuisine: ['Gastronomia Premium', 'Buffet', 'Cozinha Internacional', 'Cozinha Brasileira Contemporânea'],

  /** Preço médio ($$ = moderado, $$$$ = premium) */
  priceRange: '$$$$',

  /** Redes sociais */
  social: {
    instagram: 'https://instagram.com/ateliedocura',
    facebook: 'https://facebook.com/ateliedocura',
  },

  /** Google Analytics 4 — Measurement ID (formato: G-XXXXXXXXXX) */
  ga4Id: 'G-XXXXXXXXXX',

  /** Google Search Console — código de verificação (substitua pelo seu) */
  googleVerification: '',
} as const

/** Gera link do WhatsApp com mensagem pré-formatada */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${site.whatsapp}`
  if (!message) return base
  return `${base}?text=${encodeURIComponent(message)}`
}

/** Gera mensagem formatada para orçamento via WhatsApp */
export function formatBudgetMessage(data: {
  nome: string
  email: string
  telefone: string
  tipoEvento: string
  data?: string
  convidados?: string
  mensagem: string
}): string {
  const lines = [
    `*📋 Novo Pedido de Orçamento - ${site.name}*`,
    ``,
    `*Nome:* ${data.nome}`,
    `*Email:* ${data.email}`,
    `*Telefone:* ${data.telefone}`,
    `*Tipo de Evento:* ${data.tipoEvento}`,
    data.data ? `*Data Prevista:* ${data.data}` : '',
    data.convidados ? `*Convidados:* ${data.convidados}` : '',
    ``,
    `*Mensagem:*`,
    data.mensagem,
    ``,
    `---`,
    `Enviado pelo site ${site.url}`,
  ]

  return lines.filter(Boolean).join('\n')
}

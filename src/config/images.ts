/**
 * 📸 CONFIGURAÇÃO DE IMAGENS — Ateliê da Doçura
 * =============================================
 *
 * COMO SUBSTITUIR AS IMAGENS:
 *   1. Coloque suas imagens nas pastas dentro de public/images/
 *   2. Atualize os paths abaixo com o nome do seu arquivo
 *   3. Rode `npm run dev` ou `npm run build` para ver as mudanças
 *
 * PASTAS DISPONÍVEIS:
 *   public/images/hero/           → Imagem de fundo do Hero
 *   public/images/about/          → Foto da seção Sobre
 *   public/images/events/         → Cards de eventos
 *   public/images/gallery/        → Galeria masonry
 *   public/images/testimonials/   → Fotos dos depoimentos
 *   public/images/cta/            → Imagem de fundo do CTA final
 *
 * FORMATO RECOMENDADO: WebP (melhor compressão)
 * TAMANHO MÁXIMO RECOMENDADO: 300kB por imagem
 */

export const images = {
  /** Hero — fundo fullscreen (1920×1080px recomendado) */
  hero: '/images/hero/hero-bg.webp',

  /** Sobre — foto principal (800×1000px recomendado) */
  about: '/images/about/about.webp',

  /** Eventos — cards (800×600px cada) */
  events: {
    casamentos: '/images/events/casamentos.webp',
    aniversarios: '/images/events/aniversarios.webp',
    corporativos: '/images/events/corporativos.webp',
    formaturas: '/images/events/formaturas.webp',
    sociais: '/images/events/sociais.webp',
  },

  /** Galeria — imagens masonry (mínimo 600px de largura, alturas variadas) */
  gallery: [
    { src: '/images/gallery/gallery-01.webp', alt: 'Mesa elegante decorada para evento', category: 'Decoração' },
    { src: '/images/gallery/gallery-02.webp', alt: 'Buffet com finger foods sofisticados', category: 'Gastronomia' },
    { src: '/images/gallery/gallery-03.webp', alt: 'Taças brindando em celebração', category: 'Eventos' },
    { src: '/images/gallery/gallery-04.webp', alt: 'Doces finos e sobremesas', category: 'Gastronomia' },
    { src: '/images/gallery/gallery-05.webp', alt: 'Casamento com decoração floral', category: 'Casamentos' },
    { src: '/images/gallery/gallery-06.webp', alt: 'Mesa posta com iluminação aconchegante', category: 'Decoração' },
    { src: '/images/gallery/gallery-07.webp', alt: 'Detalhes gastronômicos - prato sofisticado', category: 'Gastronomia' },
    { src: '/images/gallery/gallery-08.webp', alt: 'Prato sofisticado', category: 'Gastronomia' },
    { src: '/images/gallery/gallery-09.webp', alt: 'Evento corporativo elegante', category: 'Corporativo' },
    { src: '/images/gallery/gallery-10.webp', alt: 'Festa de aniversário', category: 'Aniversários' },
  ] as const,

  /** Depoimentos — fotos dos clientes (150×150px, quadrado) */
  testimonials: [
    { src: '/images/testimonials/testimonial-01.webp', name: 'Ana Clara & Rafael' },
    { src: '/images/testimonials/testimonial-02.webp', name: 'Juliana Mendes' },
    { src: '/images/testimonials/testimonial-03.webp', name: 'Carlos Eduardo' },
    { src: '/images/testimonials/testimonial-04.webp', name: 'Maria Fernanda' },
    { src: '/images/testimonials/testimonial-05.webp', name: 'Patrícia & Lucas' },
  ] as const,

  /** CTA Final — fundo fullscreen (1920×1080px recomendado) */
  cta: '/images/cta/cta-bg.webp',

  /** OG Image — compartilhamento em redes sociais (1200×630px) */
  og: '/images/og-image.webp',
} as const

export type ImageConfig = typeof images

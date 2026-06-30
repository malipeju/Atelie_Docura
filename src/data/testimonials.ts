import { images } from '../config/images'

export interface Testimonial {
  id: string
  name: string
  photo: string
  text: string
  event: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: images.testimonials[0].name,
    photo: images.testimonials[0].src,
    text: 'O Ateliê da Doçura transformou nosso casamento em um sonho. Cada detalhe foi pensado com tanto carinho que nossos convidados até hoje comentam sobre a experiência gastronômica. Foi simplesmente perfeito.',
    event: 'Casamento',
    rating: 5,
  },
  {
    id: '2',
    name: images.testimonials[1].name,
    photo: images.testimonials[1].src,
    text: 'Celebrei meu aniversário de 40 anos com eles e foi a festa mais elegante que já fiz. O cardápio personalizado, a decoração impecável e o atendimento foram dignos de um evento internacional.',
    event: 'Aniversário',
    rating: 5,
  },
  {
    id: '3',
    name: images.testimonials[2].name,
    photo: images.testimonials[2].src,
    text: 'Nossa confraternização de fim de ano foi um sucesso absoluto. A equipe cuidou de tudo com profissionalismo e discrição. Recomendo de olhos fechados para quem busca excelência.',
    event: 'Evento Corporativo',
    rating: 5,
  },
  {
    id: '4',
    name: images.testimonials[3].name,
    photo: images.testimonials[3].src,
    text: 'Da degustação ao último brinde, tudo foi impecável. O Ateliê da Doçura não é apenas um buffet, é uma experiência que transforma qualquer ocasião em algo extraordinário.',
    event: 'Formatura',
    rating: 5,
  },
  {
    id: '5',
    name: images.testimonials[4].name,
    photo: images.testimonials[4].src,
    text: 'Escolher o Ateliê da Doçura foi a melhor decisão para o nosso casamento. A equipe é extremamente profissional, pontual e o sabor dos pratos é simplesmente divino.',
    event: 'Casamento',
    rating: 5,
  },
]

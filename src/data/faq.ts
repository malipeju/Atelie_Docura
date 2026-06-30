export interface FAQItem {
  id: string
  question: string
  answer: string
}

export const faqItems: FAQItem[] = [
  {
    id: '1',
    question: 'Como funciona o processo de contratação?',
    answer: 'Após o primeiro contato, agendamos uma reunião de consultoria gratuita para entender suas necessidades. Em seguida, realizamos uma degustação personalizada do cardápio e apresentamos uma proposta detalhada. Após a aprovação, nossa equipe acompanha cada etapa até o grande dia.',
  },
  {
    id: '2',
    question: 'Vocês atendem em qual região?',
    answer: 'Atendemos em toda a região metropolitana e também estamos disponíveis para eventos em outras localidades mediante consulta. Temos parceria com espaços de eventos exclusivos que podem tornar sua celebração ainda mais especial.',
  },
  {
    id: '3',
    question: 'É possível personalizar o cardápio?',
    answer: 'Sim! Cada evento é único e oferecemos cardápios totalmente personalizáveis. Nossa equipe de chefs trabalha em conjunto com você para criar um menu que reflita seu estilo e preferências, desde entradas até a sobremesa.',
  },
  {
    id: '4',
    question: 'Com quanta antecedência devo reservar?',
    answer: 'Recomendamos que a reserva seja feita com pelo menos 3 a 6 meses de antecedência para eventos de grande porte, como casamentos. Para eventos menores, 1 a 2 meses podem ser suficientes. Entre em contato para verificar a disponibilidade.',
  },
  {
    id: '5',
    question: 'Vocês fornecem decoração e cenografia?',
    answer: 'Sim, oferecemos serviços completos de decoração e cenografia em parceria com profissionais especializados. Criamos ambientes únicos que combinam perfeitamente com o tema e estilo do seu evento.',
  },
  {
    id: '6',
    question: 'Como funciona a degustação?',
    answer: 'A degustação é realizada em nosso espaço, mediante agendamento. Você poderá provar os pratos selecionados e fazer ajustes no cardápio junto com nossa equipe. É um momento especial para sentir o cuidado e a qualidade que oferecemos.',
  },
]

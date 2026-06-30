import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { Phone, FileText, UtensilsCrossed, CalendarCheck, PartyPopper, HeartHandshake } from 'lucide-react'

const steps = [
  { icon: Phone, title: 'Contato', description: 'Agende uma reunião gratuita para conversarmos sobre seu evento.' },
  { icon: FileText, title: 'Planejamento', description: 'Desenhamos juntos cada detalhe do cardápio e da experiência.' },
  { icon: UtensilsCrossed, title: 'Degustação', description: 'Prove os pratos selecionados e ajuste tudo ao seu paladar.' },
  { icon: CalendarCheck, title: 'Organização', description: 'Nossa equipe coordena fornecedores e cronograma do evento.' },
  { icon: PartyPopper, title: 'Evento', description: 'Seu grande dia com serviço impecável do início ao fim.' },
  { icon: HeartHandshake, title: 'Pós-evento', description: 'Acompanhamento para garantir que tudo foi perfeito.' },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section-padding bg-cream">
      <div className="section-container">
        <SectionTitle
          subtitle="Como Funciona"
          title="Sua jornada conosco"
          description="Um processo transparente e acolhedor, do primeiro contato ao último brinde."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Central line */}
          <div className="absolute left-8 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-gold-500 via-charcoal-200 to-charcoal-200 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isEven = i % 2 === 0

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Step number - mobile */}
                  <div className="md:hidden flex-shrink-0 w-16 h-16 rounded-full bg-gold-500 text-white flex items-center justify-center font-display text-xl">
                    {i + 1}
                  </div>

                  {/* Content */}
                  <div className={`flex-1 md:w-[calc(50%-40px)] ${isEven ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'}`}>
                    <div className="bg-white p-6 md:p-8 rounded-sm shadow-sm border border-charcoal-100/50">
                      <Icon className={`w-6 h-6 text-gold-500 mb-4 ${isEven ? 'md:ml-auto' : ''}`} />
                      <h3 className="font-display text-xl text-charcoal-900 mb-2">{step.title}</h3>
                      <p className="text-charcoal-500 text-sm leading-relaxed">{step.description}</p>
                    </div>
                  </div>

                  {/* Desktop dot + number */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold-500 text-white items-center justify-center font-display text-lg shadow-lg shadow-gold-500/30 z-10">
                    {i + 1}
                  </div>

                  {/* Empty space for the other side */}
                  <div className="hidden md:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

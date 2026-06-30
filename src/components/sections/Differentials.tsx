import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { differentials } from '../../data/differentials'

export function Differentials() {
  return (
    <section id="diferenciais" className="section-padding bg-charcoal-900 text-white">
      <div className="section-container">
        <SectionTitle
          subtitle="Por que nos escolher"
          title="Excelência em cada detalhe"
          description="O que faz do Ateliê da Doçura uma escolha única para seu evento."
          light
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="group p-8 border border-white/5 hover:border-gold-500/20 transition-all duration-500 rounded-sm"
              >
                <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mb-6 group-hover:bg-gold-500/20 transition-colors duration-500">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <h3 className="font-display text-xl text-white mb-3 group-hover:text-gold-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-charcoal-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

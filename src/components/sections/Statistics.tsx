import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import { CalendarCheck, Heart, Award, Star } from 'lucide-react'

const stats = [
  { icon: CalendarCheck, value: 1200, suffix: '+', label: 'Eventos Realizados' },
  { icon: Heart, value: 8000, suffix: '+', label: 'Clientes Satisfeitos' },
  { icon: Award, value: 15, suffix: '+', label: 'Anos de Experiência' },
  { icon: Star, value: 4.9, suffix: '', label: 'Avaliação Média', decimals: 1 },
]

export function Statistics() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="py-20 md:py-28 bg-charcoal-900 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-500 rounded-full blur-3xl" />
      </div>

      <div
        ref={ref}
        className="section-container relative z-10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-6 h-6 text-gold-400" />
                </div>
                <div className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-2">
                  {inView && (
                    <CountUp
                      end={stat.value}
                      duration={2.5}
                      separator="."
                      decimals={stat.decimals || 0}
                      suffix={stat.suffix}
                    />
                  )}
                </div>
                <p className="text-charcoal-400 text-sm md:text-base font-body tracking-wide">
                  {stat.label}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

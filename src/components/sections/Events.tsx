import { motion } from 'framer-motion'
import { SectionTitle } from '../ui/SectionTitle'
import { events } from '../../data/events'

export function Events() {
  return (
    <section id="eventos" className="section-padding bg-white">
      <div className="section-container">
        <SectionTitle
          subtitle="Nossos Serviços"
          title="Eventos que encantam"
          description="De casamentos a eventos corporativos, cada celebração recebe o mesmo nível de excelência e dedicação."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, i) => {
            const Icon = event.icon
            return (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative overflow-hidden rounded-sm bg-white cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  
                  {/* Icon */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 bg-white border border-charcoal-100/50">
                  <h3 className="font-display text-2xl text-charcoal-900 mb-3 group-hover:text-gold-500 transition-colors duration-300">
                    {event.title}
                  </h3>
                  <p className="text-charcoal-500 leading-relaxed text-sm">
                    {event.description}
                  </p>
                </div>

                {/* Hover border effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/30 transition-all duration-500 pointer-events-none rounded-sm" />
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

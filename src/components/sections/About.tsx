import { motion } from 'framer-motion'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxLayer } from '../ui/ParallaxLayer'
import { images } from '../../config/images'

const stats = [
  { value: 15, suffix: '+', label: 'Anos de Experiência' },
  { value: 1200, suffix: '+', label: 'Eventos Realizados' },
  { value: 8000, suffix: '+', label: 'Clientes Satisfeitos' },
  { value: 50, suffix: '+', label: 'Profissionais' },
]

const timeline = [
  { year: '2009', text: 'Fundação do Ateliê da Doçura' },
  { year: '2013', text: 'Primeiro grande casamento' },
  { year: '2017', text: 'Expansão para eventos corporativos' },
  { year: '2020', text: 'Reconhecimento nacional' },
  { year: '2024', text: 'Referência em gastronomia premium' },
]

export function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section id="sobre" className="section-padding bg-cream">
      <div className="section-container">
        <SectionTitle
          subtitle="Nossa História"
          title="Paixão por transformar momentos"
          description="Há mais de 15 anos, o Ateliê da Doçura vem escrevendo histórias de amor, celebração e sabor. Cada evento é uma obra-prima cuidadosamente planejada para superar expectativas."
        />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Image with Parallax */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-sm">
              <ParallaxLayer speed={0.18} className="w-full h-full">
                <img
                  src={images.about}
                  alt="Buffet de eventos premium - equipe preparando"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </ParallaxLayer>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            {/* Decorative gold accent */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-gold-500/30 rounded-sm -z-10 hidden md:block" />
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-gold-500/30 rounded-sm -z-10 hidden md:block" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="space-y-6"
          >
            <p className="font-script text-2xl text-gold-500 italic leading-relaxed">
              "Acreditamos que cada celebração merece ser vivida com intensidade e sabor."
            </p>
            <p className="text-charcoal-600 leading-relaxed text-lg">
              Desde nossa fundação, nos dedicamos a criar experiências gastronômicas que vão além do 
              esperado. Cada prato, cada detalhe da decoração, cada atendimento é pensado para que 
              seu evento seja único e inesquecível.
            </p>
            <p className="text-charcoal-500 leading-relaxed">
              Nossa equipe de chefs, cerimonialistas e profissionais de hospitality trabalha 
              incansavelmente para transformar sua visão em realidade, com a excelência que 
              define o padrão Ateliê da Doçura.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-24"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-4xl md:text-5xl lg:text-6xl text-charcoal-900 mb-2">
                {inView && (
                  <CountUp
                    end={stat.value}
                    duration={2.5}
                    separator="."
                    suffix={stat.suffix}
                  />
                )}
              </div>
              <p className="text-charcoal-500 text-sm md:text-base font-body tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-charcoal-200 hidden md:block" />
          
          <div className="space-y-8 md:space-y-0">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative md:flex items-center gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className={`p-6 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <span className="font-display text-3xl text-gold-500">{item.year}</span>
                    <p className="text-charcoal-600 mt-2 font-body">{item.text}</p>
                  </div>
                </div>
                
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gold-500 border-4 border-cream z-10" />
                
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

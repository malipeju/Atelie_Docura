import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { Button } from '../ui/Button'
import { ParallaxLayer } from '../ui/ParallaxLayer'
import { images } from '../../config/images'

export function Hero() {
  const scrollToEvents = () => {
    document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <ParallaxLayer speed={0.12} className="w-full h-[110%]">
          <img
            src={images.hero}
            alt="Buffet de eventos premium - mesa elegantemente decorada"
            className="w-full h-[110vh] object-cover"
            loading="eager"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
        </ParallaxLayer>
        {/* Overlay gradiente sofisticado */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-5xl"
        >
          {/* Label */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="inline-block font-script text-gold-400 text-xl md:text-2xl italic mb-6 tracking-wide"
          >
            Ateliê da Doçura
          </motion.span>

          {/* Main Title */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-semibold text-white leading-tight mb-8 text-balance">
            Transformamos celebrações
            <br />
            <span className="text-gold-400 italic font-normal">
              em memórias inesquecíveis
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-white/70 font-light leading-relaxed mb-12"
          >
            Uma experiência gastronômica premium onde cada detalhe é pensado para tornar seu evento
            uma verdadeira obra-prima.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="gold"
              size="lg"
              icon={ArrowRight}
              href="#contato"
              className="text-base md:text-lg"
            >
              Solicitar Orçamento
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={scrollToEvents}
              className="text-white border-white/30 hover:bg-white/10 hover:border-white/50 text-base md:text-lg"
            >
              Conheça Nossos Eventos
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/50 text-xs tracking-widest uppercase font-body"
        >
          Role para explorar
        </motion.span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-5 h-5 text-white/50" />
        </motion.div>
      </motion.div>
    </section>
  )
}

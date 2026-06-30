import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '../ui/Button'
import { ParallaxLayer } from '../ui/ParallaxLayer'
import { images } from '../../config/images'
import { whatsappLink } from '../../config/contact'

export function FinalCTA() {
  return (
    <section className="relative py-32 md:py-40 overflow-hidden">
      {/* Background with Parallax */}
      <div className="absolute inset-0">
        <ParallaxLayer speed={0.1} className="w-full h-[110%]">
          <img
            src={images.cta}
            alt="Casamento elegante - decoração sofisticada"
            className="w-full h-[110vh] object-cover"
            loading="lazy"
            sizes="100vw"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
            }}
          />
        </ParallaxLayer>
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl mx-auto"
        >
          {/* Decorative gold line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-16 h-0.5 bg-gold-500 mx-auto mb-8"
          />

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white font-semibold leading-tight mb-6 text-balance">
            Seu evento merece ser
            <br />
            <span className="text-gold-400 italic font-normal">lembrado para sempre</span>
          </h2>

          <p className="text-lg md:text-xl text-white/60 font-light max-w-xl mx-auto mb-12 leading-relaxed">
            Entre em contato e descubra como podemos transformar sua celebração em uma experiência inesquecível.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
              href={whatsappLink()}
              className="text-white border-white/30 hover:bg-white/10 hover:border-white/50 text-base md:text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Fale pelo WhatsApp
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

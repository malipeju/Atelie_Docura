import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { ParallaxLayer } from '../ui/ParallaxLayer'
import { galleryImages } from '../../data/gallery'

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)

  const goNext = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryImages.length)
    }
  }, [selectedIndex])

  const goPrev = useCallback(() => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length)
    }
  }, [selectedIndex])

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault()
          goNext()
          break
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault()
          goPrev()
          break
        case 'Escape':
          e.preventDefault()
          closeLightbox()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, goNext, goPrev])

  return (
    <section id="galeria" className="section-padding bg-white">
      <div className="section-container">
        <SectionTitle
          subtitle="Galeria"
          title="Momentos que inspiram"
          description="Veja alguns dos momentos especiais que tivemos o privilégio de fazer parte."
        />

        {/* Masonry Grid with Parallax */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, i) => (
            <motion.button
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => openLightbox(i)}
              className="group relative overflow-hidden rounded-sm w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500"
              style={{ breakInside: 'avoid' }}
              aria-label={`Abrir imagem: ${image.alt}`}
            >
              <ParallaxLayer speed={0.08} className="w-full">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </ParallaxLayer>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center pointer-events-none">
                <span className="text-white text-sm font-body tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500 uppercase">
                  {image.category}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ${selectedIndex + 1} de ${galleryImages.length}`}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10"
              aria-label="Fechar galeria"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Previous */}
            <button
              onClick={(e) => { e.stopPropagation(); goPrev() }}
              className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            {/* Image */}
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-5xl max-h-[85vh] mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[selectedIndex].src}
                alt={galleryImages[selectedIndex].alt}
                className="w-full h-full object-contain"
              />
              <p className="text-white/60 text-center mt-4 font-body text-sm">
                {galleryImages[selectedIndex].alt}
              </p>
            </motion.div>

            {/* Next */}
            <button
              onClick={(e) => { e.stopPropagation(); goNext() }}
              className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors"
              aria-label="Próxima imagem"
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm font-body">
              {selectedIndex + 1} / {galleryImages.length}
            </div>

            {/* Keyboard hint */}
            <div className="absolute bottom-6 right-6 text-white/30 text-xs font-body hidden md:block">
              ← → para navegar · ESC para fechar
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X, ExternalLink } from 'lucide-react'

const STORAGE_KEY = '@ateliedocura:lgpd-consent'

type ConsentStatus = 'accepted' | 'rejected' | null

interface LGPDBannerProps {
  onConsent: (accepted: boolean) => void
  onOpenPrivacy?: () => void
}

export function LGPDBanner({ onConsent, onOpenPrivacy }: LGPDBannerProps) {
  const [consent, setConsent] = useState<ConsentStatus>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as ConsentStatus | null
    if (stored === 'accepted') {
      setConsent('accepted')
      onConsent(true)
    } else if (stored === 'rejected') {
      setConsent('rejected')
      onConsent(false)
    } else {
      // Mostra o banner após um pequeno delay para não atrapalhar o loader
      const timer = setTimeout(() => setVisible(true), 3500)
      return () => clearTimeout(timer)
    }
  }, [onConsent])

  const handleAccept = () => {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setConsent('accepted')
    setVisible(false)
    onConsent(true)
  }

  const handleReject = () => {
    localStorage.setItem(STORAGE_KEY, 'rejected')
    setConsent('rejected')
    setVisible(false)
    onConsent(false)
  }

  // Se já decidiu, não mostra nada
  if (consent !== null) return null

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
        >
          <div className="max-w-5xl mx-auto bg-charcoal-900/95 backdrop-blur-md border border-white/10 rounded-sm shadow-2xl p-5 md:p-6">
            <div className="flex items-start md:items-center gap-4">
              {/* Ícone */}
              <div className="hidden md:flex w-10 h-10 rounded-full bg-gold-500/10 items-center justify-center flex-shrink-0 mt-1">
                <Cookie className="w-5 h-5 text-gold-400" />
              </div>

              {/* Texto */}
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm md:text-base font-medium mb-1">
                  🍪 Preferências de Privacidade
                </p>
                <p className="text-charcoal-400 text-xs md:text-sm leading-relaxed">
                  Utilizamos cookies e tecnologias semelhantes para melhorar sua experiência 
                  e analisar o tráfego do site. Ao clicar em "Aceitar todos", você concorda 
                  com o uso de cookies. Você pode recusar ou configurar suas preferências.
                </p>
                <button
                  onClick={(e) => { e.stopPropagation(); onOpenPrivacy?.() }}
                  className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 text-xs mt-2 transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Política de Privacidade
                </button>
              </div>

              {/* Botões */}
              <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
                <button
                  onClick={handleReject}
                  className="px-4 py-2.5 text-xs md:text-sm text-charcoal-300 hover:text-white border border-white/10 hover:border-white/20 rounded-sm transition-all duration-300 whitespace-nowrap"
                >
                  Recusar
                </button>
                <button
                  onClick={handleAccept}
                  className="px-5 py-2.5 text-xs md:text-sm font-medium text-white bg-gold-500 hover:bg-gold-600 rounded-sm transition-all duration-300 shadow-lg shadow-gold-500/20 whitespace-nowrap"
                >
                  Aceitar todos
                </button>
              </div>

              {/* Fechar (recusar) */}
              <button
                onClick={handleReject}
                className="hidden md:flex w-8 h-8 rounded-full items-center justify-center text-charcoal-500 hover:text-white transition-colors flex-shrink-0"
                aria-label="Fechar banner"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

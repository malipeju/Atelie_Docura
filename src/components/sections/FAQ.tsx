import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { faqItems } from '../../data/faq'

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="section-container">
        <SectionTitle
          subtitle="FAQ"
          title="Dúvidas frequentes"
          description="Tire suas principais dúvidas sobre nossos serviços."
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqItems.map((item) => {
            const isOpen = openId === item.id
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="border border-charcoal-100/80 rounded-sm overflow-hidden"
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-cream transition-colors duration-300"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-lg text-charcoal-900 pr-4">
                    {item.question}
                  </span>
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full border border-charcoal-200 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-gold-500 border-gold-500 text-white' : 'text-charcoal-500'}`}>
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6">
                        <div className="w-12 h-0.5 bg-gold-500/50 mb-4" />
                        <p className="text-charcoal-500 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

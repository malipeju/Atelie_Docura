import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Shield, Eye, Cookie, Mail, Lock, FileText } from 'lucide-react'
import { site } from '../../config/contact'

interface PrivacyModalProps {
  isOpen: boolean
  onClose: () => void
}

const sections = [
  {
    icon: FileText,
    title: '1. Introdução',
    content: `A presente Política de Privacidade tem por objetivo informar sobre as regras de tratamento dos dados pessoais coletados no site do ${site.name}. Esta política está em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD).`,
  },
  {
    icon: Eye,
    title: '2. Dados Coletados',
    content: `Coletamos os seguintes dados pessoais fornecidos voluntariamente por você:
• Nome completo
• Endereço de e-mail
• Número de telefone / WhatsApp
• Tipo de evento desejado
• Data prevista e número de convidados
• Mensagem personalizada`,
  },
  {
    icon: Cookie,
    title: '3. Cookies e Tecnologias de Rastreamento',
    content: `Utilizamos o Google Analytics 4 (GA4) para analisar o tráfego e o comportamento de navegação em nosso site. Este serviço coleta dados como:
• Páginas visitadas e tempo de navegação
• Tipo de dispositivo e navegador
• Localização aproximada (cidade/país)
• Interações com o site (cliques, scroll)

O GA4 só é ativado após seu consentimento explícito, que pode ser concedido ou recusado no banner de cookies exibido em sua primeira visita. Você pode revogar seu consentimento a qualquer momento.`,
  },
  {
    icon: Mail,
    title: '4. Finalidade do Tratamento',
    content: `Seus dados são utilizados exclusivamente para:
• Responder a solicitações de orçamento e tirar dúvidas
• Enviar comunicações relacionadas ao serviço contratado
• Melhorar a experiência do site através de análises agregadas e anônimas
• Cumprir obrigações legais e regulatórias`,
  },
  {
    icon: Lock,
    title: '5. Compartilhamento de Dados',
    content: `Seus dados pessoais NÃO são vendidos ou compartilhados com terceiros para fins de marketing. Podemos compartilhar dados apenas com:
• Google LLC (através do Google Analytics 4) — sob seu consentimento
• WhatsApp (Meta Platforms) — quando você opta por nos contatar via formulário
• Autoridades legais, quando exigido por lei`,
  },
  {
    icon: Shield,
    title: '6. Seus Direitos (LGPD)',
    content: `De acordo com a LGPD, você possui os seguintes direitos:
• Confirmar a existência de tratamento de seus dados
• Acessar seus dados pessoais
• Corrigir dados incompletos, inexatos ou desatualizados
• Solicitar a exclusão dos dados tratados com seu consentimento
• Revogar o consentimento a qualquer momento
• Solicitar a portabilidade dos dados

Para exercer qualquer um destes direitos, entre em contato conosco.`,
  },
  {
    icon: Mail,
    title: '7. Contato do Encarregado (DPO)',
    content: `Caso tenha dúvidas sobre esta política ou queira exercer seus direitos, entre em contato:
• E-mail: ${site.email}
• WhatsApp: ${site.phoneDisplay}
• Endereço: ${site.address}`,
  },
]

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  // Fecha com Escape + focus trap
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }

      // Focus trap básico
      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last?.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first?.focus()
          }
        }
      }
    }

    // Foca no primeiro elemento ao abrir
    const timer = setTimeout(() => {
      const firstFocusable = modalRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      firstFocusable?.focus()
    }, 100)

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      clearTimeout(timer)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            onClick={(e) => e.stopPropagation()}
            ref={modalRef}
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white rounded-sm shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Política de Privacidade"
            tabIndex={-1}
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-charcoal-100 z-10 px-6 md:px-10 py-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h2 className="font-display text-xl text-charcoal-900">
                    Política de Privacidade
                  </h2>
                  <p className="text-charcoal-400 text-xs font-body">
                    {site.name} — Última atualização: 2026
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full flex items-center justify-center text-charcoal-400 hover:text-charcoal-900 hover:bg-charcoal-100 transition-all"
                aria-label="Fechar política de privacidade"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 md:px-10 py-8 space-y-10">
              {sections.map((section) => {
                const Icon = section.icon
                return (
                  <div key={section.title}>
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className="w-5 h-5 text-gold-500 flex-shrink-0" />
                      <h3 className="font-display text-lg text-charcoal-900">
                        {section.title}
                      </h3>
                    </div>
                    <p className="text-charcoal-600 text-sm leading-relaxed whitespace-pre-line font-body">
                      {section.content}
                    </p>
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 bg-white border-t border-charcoal-100 px-6 md:px-10 py-5 flex justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 bg-charcoal-900 text-white text-sm font-medium rounded-sm hover:bg-charcoal-800 transition-colors"
              >
                Fechar
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ArrowUp, Instagram, MessageCircle } from 'lucide-react'
import { MapEmbed } from '../ui/MapEmbed'
import { whatsappLink, site } from '../../config/contact'

const quickLinks = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Contato', href: '#contato' },
]

interface FooterProps {
  onOpenPrivacy?: () => void
}

export function Footer({ onOpenPrivacy }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-charcoal-900 text-white">
      {/* Main Footer */}
      <div className="section-container py-16 md:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl mb-4">
              Ateliê da <span className="text-gold-500">Doçura</span>
            </h3>
            <p className="text-charcoal-400 text-sm leading-relaxed mb-6">
              Transformando celebrações em memórias inesquecíveis há mais de 15 anos. 
              Excelência em gastronomia premium para eventos exclusivos.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500/20 border border-white/10 flex items-center justify-center transition-all duration-300 hover:border-gold-500/50 group"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 text-charcoal-400 group-hover:text-gold-400" />
              </a>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-green-500/20 border border-white/10 flex items-center justify-center transition-all duration-300 hover:border-green-500/50 group"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4 text-charcoal-400 group-hover:text-green-400" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-display text-lg text-white mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-charcoal-400 hover:text-gold-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              {onOpenPrivacy && (
                <li>
                  <button
                    onClick={onOpenPrivacy}
                    className="text-charcoal-400 hover:text-gold-400 transition-colors duration-300 text-sm"
                  >
                    Política de Privacidade
                  </button>
                </li>
              )}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-display text-lg text-white mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <a href={whatsappLink()} className="text-charcoal-400 hover:text-gold-400 transition-colors text-sm">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${site.email}`} className="text-charcoal-400 hover:text-gold-400 transition-colors text-sm break-all">
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-charcoal-400 text-sm">
                  {site.address}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                <span className="text-charcoal-400 text-sm">
                  {site.hours}
                </span>
              </li>
            </ul>
          </motion.div>

            {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-display text-lg text-white mb-6">Localização</h4>
            <MapEmbed height="h-40" zoom={14} className="[&_iframe]:brightness-75 [&_iframe]:contrast-75" />
            <p className="text-charcoal-400 text-xs mt-2">{site.address}</p>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="section-container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-charcoal-500 text-sm">
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-charcoal-500 text-sm">
              Desenvolvido por{' '}
              <a
                href="https://drtecnologia.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-500 hover:text-gold-400 transition-colors"
              >
                DrTech
              </a>
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-charcoal-500 hover:text-gold-400 transition-colors text-sm group"
              aria-label="Voltar ao topo"
            >
              <span>Voltar ao topo</span>
              <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

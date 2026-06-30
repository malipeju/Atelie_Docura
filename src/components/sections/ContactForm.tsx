import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { Send, Phone, Mail, MapPin, Clock } from 'lucide-react'
import { SectionTitle } from '../ui/SectionTitle'
import { Button } from '../ui/Button'
import { MapEmbed } from '../ui/MapEmbed'
import { whatsappLink, formatBudgetMessage, site } from '../../config/contact'
import { sendGA4Event } from '../../lib/analytics'

const contactSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  email: z.string().email('Email inválido'),
  telefone: z.string().min(10, 'Telefone inválido'),
  tipoEvento: z.string().min(1, 'Selecione o tipo de evento'),
  data: z.string().optional(),
  convidados: z.string().optional(),
  mensagem: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
})

type ContactFormData = z.infer<typeof contactSchema>

const eventTypes = [
  'Casamento',
  'Aniversário',
  'Evento Corporativo',
  'Formatura',
  'Evento Social',
  'Outro',
]

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = (data: ContactFormData) => {
    // Dispara evento de conversão no GA4
    sendGA4Event('form_submit', {
      event_name: 'orcamento',
      tipo_evento: data.tipoEvento,
      convidados: data.convidados || 'nao_informado',
    })

    // Formata mensagem e abre WhatsApp com os dados preenchidos
    const message = formatBudgetMessage(data)
    const link = whatsappLink(message)
    window.open(link, '_blank')
    reset()
  }

  return (
    <section id="contato" className="section-padding bg-cream">
      <div className="section-container">
        <SectionTitle
          subtitle="Contato"
          title="Vamos conversar"
          description="Solicite um orçamento ou tire suas dúvidas. Estamos prontos para criar o evento dos seus sonhos."
        />

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-3 space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="nome" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Nome completo *
                </label>
                <input
                  id="nome"
                  {...register('nome')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                  placeholder="Seu nome"
                />
                {errors.nome && (
                  <p className="text-red-500 text-sm mt-1">{errors.nome.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                  placeholder="seu@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="telefone" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Telefone / WhatsApp *
                </label>
                <input
                  id="telefone"
                  {...register('telefone')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                  placeholder="(11) 99999-9999"
                />
                {errors.telefone && (
                  <p className="text-red-500 text-sm mt-1">{errors.telefone.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="tipoEvento" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Tipo de evento *
                </label>
                <select
                  id="tipoEvento"
                  {...register('tipoEvento')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                >
                  <option value="">Selecione...</option>
                  {eventTypes.map((tipo) => (
                    <option key={tipo} value={tipo}>{tipo}</option>
                  ))}
                </select>
                {errors.tipoEvento && (
                  <p className="text-red-500 text-sm mt-1">{errors.tipoEvento.message}</p>
                )}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="data" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Data prevista
                </label>
                <input
                  id="data"
                  type="date"
                  {...register('data')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="convidados" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                  Número de convidados
                </label>
                <input
                  id="convidados"
                  type="number"
                  {...register('convidados')}
                  className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300"
                  placeholder="Ex: 100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mensagem" className="block text-sm font-body text-charcoal-700 mb-2 tracking-wide">
                Mensagem *
              </label>
              <textarea
                id="mensagem"
                rows={5}
                {...register('mensagem')}
                className="w-full px-5 py-3.5 bg-white border border-charcoal-200 rounded-sm text-charcoal-900 placeholder:text-charcoal-400 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500/30 transition-all duration-300 resize-none"
                placeholder="Conte-nos sobre seu evento..."
              />
              {errors.mensagem && (
                <p className="text-red-500 text-sm mt-1">{errors.mensagem.message}</p>
              )}
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              icon={Send}
              className="w-full md:w-auto"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
            </Button>
          </motion.form>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="bg-white p-8 rounded-sm border border-charcoal-100/50">
              <h3 className="font-display text-xl text-charcoal-900 mb-8">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-charcoal-400">WhatsApp</p>
                    <a href={whatsappLink()} className="text-charcoal-900 hover:text-gold-500 transition-colors font-medium">
                      {site.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-charcoal-400">Email</p>
                    <a href={`mailto:${site.email}`} className="text-charcoal-900 hover:text-gold-500 transition-colors font-medium">
                      {site.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-charcoal-400">Endereço</p>
                    <p className="text-charcoal-900 font-medium">
                      {site.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-gold-500" />
                  </div>
                  <div>
                    <p className="font-body text-sm text-charcoal-400">Horário de Atendimento</p>
                    <p className="text-charcoal-900 font-medium">
                      {site.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div>
              <p className="font-body text-sm text-charcoal-400 mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold-500" />
                Localização
              </p>
              <MapEmbed height="h-48" zoom={16} />
            </div>

            {/* WhatsApp CTA */}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-green-500/10 border border-green-500/20 rounded-sm p-6 hover:bg-green-500/20 transition-colors group"
            >
              <p className="font-display text-lg text-charcoal-900 mb-2">Prefere falar agora?</p>
              <p className="text-charcoal-500 text-sm mb-4">
                Clique para falar diretamente conosco pelo WhatsApp.
              </p>
              <span className="inline-flex items-center gap-2 text-green-600 font-medium text-sm group-hover:gap-3 transition-all">
                <Phone className="w-4 h-4" />
                Fale pelo WhatsApp
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

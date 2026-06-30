import { motion } from 'framer-motion'

interface SectionTitleProps {
  subtitle?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  light?: boolean
}

export function SectionTitle({ subtitle, title, description, align = 'center', light = false }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`mb-16 md:mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {subtitle && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`inline-block font-script text-xl md:text-2xl italic mb-4 ${
            light ? 'text-gold-300' : 'text-gold-500'
          }`}
        >
          {subtitle}
        </motion.span>
      )}
      <h2
        className={`section-title mb-6 ${
          light ? 'text-white' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className={`max-w-2xl mx-auto text-lg leading-relaxed ${
            align === 'center' ? 'mx-auto' : ''
          } ${light ? 'text-charcoal-300' : 'text-charcoal-500'}`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}

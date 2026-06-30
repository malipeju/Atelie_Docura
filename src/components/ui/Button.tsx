import { motion } from 'framer-motion'
import { ArrowRight, type LucideIcon } from 'lucide-react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'outline' | 'ghost' | 'gold'
  size?: 'sm' | 'md' | 'lg'
  icon?: LucideIcon
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  disabled?: boolean
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  href,
  onClick,
  className = '',
  type = 'button',
}: ButtonProps) {
  const baseStyles = `
    inline-flex items-center justify-center gap-2
    font-body font-medium tracking-wide
    transition-all duration-500 ease-out
    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500
    disabled:opacity-50 disabled:cursor-not-allowed
  `

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-10 py-4 text-lg',
  }

  const variantStyles = {
    primary: `
      bg-charcoal-900 text-white
      hover:bg-charcoal-800
      active:bg-charcoal-900
      shadow-lg shadow-black/10 hover:shadow-xl hover:shadow-black/15
    `,
    outline: `
      border-2 border-charcoal-900 text-charcoal-900
      hover:bg-charcoal-900 hover:text-white
      active:bg-charcoal-800
    `,
    ghost: `
      text-charcoal-900 bg-transparent
      hover:bg-charcoal-100
    `,
    gold: `
      bg-gold-500 text-white
      hover:bg-gold-600
      active:bg-gold-700
      shadow-lg shadow-gold-500/25 hover:shadow-xl hover:shadow-gold-500/30
    `,
  }

  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    className: `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} group ${className}`,
  }

  if (href) {
    return (
      <motion.a href={href} {...motionProps}>
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button type={type} onClick={onClick} {...motionProps}>
      {content}
    </motion.button>
  )
}

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

interface ParallaxLayerProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

/**
 * ParallaxLayer - creates a subtle parallax scrolling effect on its children.
 *
 * How it works:
 * - Tracks the element's position relative to the viewport using Framer Motion's useScroll
 * - "offset: ['start end', 'end start']" means: progress = 0 when element top
 *   touches viewport bottom, progress = 1 when element bottom touches viewport top
 * - useTransform maps this progress (0→1) to a Y translation range
 * - speed controls intensity: 0.15 means ~15px of movement as element scrolls through
 * - The effect uses CSS transforms (GPU-accelerated) via Framer Motion for 60fps performance
 */
export function ParallaxLayer({ children, speed = 0.15, className = '' }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [speed * 120, -speed * 120])

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`}>
      <motion.div style={{ y, willChange: 'transform' }}>
        {children}
      </motion.div>
    </div>
  )
}

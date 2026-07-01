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
 * Uses framer-motion's useScroll with a target ref to track the element's
 * position relative to the viewport. framer-motion batches these internally
 * for smooth 60fps performance.
 *
 * NOTE: Each instance creates a ResizeObserver. Keep the total number of
 * ParallaxLayer instances on a page to a reasonable amount (≤5).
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

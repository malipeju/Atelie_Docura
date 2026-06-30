import { useState, useEffect } from 'react'

export function useScrollDirection() {
  const [direction, setDirection] = useState<'up' | 'down'>('up')
  const [isAtTop, setIsAtTop] = useState(true)

  useEffect(() => {
    let lastScroll = 0

    const handleScroll = () => {
      const currentScroll = window.scrollY
      setIsAtTop(currentScroll < 50)

      if (currentScroll <= 0) {
        setDirection('up')
        lastScroll = 0
        return
      }

      if (currentScroll > lastScroll) {
        setDirection('down')
      } else {
        setDirection('up')
      }
      lastScroll = currentScroll
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return { direction, isAtTop }
}

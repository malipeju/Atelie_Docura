import { useState, useEffect, useRef } from 'react'

interface UseCountUpOptions {
  end: number
  duration?: number
  separator?: string
  suffix?: string
  prefix?: string
  decimals?: number
  start?: number
}

function formatNumber(value: number, separator: string, decimals: number): string {
  const parts = value.toFixed(decimals).split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return parts.join(decimals > 0 ? '.' : '')
}

export function useCountUp({ end, duration = 2, separator = ',', suffix = '', prefix = '', decimals = 0, start = 0 }: UseCountUpOptions) {
  const [count, setCount] = useState(start)
  const startTime = useRef<number | null>(null)
  const rafId = useRef<number | null>(null)

  useEffect(() => {
    startTime.current = null

    const animate = (timestamp: number) => {
      if (startTime.current === null) {
        startTime.current = timestamp
      }

      const elapsed = (timestamp - startTime.current) / 1000
      const progress = Math.min(elapsed / duration, 1)

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = start + (end - start) * eased

      setCount(current)

      if (progress < 1) {
        rafId.current = requestAnimationFrame(animate)
      } else {
        setCount(end)
      }
    }

    rafId.current = requestAnimationFrame(animate)

    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current)
      }
    }
  }, [end, duration, start])

  const formatted = prefix + formatNumber(count, separator, decimals) + suffix

  return { count, formatted }
}

import { useCountUp } from '../../hooks/useCountUp'

interface CountUpDisplayProps {
  value: number
  suffix?: string
  separator?: string
  decimals?: number
  duration?: number
}

export function CountUpDisplay({ value, suffix = '', separator = '.', decimals = 0, duration = 2.5 }: CountUpDisplayProps) {
  const { formatted } = useCountUp({ end: value, duration, separator, suffix, decimals })
  return <>{formatted}</>
}

import { useEffect, useRef } from 'react'
import { animate } from 'motion'

interface AnimatedCounterProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  duration?: number
}

/**
 * Pattern B: Value interpolator / Animated Counter using core Motion `animate()`.
 * Interpolates numeric values smoothly over an easeOut curve without breaking DOM layout.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
  duration = 0.25,
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const prevValueRef = useRef<number>(value)

  useEffect(() => {
    const node = spanRef.current
    if (!node) return

    const from = prevValueRef.current
    const to = value
    prevValueRef.current = to

    if (Math.abs(to - from) < 0.0001) {
      node.textContent = `${prefix}${to.toFixed(decimals)}${suffix}`
      return
    }

    const controls = animate(from, to, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        if (spanRef.current) {
          spanRef.current.textContent = `${prefix}${latest.toFixed(decimals)}${suffix}`
        }
      },
    })

    return () => controls.stop()
  }, [value, decimals, prefix, suffix, duration])

  return (
    <span ref={spanRef} className={className}>
      {`${prefix}${value.toFixed(decimals)}${suffix}`}
    </span>
  )
}

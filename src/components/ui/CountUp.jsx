import { useEffect, useRef, useState } from 'react'

/**
 * Animates numeric values smoothly from 0 (or 1 for values >= 1) up to the target value
 * once scrolled into view. Preserves prefixes/suffixes, comma formatting, and zero-padding.
 */
export default function CountUp({ value, duration = 1150, padStart = 0, suffix = '', prefix = '', className = '' }) {
  const ref = useRef(null)
  const rawStr = String(value ?? '').trim()
  const match = rawStr.match(/^([^0-9-]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/)
  const parsedPrefix = match ? match[1] : prefix
  const numericTarget = match ? Number(match[2].replace(/,/g, '')) : null
  const hasCommas = match ? match[2].includes(',') : false
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0
  const parsedSuffix = match ? match[3] : suffix

  const [displayValue, setDisplayValue] = useState(
    numericTarget !== null && numericTarget > 0 ? (numericTarget >= 1 ? 1 : 0) : rawStr,
  )
  const animatedRef = useRef(false)

  useEffect(() => {
    animatedRef.current = false
    if (numericTarget === null || Number.isNaN(numericTarget)) {
      setDisplayValue(rawStr)
      return undefined
    }

    const prefersReduced = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced || numericTarget === 0) {
      setDisplayValue(numericTarget)
      return undefined
    }

    const el = ref.current
    if (!el) return undefined

    let rafId = 0
    const runAnimation = () => {
      if (animatedRef.current) return
      animatedRef.current = true
      const start = numericTarget >= 1 ? 1 : 0
      const startTime = performance.now()
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        // easeOutCubic
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = start + (numericTarget - start) * eased
        setDisplayValue(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current))
        if (progress < 1) {
          rafId = window.requestAnimationFrame(step)
        } else {
          setDisplayValue(numericTarget)
        }
      }
      rafId = window.requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          runAnimation()
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)

    return () => {
      observer.disconnect()
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [rawStr, numericTarget, duration, decimals])

  if (numericTarget === null || Number.isNaN(numericTarget)) {
    return <span ref={ref} className={className}>{rawStr}</span>
  }

  let formatted
  if (decimals > 0) {
    formatted = Number(displayValue).toLocaleString('en-IN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  } else if (hasCommas) {
    formatted = Math.round(Number(displayValue)).toLocaleString('en-US')
  } else {
    formatted = String(Math.round(Number(displayValue)))
    if (padStart > 0) formatted = formatted.padStart(padStart, '0')
  }

  return (
    <span ref={ref} className={className}>
      {prefix || parsedPrefix}{formatted}{parsedSuffix || suffix}
    </span>
  )
}


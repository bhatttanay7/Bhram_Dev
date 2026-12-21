import { useEffect, useRef, useState } from 'react'

/**
 * Smoothly floats elements into place from left, right, up, or scale when they enter the viewport.
 */
export default function Reveal({
  children,
  from = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
  immediate = false,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const prefersReduced = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setVisible(true)
      return undefined
    }

    if (immediate) {
      const id = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(id)
    }

    const el = ref.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [immediate])

  const style = delay ? { transitionDelay: `${delay}ms`, ...rest.style } : rest.style

  return (
    <Tag
      ref={ref}
      {...rest}
      style={style}
      className={`bhram-reveal reveal-${from} ${visible ? 'is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}


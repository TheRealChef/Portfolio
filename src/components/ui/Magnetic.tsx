import { useRef, useEffect, type ReactNode, type CSSProperties } from 'react'

interface MagneticProps {
  children: ReactNode
  strength?: number
  className?: string
  style?: CSSProperties
}

export function Magnetic({ children, strength = 0.32, className = '', style = {} }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current =
      document.documentElement.classList.contains('no-motion') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const onMove = (e: React.MouseEvent) => {
    if (reduced.current) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * strength
    const y = (e.clientY - (r.top + r.height / 2)) * strength
    el.style.transform = `translate(${x}px, ${y}px)`
  }

  const onLeave = () => {
    const el = ref.current
    if (el) el.style.transform = 'translate(0,0)'
  }

  return (
    <span
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={className}
      style={{ display: 'inline-flex', transition: 'transform .35s var(--ease)', ...style }}
    >
      {children}
    </span>
  )
}

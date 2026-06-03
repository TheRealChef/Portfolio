import React, { useEffect, useRef } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

interface RevealProps {
  children?: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  style?: CSSProperties
  [key: string]: unknown
}

export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', style = {}, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('no-motion')
    ) return

    el.style.opacity = '0'
    el.style.transform = 'translateY(26px)'
    el.style.transition = `opacity .8s var(--ease) ${delay}ms, transform .8s var(--ease) ${delay}ms`
    el.style.willChange = 'opacity, transform'

    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            el.style.opacity = '1'
            el.style.transform = 'none'
            io.unobserve(el)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])

  const TagAny = Tag as React.ElementType
  return (
    <TagAny ref={ref} className={`reveal ${className}`} style={style} {...rest}>
      {children}
    </TagAny>
  )
}

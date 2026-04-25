import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

interface AccessibilityContextValue {
  highContrast: boolean
  reducedMotion: boolean
  toggleHighContrast: () => void
  toggleReducedMotion: () => void
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null)

function getInitialReducedMotion() {
  const saved = localStorage.getItem('reducedMotion')
  if (saved === 'true') return true
  if (saved === 'false') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [highContrast, setHighContrast] = useState(() => localStorage.getItem('highContrast') === 'true')
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion)

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-contrast', highContrast)
    localStorage.setItem('highContrast', String(highContrast))
  }, [highContrast])

  useEffect(() => {
    document.documentElement.classList.toggle('a11y-reduced-motion', reducedMotion)
    localStorage.setItem('reducedMotion', String(reducedMotion))
  }, [reducedMotion])

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        reducedMotion,
        toggleHighContrast: () => setHighContrast((prev) => !prev),
        toggleReducedMotion: () => setReducedMotion((prev) => !prev),
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider')
  }
  return context
}

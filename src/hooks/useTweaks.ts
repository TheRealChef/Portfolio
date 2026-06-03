import { useState, useCallback } from 'react'
import type { TweakState } from '../types'

const DEFAULTS: TweakState = {
  dir: 'mono',
  theme: 'dark',
  lang: 'en',
  accent: 'auto',
  motion: true,
  textScale: 100,
}

const KEY = 'portfolio-tweaks'

function load(): TweakState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...DEFAULTS, ...JSON.parse(raw) }
  } catch {}
  return DEFAULTS
}

export function useTweaks(): [TweakState, <K extends keyof TweakState>(key: K, value: TweakState[K]) => void] {
  const [state, setState] = useState<TweakState>(load)

  const set = useCallback(<K extends keyof TweakState>(key: K, value: TweakState[K]) => {
    setState(prev => {
      const next = { ...prev, [key]: value }
      try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
      return next
    })
  }, [])

  return [state, set]
}

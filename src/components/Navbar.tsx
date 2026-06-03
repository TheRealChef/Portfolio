import { useState, useEffect } from 'react'
import { Icon } from './ui/Icons'
import type { translations } from '../i18n/translations'
import type { Dir, AppTheme, Lang } from '../types'

type T = typeof translations.en

interface NavbarProps {
  t: T
  lang: Lang
  toggleLang: () => void
  theme: AppTheme
  toggleTheme: () => void
  dir: Dir
  setDir: (d: Dir) => void
  onHome: () => void
}

function Monogram() {
  return (
    <span style={{ width: 34, height: 34, display: 'inline-grid', placeItems: 'center', border: '1px solid var(--line-2)', borderRadius: 'var(--radius)', background: 'var(--bg-2)', color: 'var(--fg)' }}>
      <span className="display" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.04em' }}>HK</span>
    </span>
  )
}

function IconBtn({ children, onClick, label }: { children: React.ReactNode; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-label={label}
      style={{ width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'transparent', border: '1px solid var(--line-2)', borderRadius: 'var(--radius)', color: 'var(--fg-2)', transition: 'all .2s var(--ease)' }}
      onMouseEnter={e => { e.currentTarget.style.color = 'var(--fg)'; e.currentTarget.style.borderColor = 'var(--fg)' }}
      onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg-2)'; e.currentTarget.style.borderColor = 'var(--line-2)' }}>
      {children}
    </button>
  )
}

function StyleSwitch({ dir, setDir, t }: { dir: Dir; setDir: (d: Dir) => void; t: T }) {
  return (
    <div role="group" aria-label={t.ui.style} title="Compare design directions"
      style={{ display: 'inline-flex', border: '1px solid var(--line-2)', borderRadius: 'var(--radius)', padding: 2, background: 'var(--bg-3)' }}>
      {(['mono', 'quiet'] as Dir[]).map((k, i) => (
        <button key={k} onClick={() => setDir(k)} aria-pressed={dir === k} style={{
          position: 'relative', zIndex: 1, border: 'none',
          background: dir === k ? 'var(--accent)' : 'transparent',
          color: dir === k ? 'var(--accent-fg)' : 'var(--fg-2)',
          fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.72rem',
          padding: '0.42rem 0.7rem', borderRadius: 'calc(var(--radius) - 1px)',
          transition: 'all .25s var(--ease)', letterSpacing: '0.04em',
        }}>{i === 0 ? 'A' : 'B'}</button>
      ))}
    </div>
  )
}

export default function Navbar({ t, lang, toggleLang, theme, toggleTheme, dir, setDir, onHome }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 24)
    h()
    window.addEventListener('scroll', h, { passive: true })
    return () => window.removeEventListener('scroll', h)
  }, [])

  const links: [string, string][] = [
    ['about', t.nav.about], ['skills', t.nav.skills], ['experience', t.nav.experience],
    ['projects', t.nav.projects], ['personal', t.nav.personal], ['contact', t.nav.contact],
  ]

  const go = (id: string) => {
    setOpen(false)
    if (location.hash && location.hash !== '#/') location.hash = ''
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 30)
  }

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, transition: 'all .4s var(--ease)',
      background: scrolled ? 'color-mix(in oklab, var(--bg) 82%, transparent)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px) saturate(1.2)' : 'none',
      borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
    }}>
      <nav className="wrap" style={{ height: 'clamp(58px, 7vw, 72px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
        <button onClick={onHome} aria-label="Home" style={{ background: 'none', border: 'none', padding: 0, display: 'inline-flex', alignItems: 'center', gap: '0.7rem', color: 'var(--fg)' }}>
          <Monogram />
          <span className="mono" style={{ fontSize: '0.82rem', letterSpacing: '0.04em', color: 'var(--fg-2)' }}>
            kuhar<span style={{ color: 'var(--accent)' }}>.</span>dev
          </span>
        </button>

        <ul style={{ display: 'flex', gap: '0.2rem', listStyle: 'none', margin: 0, padding: 0 }} className="nav-desktop">
          {links.map(([id, label]) => (
            <li key={id}>
              <button onClick={() => go(id)} className="ulink"
                style={{ background: 'none', border: 'none', color: 'var(--fg-2)', fontSize: '0.86rem', padding: '0.5rem 0.8rem', fontFamily: dir === 'mono' ? 'var(--font-mono)' : 'var(--font-body)', fontWeight: 500 }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--fg-2)'}>
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }} className="nav-controls">
          <StyleSwitch dir={dir} setDir={setDir} t={t} />
          <IconBtn onClick={toggleTheme} label="Toggle theme">
            {theme === 'dark' ? Icon.sun() : Icon.moon()}
          </IconBtn>
          <IconBtn onClick={toggleLang} label="Toggle language">
            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600 }}>{lang === 'en' ? 'EN' : 'HR'}</span>
          </IconBtn>
          <a href="#contact" onClick={e => { e.preventDefault(); go('contact') }} className="btn btn-accent btn-sm nav-hire">
            {t.nav.hireMe}
          </a>
        </div>

        <button className="nav-burger" onClick={() => setOpen(!open)} aria-label="Menu"
          style={{ display: 'none', background: 'none', border: '1px solid var(--line-2)', borderRadius: 'var(--radius)', width: 40, height: 40, flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 5, color: 'var(--fg)' }}>
          <span style={{ width: 18, height: 1.6, background: 'currentColor', transition: 'all .3s', transform: open ? 'rotate(45deg) translateY(4.6px)' : 'none' }} />
          <span style={{ width: 18, height: 1.6, background: 'currentColor', opacity: open ? 0 : 1 }} />
          <span style={{ width: 18, height: 1.6, background: 'currentColor', transition: 'all .3s', transform: open ? 'rotate(-45deg) translateY(-4.6px)' : 'none' }} />
        </button>
      </nav>

      {open && (
        <div className="nav-mobile" style={{ borderTop: '1px solid var(--line)', background: 'color-mix(in oklab, var(--bg) 94%, transparent)', backdropFilter: 'blur(14px)' }}>
          <div className="wrap" style={{ padding: '1rem 0 1.4rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            {links.map(([id, label]) => (
              <button key={id} onClick={() => go(id)}
                style={{ background: 'none', border: 'none', textAlign: 'left', color: 'var(--fg)', fontSize: '1.1rem', padding: '0.7rem 0.2rem', fontFamily: 'var(--font-display)', borderBottom: '1px solid var(--line)' }}>
                {label}
              </button>
            ))}
            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
              <StyleSwitch dir={dir} setDir={setDir} t={t} />
              <IconBtn onClick={toggleTheme} label="Theme">{theme === 'dark' ? Icon.sun() : Icon.moon()}</IconBtn>
              <IconBtn onClick={toggleLang} label="Language">
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600 }}>{lang === 'en' ? 'EN' : 'HR'}</span>
              </IconBtn>
              <a href="#contact" onClick={e => { e.preventDefault(); go('contact') }} className="btn btn-accent btn-sm">
                {t.nav.hireMe}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

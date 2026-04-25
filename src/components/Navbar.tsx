import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'
import { useAccessibility } from '../context/AccessibilityContext'
import { useTheme } from '../context/ThemeContext'

const NAV_HREFS = [
  '#about',
  '#skills',
  '#experience',
  '#education',
  '#projects',
  '#now',
  '#personal',
  '#contact',
] as const

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()
  const { highContrast, reducedMotion, toggleHighContrast, toggleReducedMotion } = useAccessibility()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (href: string) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const navLabels = [
    t.nav.about,
    t.nav.skills,
    t.nav.experience,
    t.nav.education,
    t.nav.projects,
    t.nav.now,
    t.nav.personal,
    t.nav.contact,
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/60'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <BrandMark className="w-14 h-9" />
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_HREFS.map((href, i) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                className="px-4 py-2 text-sm text-zinc-400 hover:text-zinc-100 rounded-lg hover:bg-zinc-800/60 transition-all duration-150"
              >
                {navLabels[i]}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 text-xs font-medium whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
            {t.nav.availableNow}
          </span>

          <button
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 text-xs font-medium transition-all duration-150"
            aria-label="Toggle color theme"
            aria-pressed={theme === 'light'}
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
            {t.nav.theme}: {theme === 'dark' ? t.nav.dark : t.nav.light}
          </button>

          <button
            onClick={toggleHighContrast}
            className="px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 text-xs font-medium transition-all duration-150"
            aria-label="Toggle high contrast"
            aria-pressed={highContrast}
          >
            {t.nav.contrast}: {highContrast ? 'On' : 'Off'}
          </button>

          <button
            onClick={toggleReducedMotion}
            className="px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 text-xs font-medium transition-all duration-150"
            aria-label="Toggle reduced motion"
            aria-pressed={reducedMotion}
          >
            {t.nav.motion}: {reducedMotion ? 'On' : 'Off'}
          </button>

          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-zinc-100 text-sm font-medium transition-all duration-150"
            aria-label="Switch language"
          >
            <span>{language === 'en' ? '🇭🇷' : '🇬🇧'}</span>
            <span>{language === 'en' ? 'HR' : 'EN'}</span>
          </button>

          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium whitespace-nowrap shadow-md shadow-indigo-500/25 hover:shadow-indigo-500/35 transition-all"
          >
            <MailIcon />
            {t.nav.hireMe}
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-zinc-800 transition-colors"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-5 h-px bg-zinc-300 block"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-5 h-px bg-zinc-300 block"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-5 h-px bg-zinc-300 block"
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-950/95 backdrop-blur-md border-b border-zinc-800"
          >
            <ul className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_HREFS.map((href, i) => (
                <li key={href}>
                  <button
                    onClick={() => handleNav(href)}
                    className="w-full text-left px-4 py-3 text-sm text-zinc-300 hover:text-white hover:bg-zinc-800/60 rounded-lg transition-all"
                  >
                    {navLabels[i]}
                  </button>
                </li>
              ))}
              <li className="pt-2 flex gap-2">
                <button
                  onClick={toggleTheme}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium transition-colors"
                >
                  {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
                  {t.nav.theme}: {theme === 'dark' ? t.nav.dark : t.nav.light}
                </button>
                <button
                  onClick={toggleHighContrast}
                  className="flex-1 flex items-center justify-center px-4 py-3 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium transition-colors"
                >
                  {t.nav.contrast}: {highContrast ? 'On' : 'Off'}
                </button>
              </li>
              <li className="flex gap-2">
                <button
                  onClick={toggleReducedMotion}
                  className="flex-1 flex items-center justify-center px-4 py-3 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium transition-colors"
                >
                  {t.nav.motion}: {reducedMotion ? 'On' : 'Off'}
                </button>
                <button
                  onClick={toggleLanguage}
                  className="flex-1 flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border border-zinc-700 text-zinc-300 text-sm font-medium transition-colors"
                >
                  <span>{language === 'en' ? '🇭🇷' : '🇬🇧'}</span>
                  <span>{language === 'en' ? 'HR' : 'EN'}</span>
                </button>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium whitespace-nowrap transition-colors"
                >
                  <MailIcon />
                  {t.nav.hireMe}
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3a7.5 7.5 0 1 0 9 9A9 9 0 1 1 12 3z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`rounded-xl border border-indigo-400/50 bg-gradient-to-b from-indigo-500/15 to-sky-500/10 text-indigo-300 inline-flex items-center justify-center px-2 shadow-sm shadow-indigo-500/25 transition-all duration-200 group-hover:border-indigo-300/80 group-hover:text-indigo-200 group-hover:shadow-indigo-500/40 ${className ?? ''}`}>
      <svg width="100%" height="100%" viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4" y="4" width="40" height="22" rx="4" />
        <path d="M24 26v3" />
        <path d="M17 30h14" />
        <path d="M14 10v10" />
        <path d="M14 15h6" />
        <path d="M20 10v10" />
        <path d="M28 10v10" />
        <path d="M28 15l6-5" />
        <path d="M28 15l6 5" />
      </svg>
    </span>
  )
}

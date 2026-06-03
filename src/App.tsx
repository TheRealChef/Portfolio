import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Education from './components/Education'
import Projects from './components/Projects'
import Now from './components/Now'
import Personal from './components/Personal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CaseStudy from './components/CaseStudy'
import { useTweaks } from './hooks/useTweaks'
import { useGitLabProjects } from './hooks/useGitLabProjects'
import { translations } from './i18n/translations'
import { hexIsLight } from './utils'

type Route = { type: 'home' } | { type: 'case'; id: number }

function parseRoute(): Route {
  const m = location.hash.match(/^#\/case\/(\d+)/)
  return m ? { type: 'case', id: Number(m[1]) } : { type: 'home' }
}

function applyAccent(accent: string) {
  const root = document.documentElement
  if (!accent || accent === 'auto') {
    root.style.removeProperty('--accent')
    root.style.removeProperty('--accent-soft')
    root.style.removeProperty('--accent-fg')
    return
  }
  root.style.setProperty('--accent', accent)
  root.style.setProperty('--accent-soft', `color-mix(in oklab, ${accent} 14%, transparent)`)
  root.style.setProperty('--accent-fg', hexIsLight(accent) ? '#16130d' : '#ffffff')
}

export default function App() {
  const [tw, setTweak] = useTweaks()
  const [route, setRoute] = useState<Route>(parseRoute)
  const { projects, loading, live } = useGitLabProjects()

  const lang = tw.lang === 'hr' ? 'hr' as const : 'en' as const
  const t = translations[lang]

  /* Apply design tokens to <html> */
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-dir', tw.dir)
    root.setAttribute('data-theme', tw.theme)
    root.setAttribute('lang', lang)
    root.classList.toggle('no-motion', !tw.motion)
    root.style.fontSize = `${(tw.textScale / 100) * 16}px`
    applyAccent(tw.accent)
  }, [tw.dir, tw.theme, tw.motion, tw.textScale, tw.accent, lang])

  /* Hash-based routing */
  useEffect(() => {
    const h = () => {
      setRoute(parseRoute())
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', h)
    return () => window.removeEventListener('hashchange', h)
  }, [])

  const openCase = (id: number) => { location.hash = `#/case/${id}` }
  const back = () => {
    location.hash = ''
    setTimeout(() => document.getElementById('projects')?.scrollIntoView({ behavior: 'auto' }), 40)
  }
  const goHome = () => {
    if (route.type !== 'home') location.hash = ''
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar
        t={t} lang={lang}
        toggleLang={() => setTweak('lang', lang === 'en' ? 'hr' : 'en')}
        theme={tw.theme} toggleTheme={() => setTweak('theme', tw.theme === 'dark' ? 'light' : 'dark')}
        dir={tw.dir} setDir={d => setTweak('dir', d)}
        onHome={goHome}
      />
      <main id="main">
        {route.type === 'home' ? (
          <>
            <Hero t={t} dir={tw.dir} />
            <About t={t} />
            <Skills t={t} dir={tw.dir} />
            <Experience t={t} />
            <Education t={t} />
            <Projects t={t} lang={lang} projects={projects} loading={loading} live={live} onCase={openCase} />
            <Now t={t} />
            <Personal t={t} />
            <Contact t={t} />
          </>
        ) : (
          <CaseStudy projectId={route.id} t={t} lang={lang} projects={projects} loading={loading} onBack={back} />
        )}
      </main>
      <Footer t={t} />
    </>
  )
}

import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import { LanguageProvider } from './context/LanguageContext'
import { AccessibilityProvider } from './context/AccessibilityContext'
import { ThemeProvider } from './context/ThemeContext'

const About = lazy(() => import('./components/About'))
const Skills = lazy(() => import('./components/Skills'))
const Experience = lazy(() => import('./components/Experience'))
const Projects = lazy(() => import('./components/Projects'))
const Education = lazy(() => import('./components/Education'))
const Now = lazy(() => import('./components/Now'))
const Personal = lazy(() => import('./components/Personal'))
const Contact = lazy(() => import('./components/Contact'))

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AccessibilityProvider>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <div className="min-h-screen bg-zinc-950">
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              <Hero />
              <Suspense fallback={<SectionFallback />}>
                <About />
                <Skills />
                <Experience />
                <Education />
                <Projects />
                <Now />
                <Personal />
                <Contact />
              </Suspense>
            </main>
            <Footer />
          </div>
        </AccessibilityProvider>
      </LanguageProvider>
    </ThemeProvider>
  )
}

function SectionFallback() {
  return (
    <div className="px-6 py-24">
      <div className="max-w-6xl mx-auto h-36 rounded-2xl border border-zinc-800 bg-zinc-900/70 animate-pulse" />
    </div>
  )
}

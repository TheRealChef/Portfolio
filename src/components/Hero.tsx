import { motion } from 'framer-motion'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

const TECH_TAGS = ['.NET', 'Angular', 'Node.js', 'TypeScript', 'SQL', 'C#']

export default function Hero() {
  const { t } = useLanguage()
  const { theme } = useTheme()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className={`absolute inset-0 dot-grid ${theme === 'light' ? 'opacity-70' : 'opacity-40'}`} />
      <div className={`absolute inset-0 ${theme === 'light' ? 'bg-gradient-to-b from-white/30 via-stone-50/10 to-stone-100/80' : 'bg-gradient-to-b from-transparent via-transparent to-zinc-950'}`} />
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{
          background: theme === 'light'
            ? 'radial-gradient(circle, rgba(79, 70, 229, 0.35), rgba(56, 189, 248, 0.12), transparent 70%)'
            : 'radial-gradient(circle, #6366f1, transparent 70%)',
          opacity: theme === 'light' ? 0.25 : 0.1,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>{t.hero.available}</span>
          <span className="text-emerald-500/70">•</span>
          <span>{t.hero.responseTime}</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-none mb-6"
        >
          <span className="text-gradient block">Hrvoje</span>
          <span className="text-gradient-accent block">Kuhar</span>
        </motion.h1>

        {/* Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex items-center justify-center gap-2 text-xl md:text-2xl text-zinc-400 font-medium mb-4"
        >
          <span>{t.hero.role}</span>
          <span className="text-zinc-700">·</span>
          <span className="text-zinc-500">{t.hero.location}</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="text-zinc-500 text-lg max-w-xl mx-auto mb-10"
        >
          {t.hero.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.52 }}
          className="text-zinc-400 text-sm sm:text-base max-w-3xl mx-auto mb-10"
        >
          {t.hero.credibility}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
          className="flex items-center justify-center gap-3 flex-wrap mb-14"
        >
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-all duration-150 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
          >
            {t.hero.viewProjects}
          </button>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold transition-all duration-150 hover:-translate-y-0.5"
          >
            {t.hero.getInTouch}
          </button>
          <a
            href={SITE.gitlab}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white font-semibold transition-all duration-150 hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <GitLabIcon />
            GitLab
          </a>
        </motion.div>

        {/* Tech tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {TECH_TAGS.map((tag, i) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.7 + i * 0.06 }}
              className="px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 text-sm"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-600 text-xs"
        >
          <span>{t.hero.scroll}</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function GitLabIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .11.18l2.44 7.49h8.26l2.44-7.51A.42.42 0 0 1 18.18 2a.43.43 0 0 1 .11.18l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.92z" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

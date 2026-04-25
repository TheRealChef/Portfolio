import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const year = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="border-t border-zinc-800/60 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
        <div className="flex items-center gap-2">
          <BrandMark className="w-12 h-7" />
          <span>{SITE.name}</span>
        </div>

        <p>© {year} — {t.footer.builtWith}</p>

        <div className="flex items-center gap-4">
          <a href={`mailto:${SITE.email}`} className="hover:text-zinc-300 transition-colors">
            Email
          </a>
          <a href={SITE.gitlab} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">
            GitLab
          </a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}

function BrandMark({ className }: { className?: string }) {
  return (
    <span className={`rounded-lg border border-indigo-400/50 bg-gradient-to-b from-indigo-500/15 to-sky-500/10 text-indigo-300 inline-flex items-center justify-center px-1.5 shadow-sm shadow-indigo-500/20 ${className ?? ''}`}>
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

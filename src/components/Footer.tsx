import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

export default function Footer() {
  const year = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="border-t border-zinc-800/60 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
            HK
          </span>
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

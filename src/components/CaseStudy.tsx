import { FadeIn } from './ui/FadeIn'
import { useGitLabProjects } from '../hooks/useGitLabProjects'
import { useLanguage } from '../context/LanguageContext'

interface CaseStudyProps {
  projectId: number
}

function formatDate(iso: string, language: 'en' | 'hr') {
  const locale = language === 'hr' ? 'hr-HR' : 'en-GB'
  return new Date(iso).toLocaleDateString(locale, { day: '2-digit', month: 'short', year: 'numeric' })
}

export default function CaseStudy({ projectId }: CaseStudyProps) {
  const { projects, loading, error } = useGitLabProjects()
  const { language, t } = useLanguage()

  const project = projects.find((item) => item.id === projectId)

  const highlights = project
    ? [
        project.topics.length > 0 ? project.topics.slice(0, 4).join(', ') : t.caseStudy.fallbackTopic,
        project.default_branch ? `${t.caseStudy.defaultBranch}: ${project.default_branch}` : t.caseStudy.noBranch,
        `${t.caseStudy.lastUpdated}: ${formatDate(project.last_activity_at, language)}`,
      ]
    : []

  return (
    <section className="section-shell">
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <a
            href="/#projects"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-700 text-zinc-300 hover:text-white hover:border-zinc-500 text-sm transition-all"
          >
            <BackIcon />
            {t.caseStudy.backToProjects}
          </a>
        </FadeIn>

        {loading && (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8 animate-pulse">
            <div className="h-4 w-24 rounded bg-zinc-800 mb-3" />
            <div className="h-8 w-3/4 rounded bg-zinc-800 mb-4" />
            <div className="h-4 w-full rounded bg-zinc-800 mb-2" />
            <div className="h-4 w-5/6 rounded bg-zinc-800" />
          </div>
        )}

        {error && (
          <FadeIn>
            <div className="mt-8 rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-red-300 text-sm">
              {error}
            </div>
          </FadeIn>
        )}

        {!loading && !error && !project && (
          <FadeIn>
            <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-8">
              <h1 className="text-2xl font-semibold text-zinc-100 mb-2">{t.caseStudy.notFoundTitle}</h1>
              <p className="text-zinc-400">{t.caseStudy.notFoundText}</p>
            </div>
          </FadeIn>
        )}

        {!loading && !error && project && (
          <>
            <FadeIn delay={0.05}>
              <article className="mt-8 rounded-2xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-zinc-900/40 p-8">
                <p className="text-xs uppercase tracking-[0.2em] text-indigo-300/90 mb-3">{t.caseStudy.label}</p>
                <h1 className="text-3xl sm:text-4xl font-semibold text-zinc-100 leading-tight mb-4">{project.name}</h1>
                <p className="text-zinc-400 leading-relaxed max-w-3xl">
                  {project.description || t.projects.noDescription}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                  {project.star_count > 0 && <Tag>{t.caseStudy.stars}: {project.star_count}</Tag>}
                  {project.forks_count > 0 && <Tag>{t.caseStudy.forks}: {project.forks_count}</Tag>}
                  <Tag>{t.caseStudy.lastUpdated}: {formatDate(project.last_activity_at, language)}</Tag>
                </div>
              </article>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <FadeIn delay={0.1}>
                <Card title={t.caseStudy.challengeTitle}>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t.caseStudy.challengeText}</p>
                </Card>
              </FadeIn>

              <FadeIn delay={0.14}>
                <Card title={t.caseStudy.solutionTitle}>
                  <p className="text-zinc-400 text-sm leading-relaxed">{t.caseStudy.solutionText}</p>
                </Card>
              </FadeIn>

              <FadeIn delay={0.18}>
                <Card title={t.caseStudy.highlightsTitle}>
                  <ul className="space-y-2 text-sm text-zinc-300">
                    {highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeIn>

              <FadeIn delay={0.22}>
                <Card title={t.caseStudy.linksTitle}>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={project.web_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-200 hover:text-white text-sm transition-all"
                    >
                      {t.caseStudy.viewSource}
                      <ExternalIcon />
                    </a>
                  </div>
                </Card>
              </FadeIn>
            </div>
          </>
        )}
      </div>
    </section>
  )
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="h-full rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
      <h2 className="text-zinc-100 text-lg font-medium mb-3">{title}</h2>
      {children}
    </div>
  )
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="px-2.5 py-1 rounded-md border border-zinc-700 bg-zinc-900 text-zinc-300">{children}</span>
  )
}

function BackIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  )
}

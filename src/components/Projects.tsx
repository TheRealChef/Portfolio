import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { useGitLabProjects } from '../hooks/useGitLabProjects'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

function SkeletonCard() {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 animate-pulse">
      <div className="h-5 bg-zinc-800 rounded mb-3 w-3/4" />
      <div className="h-3 bg-zinc-800 rounded mb-2" />
      <div className="h-3 bg-zinc-800 rounded mb-5 w-4/5" />
      <div className="flex gap-2 mb-4">
        <div className="h-5 bg-zinc-800 rounded w-16" />
        <div className="h-5 bg-zinc-800 rounded w-20" />
        <div className="h-5 bg-zinc-800 rounded w-14" />
      </div>
      <div className="h-3 bg-zinc-800 rounded w-24" />
    </div>
  )
}

export default function Projects() {
  const { projects, loading, error } = useGitLabProjects()
  const { t } = useLanguage()
  const featuredProjects = projects.slice(0, 2)
  const remainingProjects = projects.slice(2)
  const standardProjects = remainingProjects.length > 0 ? remainingProjects : featuredProjects

  return (
    <section id="projects" className="section-shell section-rule bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.projects.label}
          title={t.projects.title}
          description={t.projects.description}
        />

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {error && (
          <FadeIn>
            <div className="text-center py-16">
              <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mb-6">
                <span>⚠</span>
                {error}
              </div>
              <p className="text-zinc-500 text-sm mb-6">
                {t.projects.configNote}
              </p>
              <a
                href={SITE.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-sm font-medium transition-all"
              >
                {t.projects.viewGitLab}
              </a>
            </div>
          </FadeIn>
        )}

        {!loading && !error && projects.length === 0 && (
          <FadeIn>
            <div className="text-center py-16 text-zinc-500">
              {t.projects.noProjects}
            </div>
          </FadeIn>
        )}

        {!loading && !error && projects.length > 0 && (
          <>
            <FadeIn>
              <div className="mb-10">
                <div className="mb-4">
                  <h3 className="text-zinc-100 text-xl font-semibold">{t.projects.featuredTitle}</h3>
                  <p className="text-zinc-500 text-sm mt-1">{t.projects.featuredDescription}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  {featuredProjects.map((project, i) => (
                    <FadeIn key={project.id} delay={0.05 + i * 0.07}>
                      <article className="group relative overflow-hidden flex flex-col bg-gradient-to-b from-zinc-900 to-zinc-900/50 border border-zinc-800 rounded-2xl p-7 h-full hover:border-indigo-500/45 hover:-translate-y-1 transition-all duration-200">
                        <div className="absolute -right-8 -top-10 w-28 h-28 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <FolderIcon />
                            <h4 className="text-zinc-100 font-semibold text-base group-hover:text-indigo-300 transition-colors line-clamp-1">
                              {project.name}
                            </h4>
                          </div>
                          <ArrowIcon />
                        </div>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-5 line-clamp-3 min-h-[3.75rem]">
                          {project.description || t.projects.noDescription}
                        </p>

                        {project.topics.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.topics.slice(0, 5).map((topic) => (
                              <span
                                key={topic}
                                className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="grid grid-cols-3 gap-2 text-xs text-zinc-500 mb-5">
                          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-2">
                            <p className="text-zinc-400">{t.caseStudy.stars}</p>
                            <p className="text-zinc-200 mt-0.5">{project.star_count}</p>
                          </div>
                          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-2">
                            <p className="text-zinc-400">{t.caseStudy.forks}</p>
                            <p className="text-zinc-200 mt-0.5">{project.forks_count}</p>
                          </div>
                          <div className="rounded-lg border border-zinc-800 bg-zinc-900/60 px-2.5 py-2">
                            <p className="text-zinc-400">{t.caseStudy.lastUpdated}</p>
                            <p className="text-zinc-200 mt-0.5">{formatDate(project.last_activity_at)}</p>
                          </div>
                        </div>

                        <div className="mt-auto pt-3 border-t border-zinc-800/80 flex items-center gap-2">
                          <a
                            href={`#/case-study/${project.id}`}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-200 hover:text-white hover:bg-indigo-500/30 text-xs font-semibold transition-all"
                          >
                            {t.projects.caseStudy}
                            <ArrowRightIcon />
                          </a>
                          <a
                            href={project.web_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-xs font-semibold transition-all"
                          >
                            {t.projects.sourceCode}
                            <ExternalIcon />
                          </a>
                        </div>
                      </article>
                    </FadeIn>
                  ))}
                </div>
              </div>
            </FadeIn>

            <div className="mb-4">
              <h3 className="text-zinc-100 text-xl font-semibold">{t.projects.allProjects}</h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {standardProjects.map((project, i) => (
              <FadeIn key={project.id} delay={(i % 6) * 0.06}>
                <article className="group flex flex-col bg-zinc-900 border border-zinc-800 rounded-2xl p-6 h-full hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <FolderIcon />
                      <h3 className="text-zinc-100 font-semibold text-sm group-hover:text-indigo-300 transition-colors line-clamp-1">
                        {project.name}
                      </h3>
                    </div>
                    <ArrowIcon />
                  </div>

                  <p className="text-zinc-500 text-sm leading-relaxed mb-5 line-clamp-2 min-h-[2.5rem]">
                    {project.description || t.projects.noDescription}
                  </p>

                  {project.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.topics.slice(0, 4).map((topic) => (
                        <span
                          key={topic}
                          className="px-2 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-zinc-600 mt-auto">
                    {project.star_count > 0 && (
                      <span className="flex items-center gap-1">
                        <StarIcon />
                        {project.star_count}
                      </span>
                    )}
                    {project.forks_count > 0 && (
                      <span className="flex items-center gap-1">
                        <ForkIcon />
                        {project.forks_count}
                      </span>
                    )}
                    <span className="ml-auto">{formatDate(project.last_activity_at)}</span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-zinc-800/80 flex items-center gap-2">
                    <a
                      href={`#/case-study/${project.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-300 hover:text-white hover:bg-indigo-500/25 text-xs font-medium transition-all"
                    >
                      {t.projects.caseStudy}
                      <ArrowRightIcon />
                    </a>
                    <a
                      href={project.web_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-xs font-medium transition-all"
                    >
                      {t.projects.sourceCode}
                      <ExternalIcon />
                    </a>
                  </div>
                </article>
              </FadeIn>
              ))}
            </div>
          </>
        )}

        {!loading && !error && projects.length > 0 && (
          <FadeIn delay={0.2}>
            <div className="text-center mt-10">
              <a
                href={SITE.gitlab}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-white text-sm font-medium transition-all"
              >
                {t.projects.viewAllOnGitLab}
                <ArrowRightIcon />
              </a>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  )
}

function FolderIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo-400 shrink-0">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-700 group-hover:text-indigo-400 transition-colors shrink-0">
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17L17 7M17 7H9M17 7v8" />
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  )
}

function ForkIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" />
      <path d="M6 9v1a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M12 12v3" />
    </svg>
  )
}

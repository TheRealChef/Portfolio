import { Reveal } from './ui/Reveal'
import { Icon } from './ui/Icons'
import { PROJECT_CONTENT } from '../data'
import { fmtDate } from '../utils'
import type { GitLabProject } from '../types'
import type { translations } from '../i18n/translations'
import type { Lang } from '../types'

type T = typeof translations.en

interface CaseStudyProps {
  projectId: number
  t: T
  lang: Lang
  projects: GitLabProject[]
  loading: boolean
  onBack: () => void
}

function Meta({ icon, label, value }: { icon?: (p?: object) => JSX.Element; label: string; value: string | number }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--fg-3)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: '0.92rem', color: 'var(--fg)', marginTop: '0.2rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
        {icon && icon({ width: 13, height: 13 })}{value}
      </div>
    </div>
  )
}

function Placeholder({ label, ratio = '16 / 9' }: { label: string; ratio?: string }) {
  return (
    <div style={{
      aspectRatio: ratio, width: '100%', borderRadius: 'var(--radius)', overflow: 'hidden',
      border: '1px solid var(--line)', position: 'relative', background: 'var(--bg-inset)',
      backgroundImage: 'repeating-linear-gradient(45deg, var(--line) 0 1px, transparent 1px 11px)',
      display: 'grid', placeItems: 'center',
    }}>
      <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-3)', letterSpacing: '0.08em', background: 'var(--bg-2)', padding: '0.3rem 0.7rem', borderRadius: '4px', border: '1px solid var(--line)' }}>{label}</span>
    </div>
  )
}

export default function CaseStudy({ projectId, t, lang, projects, loading, onBack }: CaseStudyProps) {
  const project = projects.find(p => p.id === projectId)
  const custom = project ? PROJECT_CONTENT[project.name.toLowerCase()] : null
  const highlights = custom ? custom.highlights[lang] : project ? [
    project.topics.length ? project.topics.slice(0, 4).join(', ') : t.caseStudy.fallbackTopic,
    `${t.caseStudy.defaultBranch}: ${project.default_branch}`,
    `${t.caseStudy.lastUpdated}: ${fmtDate(project.last_activity_at, lang)}`,
  ] : []

  return (
    <section className="section" style={{ paddingTop: 'clamp(7rem, 12vw, 11rem)', minHeight: '100svh' }}>
      <div className="wrap" style={{ maxWidth: '52rem' }}>
        <button onClick={onBack} className="btn btn-sm" style={{ marginBottom: '2rem' }}>
          {Icon.back({ width: 14, height: 14 })} {t.caseStudy.backToProjects}
        </button>

        {loading && <div className="card" style={{ height: '14rem', opacity: 0.5 }} />}

        {!loading && !project && (
          <div className="card" style={{ padding: '2.4rem' }}>
            <h1 className="display" style={{ margin: 0, fontSize: '2rem' }}>{t.caseStudy.notFoundTitle}</h1>
            <p style={{ color: 'var(--fg-2)' }}>{t.caseStudy.notFoundText}</p>
          </div>
        )}

        {!loading && project && (
          <>
            <Reveal>
              <p className="eyebrow" style={{ marginBottom: '1.2rem' }}>{t.caseStudy.label}</p>
              <h1 className="display" style={{ margin: 0, fontSize: 'clamp(2.4rem, 6vw, 4rem)', color: 'var(--fg)' }}>{project.name}</h1>
              <p style={{ margin: '1.4rem 0 0', color: 'var(--fg-2)', fontSize: '1.1rem', lineHeight: 1.6 }}>{project.description || t.projects.noDescription}</p>
              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.6rem', flexWrap: 'wrap' }}>
                <Meta icon={Icon.star} label={t.caseStudy.stars} value={project.star_count} />
                <Meta icon={Icon.fork} label={t.caseStudy.forks} value={project.forks_count} />
                <Meta label={t.caseStudy.lastUpdated} value={fmtDate(project.last_activity_at, lang)} />
              </div>
            </Reveal>

            <Reveal delay={80} style={{ margin: '2.2rem 0' }}>
              <Placeholder label="project screenshot / demo" />
            </Reveal>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 18rem), 1fr))', gap: '1.2rem' }}>
              <Reveal className="card" style={{ padding: '1.8rem' }}>
                <h2 className="display" style={{ margin: '0 0 0.9rem', fontSize: '1.3rem' }}>{t.caseStudy.challengeTitle}</h2>
                <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: '0.95rem', lineHeight: 1.65 }}>{custom ? custom.challenge[lang] : t.caseStudy.challengeText}</p>
              </Reveal>
              <Reveal delay={70} className="card" style={{ padding: '1.8rem' }}>
                <h2 className="display" style={{ margin: '0 0 0.9rem', fontSize: '1.3rem' }}>{t.caseStudy.solutionTitle}</h2>
                <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: '0.95rem', lineHeight: 1.65 }}>{custom ? custom.solution[lang] : t.caseStudy.solutionText}</p>
              </Reveal>
            </div>

            <Reveal delay={120} className="card" style={{ padding: '1.8rem', marginTop: '1.2rem' }}>
              <h2 className="display" style={{ margin: '0 0 1.1rem', fontSize: '1.3rem' }}>{t.caseStudy.highlightsTitle}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {highlights.map(h => (
                  <li key={h} style={{ display: 'flex', gap: '0.7rem', color: 'var(--fg-2)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                    <span style={{ color: 'var(--accent)', marginTop: '0.15rem' }}>{Icon.check({ width: 15, height: 15 })}</span>{h}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} style={{ marginTop: '1.6rem' }}>
              <a className="btn btn-accent" href={project.web_url} target="_blank" rel="noopener noreferrer">
                {t.caseStudy.viewSource} {Icon.arrowUpRight()}
              </a>
            </Reveal>
          </>
        )}
      </div>
    </section>
  )
}

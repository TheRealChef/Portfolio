import { useState } from 'react'
import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import { Icon } from './ui/Icons'
import { SITE } from '../config'
import { PROJECT_CONTENT } from '../data'
import { fmtDate } from '../utils'
import type { GitLabProject } from '../types'
import type { translations } from '../i18n/translations'
import type { Lang } from '../types'

type T = typeof translations.en

interface ProjectsProps {
  t: T
  lang: Lang
  projects: GitLabProject[]
  loading: boolean
  live: boolean
  onCase: (id: number) => void
}

function hasCase(p: GitLabProject) {
  return !!PROJECT_CONTENT[p.name.toLowerCase()]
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

function ProjectFeatured({ p, t, lang, onCase }: { p: GitLabProject; t: T; lang: Lang; onCase: (id: number) => void }) {
  const [hover, setHover] = useState(false)
  return (
    <article className="card" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{ padding: 'clamp(1.4rem, 3vw, 2rem)', height: '100%', display: 'flex', flexDirection: 'column', transform: hover ? 'translateY(-4px)' : 'none', borderColor: hover ? 'var(--line-2)' : 'var(--line)', boxShadow: hover ? 'var(--shadow)' : 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.9rem' }}>
        <span className="chip" style={{ borderColor: 'color-mix(in oklab, var(--accent) 45%, var(--line-2))', color: 'var(--accent)' }}>★ {t.projects.featuredTitle}</span>
        <span style={{ color: hover ? 'var(--accent)' : 'var(--fg-3)', transform: hover ? 'translate(2px,-2px)' : 'none', transition: 'all .3s var(--ease)' }}>{Icon.arrowUpRight({ width: 18, height: 18 })}</span>
      </div>
      <h3 className="display" style={{ margin: 0, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: 'var(--fg)' }}>{p.name}</h3>
      <p style={{ margin: '0.8rem 0 1.2rem', color: 'var(--fg-2)', fontSize: '0.96rem', lineHeight: 1.6, flex: 1 }}>{p.description || t.projects.noDescription}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.2rem' }}>
        {p.topics.slice(0, 5).map(x => <span key={x} className="chip">{x}</span>)}
      </div>
      <div style={{ display: 'flex', gap: '1.4rem', marginBottom: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--line)' }}>
        <Meta icon={Icon.star} label={t.caseStudy.stars} value={p.star_count} />
        <Meta icon={Icon.fork} label={t.caseStudy.forks} value={p.forks_count} />
        <Meta label={t.caseStudy.lastUpdated} value={fmtDate(p.last_activity_at, lang)} />
      </div>
      <div style={{ display: 'flex', gap: '0.6rem', marginTop: 'auto' }}>
        {hasCase(p) && (
          <button className="btn btn-accent btn-sm" onClick={() => onCase(p.id)}>
            {t.projects.caseStudy} {Icon.arrow({ width: 14, height: 14 })}
          </button>
        )}
        <a className="btn btn-sm" href={p.web_url} target="_blank" rel="noopener noreferrer">
          {t.projects.sourceCode} {Icon.arrowUpRight({ width: 14, height: 14 })}
        </a>
      </div>
    </article>
  )
}

function ProjectRow({ p, t, lang, onCase }: { p: GitLabProject; t: T; lang: Lang; onCase: (id: number) => void }) {
  const [hover, setHover] = useState(false)
  const clickable = hasCase(p)
  return (
    <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onClick={() => clickable ? onCase(p.id) : window.open(p.web_url, '_blank')}
      style={{ borderTop: '1px solid var(--line)', padding: 'clamp(1.1rem, 2.5vw, 1.6rem) 0', cursor: 'pointer', display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '1.2rem', alignItems: 'center' }}>
      <span className="mono" style={{ fontSize: '0.78rem', color: hover ? 'var(--accent)' : 'var(--fg-3)', transition: 'color .25s', minWidth: '4.5rem' }}>{fmtDate(p.last_activity_at, lang)}</span>
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem', flexWrap: 'wrap' }}>
          <h4 className="display" style={{ margin: 0, fontSize: 'clamp(1.15rem, 2.2vw, 1.6rem)', color: hover ? 'var(--accent)' : 'var(--fg)', transition: 'color .25s', transform: hover ? 'translateX(6px)' : 'none' }}>{p.name}</h4>
          {clickable && <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--accent)', border: '1px solid color-mix(in oklab, var(--accent) 45%, var(--line-2))', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>CASE STUDY</span>}
        </div>
        <p style={{ margin: '0.4rem 0 0', color: 'var(--fg-3)', fontSize: '0.9rem', lineHeight: 1.5, maxWidth: '44rem', transform: hover ? 'translateX(6px)' : 'none', transition: 'transform .25s' }}>{p.description || t.projects.noDescription}</p>
      </div>
      <span style={{ color: hover ? 'var(--accent)' : 'var(--fg-3)', transform: hover ? 'translateX(4px)' : 'none', transition: 'all .25s' }}>{Icon.arrow({ width: 18, height: 18 })}</span>
    </div>
  )
}

export default function Projects({ t, lang, projects, loading, live, onCase }: ProjectsProps) {
  const featured = projects.slice(0, 2)
  const rest = projects.slice(2)

  return (
    <section id="projects" className="section">
      <div className="wrap">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1 }}>
            <SectionHead index="05" label={t.projects.label} title={t.projects.title} description={t.projects.description} />
          </div>
          <Reveal style={{ marginBottom: 'clamp(2.5rem, 5vw, 4rem)' }}>
            <span className="chip" style={{ gap: '0.5rem' }}>
              {live
                ? <span className="live-dot" />
                : <span style={{ width: 7, height: 7, borderRadius: 99, background: 'var(--fg-3)', display: 'inline-block' }} />}
              {live ? t.projects.live : t.projects.sample}
            </span>
          </Reveal>
        </div>

        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 18rem), 1fr))', gap: '1.2rem' }}>
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="card" style={{ height: '12rem', opacity: 0.5 }} />)}
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 26rem), 1fr))', gap: '1.2rem', marginBottom: '1.2rem' }}>
              {featured.map((p, i) => (
                <Reveal key={p.id} delay={i * 90}>
                  <ProjectFeatured p={p} t={t} lang={lang} onCase={onCase} />
                </Reveal>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {rest.map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <ProjectRow p={p} t={t} lang={lang} onCase={onCase} />
                </Reveal>
              ))}
            </div>
            <Reveal delay={120} style={{ marginTop: '2.2rem' }}>
              <a className="btn" href={SITE.gitlab} target="_blank" rel="noopener noreferrer">
                {t.projects.viewAllOnGitLab} {Icon.arrowUpRight()}
              </a>
            </Reveal>
          </>
        )}
      </div>
    </section>
  )
}

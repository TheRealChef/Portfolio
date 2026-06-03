import { Reveal } from './ui/Reveal'
import { Magnetic } from './ui/Magnetic'
import { Icon } from './ui/Icons'
import { SITE } from '../config'
import { TECH_TAGS } from '../data'
import type { translations } from '../i18n/translations'
import type { Dir } from '../types'

type T = typeof translations.en

interface HeroProps {
  t: T
  dir: Dir
}

function AvailBadge({ t }: { t: T }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', padding: '0.45rem 0.85rem', border: '1px solid var(--line-2)', borderRadius: '99px', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--fg-2)' }}>
      <span className="live-dot" /> {t.hero.available} <span style={{ color: 'var(--fg-3)' }}>·</span> {t.hero.responseTime}
    </span>
  )
}

function HeroCTAs({ t }: { t: T }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
      <Magnetic>
        <button className="btn btn-accent" onClick={() => go('projects')}>{t.hero.viewProjects} {Icon.arrow()}</button>
      </Magnetic>
      <Magnetic strength={0.2}>
        <button className="btn" onClick={() => go('contact')}>{t.hero.getInTouch}</button>
      </Magnetic>
      <a className="btn" href={SITE.gitlab} target="_blank" rel="noopener noreferrer">{Icon.gitlab()} GitLab</a>
    </div>
  )
}

function HeroMono({ t }: { t: T }) {
  return (
    <section style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden', paddingTop: '6rem', paddingBottom: '5.5rem' }} className="grid-bg">
      <div className="wrap" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: '2.6rem' }}>
          <Reveal><AvailBadge t={t} /></Reveal>
          <Reveal as="h1" delay={90} className="display" style={{ fontSize: 'clamp(2.8rem, 10vw, 7.6rem)', lineHeight: 1.0, margin: 0, color: 'var(--fg)' }}>
            Hrvoje<br />
            <span style={{ color: 'var(--fg-3)', WebkitTextStroke: '1.2px var(--fg)' } as React.CSSProperties}>Kuhar</span>
          </Reveal>
          <Reveal delay={180} style={{ display: 'flex', gap: '2.4rem', flexWrap: 'wrap', alignItems: 'flex-start', borderTop: '1px solid var(--line)', paddingTop: '1.6rem' }}>
            <div style={{ flex: '0 0 auto' }}>
              <p className="mono" style={{ margin: 0, fontSize: '0.72rem', color: 'var(--fg-3)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>01 / Roles</p>
              <p className="display" style={{ margin: '0.4rem 0 0', fontSize: '1.3rem', fontWeight: 600, lineHeight: 1.1 }}>{t.hero.role}</p>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.95rem', color: 'var(--accent)', fontWeight: 500 }}>{t.hero.rolesExtra}</p>
              <p className="mono" style={{ margin: '0.45rem 0 0', fontSize: '0.82rem', color: 'var(--fg-2)' }}>
                {Icon.globe({ width: 13, height: 13, style: { display: 'inline', verticalAlign: '-2px', marginRight: 4 } })}{t.hero.location}
              </p>
            </div>
            <p style={{ flex: '1 1 340px', margin: 0, color: 'var(--fg-2)', fontSize: 'clamp(1.05rem, 1.7vw, 1.32rem)', lineHeight: 1.5, maxWidth: '34rem' }}>{t.hero.intro}</p>
          </Reveal>
          <Reveal delay={260}><HeroCTAs t={t} /></Reveal>
        </div>
      </div>
      <div className="marquee-mask" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, borderTop: '1px solid var(--line)', padding: '1rem 0', overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' } as React.CSSProperties}>
        <div className="marquee-track">
          {[...TECH_TAGS, '.NET', 'CLICS', 'Fiscalization', ...TECH_TAGS, '.NET', 'CLICS', 'Fiscalization'].map((tag, i) => (
            <span key={i} className="mono" style={{ fontSize: '0.86rem', color: 'var(--fg-3)', display: 'inline-flex', alignItems: 'center', gap: '2.5rem' }}>
              {tag}<span style={{ color: 'var(--accent)' }}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function HeroQuiet({ t }: { t: T }) {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  return (
    <section style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', position: 'relative', paddingTop: '6rem', paddingBottom: '4rem' }}>
      <div className="wrap" style={{ width: '100%' }}>
        <div style={{ maxWidth: '54rem' }}>
          <Reveal style={{ marginBottom: '2rem' }}><AvailBadge t={t} /></Reveal>
          <Reveal as="p" delay={70} className="eyebrow" style={{ marginBottom: '1.6rem' }}>{t.hero.role} · {t.hero.rolesExtra} · {t.hero.location}</Reveal>
          <Reveal as="h1" delay={120} className="display" style={{ fontSize: 'clamp(3rem, 8.5vw, 7rem)', margin: 0, color: 'var(--fg)', letterSpacing: '-0.02em' }}>
            Hrvoje Kuhar
          </Reveal>
          <Reveal as="p" delay={190} style={{ margin: '1.8rem 0 0', color: 'var(--fg-2)', fontSize: 'clamp(1.15rem, 2.2vw, 1.6rem)', lineHeight: 1.5, maxWidth: '40rem', fontFamily: 'var(--font-display)', fontWeight: 300 }}>
            {t.hero.intro}
          </Reveal>
          <Reveal as="p" delay={240} style={{ margin: '1.4rem 0 0', color: 'var(--fg-3)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '34rem' }}>{t.hero.credibility}</Reveal>
          <Reveal delay={300} style={{ marginTop: '2.4rem' }}><HeroCTAs t={t} /></Reveal>
          <Reveal delay={360} style={{ marginTop: '3.4rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--fg-3)', marginRight: '0.4rem' }}>STACK</span>
            {TECH_TAGS.map(tag => <span key={tag} className="chip">{tag}</span>)}
          </Reveal>
        </div>
      </div>
      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: 'var(--fg-3)' }}>
        <span className="mono" style={{ fontSize: '0.68rem', letterSpacing: '0.2em' }}>{t.hero.scroll.toUpperCase()}</span>
        <button onClick={() => go('about')} style={{ background: 'none', border: 'none', color: 'inherit', padding: 0 }} aria-label="Scroll down">
          {Icon.arrowDown({ width: 14, height: 14 })}
        </button>
      </div>
    </section>
  )
}

export default function Hero({ t, dir }: HeroProps) {
  return dir === 'mono' ? <HeroMono t={t} /> : <HeroQuiet t={t} />
}

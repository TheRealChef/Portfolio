import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import { Icon } from './ui/Icons'
import { SITE } from '../config'
import { richText } from '../utils'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

export default function About({ t }: { t: T }) {
  const stats = [
    [t.about.statValues[0], t.about.stats.yearsExp],
    [t.about.statValues[1], t.about.stats.mainPlatform],
    [t.about.statValues[2], t.about.stats.coreStacks],
    [t.about.statValues[3], t.about.stats.fiscalMarkets],
  ]

  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" label={t.about.label} title={t.about.title} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 22rem), 1fr))', gap: 'clamp(2rem, 4vw, 4rem)', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <Reveal as="p" style={{ margin: 0, color: 'var(--fg)', fontSize: 'clamp(1.1rem, 1.8vw, 1.3rem)', lineHeight: 1.6 }}
              dangerouslySetInnerHTML={{ __html: richText(t.about.bio1) }} />
            <Reveal as="p" delay={60} style={{ margin: 0, color: 'var(--fg-2)', lineHeight: 1.7 }}
              dangerouslySetInnerHTML={{ __html: richText(t.about.bio2) }} />
            <Reveal as="p" delay={120} style={{ margin: 0, color: 'var(--fg-2)', lineHeight: 1.7 }}
              dangerouslySetInnerHTML={{ __html: richText(t.about.bio3) }} />
            <Reveal as="p" delay={160} style={{ margin: 0, color: 'var(--fg-2)', lineHeight: 1.7 }}
              dangerouslySetInnerHTML={{ __html: richText(t.about.bio4) }} />
            <Reveal delay={200} style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap', marginTop: '0.6rem' }}>
              <a className="btn btn-sm" href={`mailto:${SITE.email}`}>{Icon.mail()} {SITE.email}</a>
              <a className="btn btn-sm" href={SITE.gitlab} target="_blank" rel="noopener noreferrer">{Icon.gitlab()} GitLab</a>
            </Reveal>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {stats.map(([v, l], i) => (
                <Reveal key={l} delay={i * 70} className="card" style={{ padding: '1.5rem' }}>
                  <div className="display" style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', color: 'var(--accent)', fontWeight: 700, lineHeight: 1 }}>{v}</div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--fg-3)', marginTop: '0.6rem', letterSpacing: '0.04em' }}>{l}</div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120} className="card" style={{ padding: '1.5rem' }}>
              <p className="eyebrow" style={{ marginBottom: '1.1rem' }}>{t.about.languagesLabel}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                {t.about.languagesList.map(l => (
                  <div key={l.name} style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                    <span style={{ fontSize: '1.4rem' }}>{l.flag}</span>
                    <div style={{ flex: 1 }}>
                      <span style={{ color: 'var(--fg)', fontWeight: 600, fontSize: '0.92rem' }}>{l.name}</span>
                      <span style={{ color: 'var(--fg-3)', fontSize: '0.82rem' }}> — {l.description}</span>
                    </div>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)' }}>{l.level}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}

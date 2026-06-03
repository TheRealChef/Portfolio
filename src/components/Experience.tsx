import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

export default function Experience({ t }: { t: T }) {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead index="03" label={t.experience.label} title={t.experience.title} description={t.experience.description} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {t.experience.items.map((item, i) => (
            <Reveal key={i} delay={i * 80}>
              <article style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 13rem) 1fr', gap: 'clamp(1rem, 3vw, 3rem)', padding: 'clamp(1.6rem, 3vw, 2.4rem) 0', borderTop: '1px solid var(--line)' }} className="exp-row">
                <div>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.04em' }}>{item.period}</span>
                  <p style={{ margin: '0.6rem 0 0', color: 'var(--fg-3)', fontSize: '0.84rem' }} className="mono">{item.company}</p>
                </div>
                <div>
                  <h3 className="display" style={{ margin: 0, fontSize: 'clamp(1.4rem, 2.6vw, 2rem)', color: 'var(--fg)' }}>{item.title}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '1.1rem 0 1.4rem', display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    {item.description.map((d, j) => (
                      <li key={j} style={{ display: 'flex', gap: '0.7rem', color: 'var(--fg-2)', fontSize: '0.96rem', lineHeight: 1.55 }}>
                        <span style={{ color: 'var(--accent)', flex: '0 0 auto', marginTop: '0.1rem' }}>—</span>{d}
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {item.tech.map(x => <span key={x} className="chip">{x}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

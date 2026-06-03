import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

export default function Education({ t }: { t: T }) {
  return (
    <section id="education" className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap">
        <SectionHead index="04" label={t.education.label} title={t.education.title} description={t.education.description} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 24rem), 1fr))', gap: '1.2rem' }}>
          {t.education.items.map((e, i) => (
            <Reveal key={i} delay={i * 90} className="card" style={{ padding: 'clamp(1.5rem, 3vw, 2.2rem)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--fg-3)' }}>{e.period}</span>
                <span className="chip" style={{
                  borderColor: e.status === 'completed' ? 'color-mix(in oklab, var(--accent) 50%, var(--line-2))' : 'var(--line-2)',
                  color: e.status === 'completed' ? 'var(--accent)' : 'var(--fg-3)',
                }}>
                  {e.status === 'completed' ? t.education.completed : t.education.leftForCareer}
                </span>
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: '1.4rem', color: 'var(--fg)' }}>{e.degree}</h3>
              <p className="mono" style={{ margin: '0.4rem 0 0', fontSize: '0.8rem', color: 'var(--fg-3)' }}>{e.institution} · {e.location}</p>
              <p style={{ margin: '1rem 0 1.3rem', color: 'var(--fg-2)', fontSize: '0.94rem', lineHeight: 1.6 }}>{e.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginTop: 'auto' }}>
                {e.highlights.map(h => <span key={h} className="chip">{h}</span>)}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

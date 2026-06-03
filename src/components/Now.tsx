import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import { Icon } from './ui/Icons'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

const icons = [Icon.ship, Icon.layers, Icon.doc]

export default function Now({ t }: { t: T }) {
  return (
    <section id="now" className="section">
      <div className="wrap">
        <SectionHead index="06" label={t.now.label} title={t.now.title} description={t.now.description} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 17rem), 1fr))', gap: '1.2rem' }}>
          {t.now.cards.map((c, i) => (
            <Reveal key={i} delay={i * 90} className="card" style={{ padding: 'clamp(1.5rem, 3vw, 2rem)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 'var(--radius)', border: '1px solid var(--line-2)', color: 'var(--accent)', background: 'var(--accent-soft)' }}>
                {icons[i]()}
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: '1.3rem', color: 'var(--fg)' }}>{c.title}</h3>
              <p style={{ margin: 0, color: 'var(--fg-2)', fontSize: '0.94rem', lineHeight: 1.6 }}>{c.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

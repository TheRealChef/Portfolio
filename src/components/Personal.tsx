import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import { Icon } from './ui/Icons'
import { INTEREST_ICONS } from '../data'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

const interestIcons: Record<string, (p?: object) => JSX.Element> = {
  gamepad: Icon.gamepad,
  camera: Icon.camera,
  music: Icon.music,
  pen: Icon.pen,
}

export default function Personal({ t }: { t: T }) {
  const p = t.personal
  const cards = [
    { d: p.firefighter, icon: Icon.flame },
    { d: p.football, icon: Icon.ball },
  ]

  return (
    <section id="personal" className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap">
        <SectionHead index="07" label={p.label} title={p.title} description={p.description} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 24rem), 1fr))', gap: '1.2rem', marginBottom: '1.2rem' }}>
          {cards.map(({ d, icon }, i) => (
            <Reveal key={i} delay={i * 90} className="card" style={{ padding: 'clamp(1.6rem, 3vw, 2.2rem)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem' }}>
                <div style={{ width: 48, height: 48, display: 'grid', placeItems: 'center', borderRadius: 'var(--radius)', border: '1px solid var(--line-2)', color: 'var(--accent)', background: 'var(--accent-soft)' }}>{icon()}</div>
                <span className="chip" style={{ borderColor: 'color-mix(in oklab, var(--accent) 40%, var(--line-2))', color: 'var(--accent)' }}>{d.badge}</span>
              </div>
              <h3 className="display" style={{ margin: 0, fontSize: '1.6rem', color: 'var(--fg)' }}>{d.title}</h3>
              <p className="mono" style={{ margin: '0.3rem 0 1rem', fontSize: '0.8rem', color: 'var(--accent)' }}>{d.subtitle}</p>
              <p style={{ margin: '0 0 1.4rem', color: 'var(--fg-2)', fontSize: '0.94rem', lineHeight: 1.65 }}>{d.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {d.stats.map(([v, l], j) => (
                  <div key={j} style={{ padding: '0.6rem 0.9rem', borderRadius: 'var(--radius)', border: '1px solid var(--line)', background: 'var(--bg-3)' }}>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem', color: 'var(--fg)' }}>{v}</div>
                    <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--fg-3)' }}>{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="card" style={{ padding: 'clamp(1.4rem, 3vw, 2rem)' }}>
          <p className="eyebrow" style={{ marginBottom: '1.3rem' }}>{p.otherInterests}</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(8rem, 1fr))', gap: '1rem' }}>
            {p.interests.map((label, i) => (
              <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.7rem', padding: '1.3rem 0.5rem', borderRadius: 'var(--radius)', border: '1px solid var(--line)', background: 'var(--bg-3)', color: 'var(--fg-2)', transition: 'all .2s var(--ease)' }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--fg)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg-2)'; e.currentTarget.style.borderColor = 'var(--line)' }}>
                <span style={{ color: 'var(--accent)' }}>{(interestIcons[INTEREST_ICONS[i]] || Icon.pen)()}</span>
                <span style={{ fontSize: '0.88rem', fontWeight: 500 }}>{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

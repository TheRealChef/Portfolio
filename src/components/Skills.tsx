import { useState } from 'react'
import { Reveal } from './ui/Reveal'
import { SectionHead } from './ui/SectionHead'
import { SKILL_GROUPS } from '../data'
import type { translations } from '../i18n/translations'
import type { Dir } from '../types'

type T = typeof translations.en

export default function Skills({ t, dir }: { t: T; dir: Dir }) {
  const [active, setActive] = useState(0)
  const cats = SKILL_GROUPS.map(g => g.category)
  const group = SKILL_GROUPS[active]
  const total = SKILL_GROUPS.reduce((n, g) => n + g.skills.length, 0)

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
      <div className="wrap">
        <SectionHead index="02" label={t.skills.label} title={t.skills.title} description={t.skills.description} />
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 16rem) 1fr', gap: 'clamp(1.5rem, 4vw, 3.5rem)', alignItems: 'start' }} className="skills-grid">
          <Reveal style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {cats.map((c, i) => {
              const on = i === active
              return (
                <button key={c} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}
                  style={{ textAlign: 'left', background: 'none', border: 'none', padding: '0.85rem 0', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'baseline', gap: '0.8rem', color: on ? 'var(--fg)' : 'var(--fg-3)', transition: 'all .3s var(--ease)' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: on ? 'var(--accent)' : 'var(--fg-3)' }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="display" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 2rem)', fontWeight: dir === 'mono' ? 600 : 400, transform: on ? 'translateX(6px)' : 'none', transition: 'transform .3s var(--ease)' }}>
                    {(t.skills.categories as Record<string, string>)[c] || c}
                  </span>
                </button>
              )
            })}
          </Reveal>
          <div className="card" style={{ padding: 'clamp(1.5rem, 3vw, 2.4rem)', minHeight: '18rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.8rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <p className="mono" style={{ margin: 0, fontSize: '0.72rem', color: 'var(--fg-3)', letterSpacing: '0.16em' }}>{String(active + 1).padStart(2, '0')} / {String(cats.length).padStart(2, '0')}</p>
                <h3 className="display" style={{ margin: '0.4rem 0 0', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--fg)' }}>{(t.skills.categories as Record<string, string>)[group.category] || group.category}</h3>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="display" style={{ fontSize: '2.6rem', color: 'var(--accent)', fontWeight: 700, lineHeight: 1 }}>{group.skills.length}</div>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--fg-3)' }}>/ {total} total</div>
              </div>
            </div>
            <div key={active} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {group.skills.map((s, i) => (
                <span key={s} className="chip" style={{ fontSize: '0.86rem', padding: '0.55rem 0.9rem', animation: 'skillIn .5s var(--ease) both', animationDelay: `${i * 40}ms` }}>{s}</span>
              ))}
            </div>
            <style>{`@keyframes skillIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } } html.no-motion .chip { animation: none !important; }`}</style>
          </div>
        </div>
      </div>
    </section>
  )
}

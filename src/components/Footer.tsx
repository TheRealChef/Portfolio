import { Icon } from './ui/Icons'
import { SITE } from '../config'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

function Monogram() {
  return (
    <span style={{ width: 34, height: 34, display: 'inline-grid', placeItems: 'center', border: '1px solid var(--line-2)', borderRadius: 'var(--radius)', background: 'var(--bg-2)', color: 'var(--fg)' }}>
      <span className="display" style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.04em' }}>HK</span>
    </span>
  )
}

export default function Footer({ t }: { t: T }) {
  return (
    <footer style={{ borderTop: '1px solid var(--line)', padding: '3rem 0 2.5rem', marginTop: 'auto' }}>
      <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Monogram />
          <div>
            <div style={{ color: 'var(--fg)', fontWeight: 600, fontSize: '0.92rem' }}>{SITE.name}</div>
            <div className="mono" style={{ color: 'var(--fg-3)', fontSize: '0.74rem' }}>{t.footer.builtWith}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <a className="chip" href={SITE.gitlab} target="_blank" rel="noopener noreferrer">{Icon.gitlab({ width: 13, height: 13 })} GitLab</a>
          <a className="chip" href={SITE.linkedin} target="_blank" rel="noopener noreferrer">{Icon.linkedin({ width: 13, height: 13 })} LinkedIn</a>
          <button className="chip" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ gap: '0.4rem' }}>{t.footer.back} ↑</button>
        </div>
      </div>
    </footer>
  )
}

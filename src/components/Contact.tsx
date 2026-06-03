import { useState, type FormEvent } from 'react'
import { Reveal } from './ui/Reveal'
import { Magnetic } from './ui/Magnetic'
import { SectionHead } from './ui/SectionHead'
import { Icon } from './ui/Icons'
import { SITE } from '../config'
import type { translations } from '../i18n/translations'

type T = typeof translations.en

function Field({ label, ph, type = 'text', span, style, on, off }: {
  label: string; ph: string; type?: string; span?: boolean
  style: React.CSSProperties
  on: (e: React.FocusEvent<HTMLInputElement>) => void
  off: (e: React.FocusEvent<HTMLInputElement>) => void
}) {
  return (
    <div style={span ? { gridColumn: '1 / -1' } : undefined}>
      <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--fg-3)', marginBottom: '0.5rem' }} className="mono">{label}</label>
      <input type={type} placeholder={ph} required style={style} onFocus={on} onBlur={off} />
    </div>
  )
}

export default function Contact({ t }: { t: T }) {
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<'success' | 'error' | null>(null)
  const [copied, setCopied] = useState(false)

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setPending(true); setResult(null)
    setTimeout(() => { setPending(false); setResult('success'); (e.target as HTMLFormElement).reset() }, 1100)
  }
  const copyEmail = () => { navigator.clipboard?.writeText(SITE.email); setCopied(true); setTimeout(() => setCopied(false), 1600) }

  const proof = [t.contact.proofEnterprise, t.contact.proofFirefighter, t.contact.proofFootball]
  const links = [
    { label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, icon: Icon.mail, desc: t.contact.emailDesc },
    { label: 'GitLab', value: SITE.gitlabHandle, href: SITE.gitlab, icon: Icon.gitlab, desc: t.contact.gitlabDesc },
    { label: 'LinkedIn', value: SITE.linkedinHandle, href: SITE.linkedin, icon: Icon.linkedin, desc: t.contact.linkedinDesc },
  ]

  const inputStyle: React.CSSProperties = { width: '100%', borderRadius: 'var(--radius)', border: '1px solid var(--line-2)', background: 'var(--bg)', color: 'var(--fg)', padding: '0.85rem 1rem', fontFamily: 'var(--font-body)', fontSize: '0.95rem', transition: 'border-color .2s var(--ease)' }
  const focusOn = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => e.target.style.borderColor = 'var(--accent)'
  const focusOff = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => e.target.style.borderColor = 'var(--line-2)'

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 26rem), 1fr))', gap: 'clamp(2rem, 5vw, 4rem)', alignItems: 'start' }}>
          <div>
            <SectionHead index="08" label={t.contact.label} title={t.contact.title} description={t.contact.description} />
            <Reveal style={{ marginBottom: '1.6rem' }}>
              <p className="eyebrow" style={{ marginBottom: '0.9rem' }}>{t.contact.proofTitle}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {proof.map(x => (
                  <div key={x} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--fg-2)', fontSize: '0.92rem' }}>
                    <span style={{ color: 'var(--accent)' }}>{Icon.check({ width: 15, height: 15 })}</span>{x}
                  </div>
                ))}
              </div>
            </Reveal>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {links.map((l, i) => (
                <Reveal key={l.label} delay={i * 70}>
                  <a href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer" className="card"
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.2rem' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.transform = 'translateX(5px)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--line)'; e.currentTarget.style.transform = 'none' }}>
                    <span style={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 'var(--radius)', border: '1px solid var(--line-2)', color: 'var(--accent)', flex: '0 0 auto' }}>{l.icon()}</span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ display: 'block', color: 'var(--fg)', fontWeight: 600, fontSize: '0.92rem' }}>{l.value}</span>
                      <span style={{ display: 'block', color: 'var(--fg-3)', fontSize: '0.78rem' }}>{l.desc}</span>
                    </span>
                    {l.label === 'Email'
                      ? <button onClick={e => { e.preventDefault(); copyEmail() }} className="chip" style={{ gap: '0.35rem' }}>
                          {copied ? Icon.check({ width: 12, height: 12 }) : Icon.copy()} {copied ? t.contact.copied : t.contact.copy}
                        </button>
                      : <span style={{ color: 'var(--fg-3)' }}>{Icon.arrowUpRight({ width: 15, height: 15 })}</span>}
                  </a>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={100} className="card" style={{ padding: 'clamp(1.5rem, 3vw, 2.4rem)' }}>
            <h3 className="display" style={{ margin: '0 0 1.5rem', fontSize: '1.5rem', color: 'var(--fg)' }}>{t.contact.formTitle}</h3>
            <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Field label={t.contact.name} ph={t.contact.placeholderName} style={inputStyle} on={focusOn as Parameters<typeof Field>[0]['on']} off={focusOff as Parameters<typeof Field>[0]['off']} />
              <Field label={t.contact.email} ph={t.contact.placeholderEmail} type="email" style={inputStyle} on={focusOn as Parameters<typeof Field>[0]['on']} off={focusOff as Parameters<typeof Field>[0]['off']} />
              <Field label={t.contact.subject} ph={t.contact.placeholderSubject} span style={inputStyle} on={focusOn as Parameters<typeof Field>[0]['on']} off={focusOff as Parameters<typeof Field>[0]['off']} />
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', fontSize: '0.78rem', color: 'var(--fg-3)', marginBottom: '0.5rem' }} className="mono">{t.contact.message}</label>
                <textarea rows={5} placeholder={t.contact.placeholderMessage} required style={{ ...inputStyle, resize: 'vertical' }} onFocus={focusOn} onBlur={focusOff} />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <span aria-live="polite" style={{ fontSize: '0.86rem', color: result === 'success' ? 'var(--accent)' : 'var(--fg-3)' }}>
                  {result === 'success' ? t.contact.success : result === 'error' ? t.contact.error : ''}
                </span>
                <Magnetic strength={0.25}>
                  <button type="submit" disabled={pending} className="btn btn-accent" style={{ opacity: pending ? 0.6 : 1 }}>
                    {Icon.mail()} {pending ? t.contact.sending : t.contact.send}
                  </button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

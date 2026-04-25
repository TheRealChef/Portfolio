import { FormEvent, useState } from 'react'
import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<'success' | 'error' | null>(null)

  const LINKS = [
    {
      label: 'Email',
      value: SITE.email,
      href: `mailto:${SITE.email}`,
      icon: <EnvelopeIcon />,
      description: t.contact.emailDesc,
    },
    {
      label: 'GitLab',
      value: 'gitlab.com/' + SITE.gitlab.split('/').slice(-1)[0],
      href: SITE.gitlab,
      icon: <GitLabIcon />,
      description: t.contact.gitlabDesc,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/hrvoje-kuhar',
      href: SITE.linkedin,
      icon: <LinkedInIcon />,
      description: t.contact.linkedinDesc,
    },
  ]

  const PROOF_ITEMS = [
    { text: t.contact.proofEnterprise, icon: <BriefcaseIcon /> },
    { text: t.contact.proofFirefighter, icon: <ShieldIcon /> },
    { text: t.contact.proofFootball, icon: <TrophyIcon /> },
  ]

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPending(true)
    setResult(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('_captcha', 'false')
    formData.append('_subject', '[Portfolio] New message')

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
        },
        body: formData,
      })

      if (!res.ok) throw new Error('Failed to submit form')
      setResult('success')
      form.reset()
    } catch {
      setResult('error')
    } finally {
      setPending(false)
    }
  }

  return (
    <section id="contact" className="section-shell section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
        />

        <FadeIn>
          <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-4 sm:p-5">
            <p className="text-zinc-300 text-sm font-medium mb-3">{t.contact.proofTitle}</p>
            <div className="flex flex-wrap gap-2.5">
              {PROOF_ITEMS.map((item) => (
                <span
                  key={item.text}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-300 text-xs sm:text-sm"
                >
                  <span className="text-indigo-300">{item.icon}</span>
                  {item.text}
                </span>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-5 mb-10">
          {LINKS.map((link, i) => (
            <FadeIn key={link.label} delay={i * 0.1}>
              <a
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group block bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-indigo-500/40 hover:-translate-y-1 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 group-hover:bg-indigo-500/20 transition-colors">
                  {link.icon}
                </div>
                <p className="text-zinc-500 text-xs mb-1">{link.label}</p>
                <p className="text-zinc-100 font-medium text-sm mb-2 group-hover:text-indigo-300 transition-colors">{link.value}</p>
                <p className="text-zinc-600 text-xs">{link.description}</p>
              </a>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8">
            <h3 className="text-zinc-100 font-semibold mb-6">{t.contact.formTitle}</h3>

            <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4" noValidate>
              <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

              <div>
                <label htmlFor="contact-name" className="block text-zinc-400 text-sm mb-2">
                  {t.contact.name}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder={t.contact.placeholderName}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-zinc-100 placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-zinc-400 text-sm mb-2">
                  {t.contact.email}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder={t.contact.placeholderEmail}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-zinc-100 placeholder:text-zinc-500"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="contact-subject" className="block text-zinc-400 text-sm mb-2">
                  {t.contact.subject}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder={t.contact.placeholderSubject}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-zinc-100 placeholder:text-zinc-500"
                />
              </div>

              <div className="md:col-span-2">
                <label htmlFor="contact-message" className="block text-zinc-400 text-sm mb-2">
                  {t.contact.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder={t.contact.placeholderMessage}
                  className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-zinc-100 placeholder:text-zinc-500 resize-y"
                />
              </div>

              <div className="md:col-span-2 flex items-center justify-between gap-3 flex-wrap">
                <p className="text-xs text-zinc-500">{SITE.email}</p>

                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-colors"
                >
                  <EnvelopeIcon />
                  {pending ? t.contact.sending : t.hero.getInTouch}
                </button>
              </div>

              <div className="md:col-span-2" aria-live="polite">
                {result === 'success' && (
                  <p className="text-emerald-400 text-sm">{t.contact.success}</p>
                )}
                {result === 'error' && (
                  <p className="text-red-400 text-sm">{t.contact.error}</p>
                )}
              </div>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function EnvelopeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GitLabIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .11.18l2.44 7.49h8.26l2.44-7.51A.42.42 0 0 1 18.18 2a.43.43 0 0 1 .11.18l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.92z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function BriefcaseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <path d="M2 13h20" />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 3 4 7v6c0 5 3.5 7.7 8 9 4.5-1.3 8-4 8-9V7l-8-4Z" />
    </svg>
  )
}

function TrophyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M8 4h8v3a4 4 0 1 1-8 0V4Z" />
      <path d="M10 14h4" />
      <path d="M12 14v4" />
      <path d="M9 22h6" />
      <path d="M6 7H4a2 2 0 0 0 2 2" />
      <path d="M18 7h2a2 2 0 0 1-2 2" />
    </svg>
  )
}

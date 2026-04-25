import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()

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

  return (
    <section id="contact" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.contact.label}
          title={t.contact.title}
          description={t.contact.description}
        />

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
          <div className="text-center">
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-semibold transition-all duration-150 hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
            >
              <EnvelopeIcon />
              {t.contact.sendEmail}
            </a>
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

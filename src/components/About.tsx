import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { SITE } from '../config'
import { useLanguage } from '../context/LanguageContext'

const STATS_VALUES = ['4+', 'CLICS', '3', '2']

export default function About() {
  const { t } = useLanguage()

  const STATS = [
    { value: STATS_VALUES[0], label: t.about.stats.yearsExp },
    { value: STATS_VALUES[1], label: t.about.stats.mainPlatform },
    { value: STATS_VALUES[2], label: t.about.stats.coreStacks },
    { value: STATS_VALUES[3], label: t.about.stats.fiscalMarkets },
  ]

  return (
    <section id="about" className="section-shell section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.about.label}
          title={t.about.title}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-10">
          {/* Text */}
          <div className="space-y-5">
            <FadeIn direction="left">
              <p className="text-zinc-300 leading-relaxed text-lg" dangerouslySetInnerHTML={{ __html: t.about.bio1.replace('<strong>', '<span class="text-zinc-100 font-semibold">').replace(/<\/strong>/g, '</span>').replace(/<strong>/g, '<span class="text-zinc-100 font-semibold">') }} />
            </FadeIn>
            <FadeIn direction="left" delay={0.1}>
              <p className="text-zinc-400 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio2.replace(/<strong>/g, '<span class="text-zinc-300">').replace(/<\/strong>/g, '</span>') }} />
            </FadeIn>
            <FadeIn direction="left" delay={0.2}>
              <p className="text-zinc-400 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio3.replace(/<strong>/g, '<span class="text-zinc-300">').replace(/<\/strong>/g, '</span>') }} />
            </FadeIn>
            <FadeIn direction="left" delay={0.25}>
              <p className="text-zinc-400 leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio4.replace(/<strong>/g, '<span class="text-zinc-300">').replace(/<\/strong>/g, '</span>') }} />
            </FadeIn>
            <FadeIn direction="left" delay={0.3}>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-indigo-500/50 text-zinc-300 hover:text-white text-sm font-medium transition-all duration-150"
                >
                  <EnvelopeIcon />
                  {SITE.email}
                </a>
                <a
                  href={SITE.gitlab}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-700 hover:border-indigo-500/50 text-zinc-300 hover:text-white text-sm font-medium transition-all duration-150"
                >
                  <GitLabIcon />
                  GitLab
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map(({ value, label }, i) => (
              <FadeIn key={label} direction="right" delay={i * 0.08}>
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                  <div className="text-4xl font-bold text-gradient-accent mb-1">{value}</div>
                  <div className="text-zinc-500 text-sm">{label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Languages */}
        <FadeIn delay={0.1}>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <LanguageIcon />
              <p className="text-zinc-400 text-sm font-medium">{t.about.languagesLabel}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {t.about.languagesList.map(({ name, level, flag, description }) => (
                <div
                  key={name}
                  className="flex items-center gap-4 p-4 rounded-xl bg-zinc-800/50 border border-zinc-800 hover:border-zinc-700 transition-colors"
                >
                  <span className="text-3xl">{flag}</span>
                  <div>
                    <p className="text-zinc-100 font-semibold text-sm">{name}</p>
                    <p className="text-indigo-400 text-xs font-medium">{level}</p>
                    <p className="text-zinc-600 text-xs">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function EnvelopeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GitLabIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 0 1-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 0 1 4.82 2a.43.43 0 0 1 .11.18l2.44 7.49h8.26l2.44-7.51A.42.42 0 0 1 18.18 2a.43.43 0 0 1 .11.18l2.44 7.51 1.22 3.78a.84.84 0 0 1-.3.92z" />
    </svg>
  )
}

function LanguageIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-500">
      <path d="m5 8 6 6" /><path d="m4 14 6-6 2-3" /><path d="M2 5h12" /><path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" /><path d="M14 18h6" />
    </svg>
  )
}

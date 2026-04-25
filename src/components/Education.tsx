import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { useLanguage } from '../context/LanguageContext'

export default function Education() {
  const { t } = useLanguage()
  const EDUCATION = t.education.items

  return (
    <section id="education" className="section-shell section-rule bg-zinc-900/30">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.education.label}
          title={t.education.title}
          description={t.education.description}
        />

        <div className="grid md:grid-cols-2 gap-6">
          {EDUCATION.map((item, i) => (
            <FadeIn key={item.degree} delay={i * 0.1}>
              <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-7 h-full hover:border-zinc-700 transition-colors">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0">
                    {item.status === 'completed' ? <DiplomaIcon /> : <BookIcon />}
                  </div>
                  <StatusBadge status={item.status} completed={t.education.completed} leftForCareer={t.education.leftForCareer} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-zinc-100 mb-0.5">{item.degree}</h3>
                <p className="text-zinc-600 text-xs italic mb-1">{item.subtitle}</p>
                <p className="text-indigo-400 text-sm font-medium mb-1">{item.institution}</p>
                <div className="flex items-center gap-3 text-zinc-600 text-xs mb-5">
                  <span className="flex items-center gap-1">
                    <PinIcon />
                    {item.location}
                  </span>
                  <span>·</span>
                  <span>{item.period}</span>
                </div>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-5">{item.description}</p>

                {/* Highlights */}
                <div className="flex flex-wrap gap-1.5">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatusBadge({ status, completed, leftForCareer }: { status: 'completed' | 'incomplete'; completed: string; leftForCareer: string }) {
  if (status === 'completed') {
    return (
      <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        {completed}
      </span>
    )
  }
  return (
    <span className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-500 text-xs font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
      {leftForCareer}
    </span>
  )
}

function DiplomaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  )
}

function BookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

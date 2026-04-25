import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { useLanguage } from '../context/LanguageContext'

export default function Experience() {
  const { t } = useLanguage()
  const EXPERIENCE = t.experience.items

  return (
    <section id="experience" className="section-shell section-rule">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.experience.label}
          title={t.experience.title}
          description={t.experience.description}
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-zinc-800 md:-translate-x-px" />

          <div className="space-y-12">
            {EXPERIENCE.map((item, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`relative grid md:grid-cols-2 gap-6 md:gap-12 ${i % 2 === 0 ? '' : 'md:[&>div:first-child]:order-2'}`}>
                  {/* Date — left side on desktop */}
                  <div className={`flex md:justify-end items-start pt-1 ${i % 2 !== 0 ? 'md:order-2' : ''}`}>
                    <div className={`pl-6 md:pl-0 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
                      <span className="inline-block px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 text-sm font-medium">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-2 w-3 h-3 rounded-full bg-indigo-500 border-2 border-zinc-950 -translate-x-1 md:-translate-x-1.5 shadow-lg shadow-indigo-500/40" />

                  {/* Content — right side on desktop */}
                  <div className={`pl-6 md:pl-0 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 hover:border-zinc-700 transition-colors">
                      <h3 className="text-lg font-semibold text-zinc-100 mb-0.5">{item.title}</h3>
                      <p className="text-indigo-400 text-sm font-medium mb-4">{item.company}</p>
                      <ul className="space-y-2 mb-5">
                        {item.description.map((line, j) => (
                          <li key={j} className="flex gap-2 text-zinc-400 text-sm leading-relaxed">
                            <span className="text-zinc-600 mt-1.5 shrink-0">—</span>
                            {line}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 rounded-md bg-zinc-800 border border-zinc-700 text-zinc-400 text-xs"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { FadeIn } from './ui/FadeIn'
import { SectionHeader } from './ui/SectionHeader'
import { useLanguage } from '../context/LanguageContext'

export default function Now() {
  const { t } = useLanguage()

  return (
    <section id="now" className="section-shell section-rule bg-zinc-900/20">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label={t.now.label}
          title={t.now.title}
          description={t.now.description}
        />

        <div className="grid md:grid-cols-3 gap-5">
          {t.now.cards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-700 transition-colors">
                <h3 className="text-zinc-100 font-semibold mb-3">{card.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{card.text}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

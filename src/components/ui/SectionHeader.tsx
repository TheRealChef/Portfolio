import { FadeIn } from './FadeIn'

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
}

export function SectionHeader({ label, title, description }: SectionHeaderProps) {
  return (
    <div className="text-center mb-14 md:mb-16">
      <FadeIn>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs tracking-[0.14em] uppercase font-semibold mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
          {label}
        </div>
      </FadeIn>
      <FadeIn delay={0.05}>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-zinc-50 mb-4">{title}</h2>
      </FadeIn>
      {description && (
        <FadeIn delay={0.1}>
          <p className="text-zinc-400 text-base max-w-2xl mx-auto leading-relaxed">{description}</p>
        </FadeIn>
      )}
    </div>
  )
}

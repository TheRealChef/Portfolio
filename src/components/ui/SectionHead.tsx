import { Reveal } from './Reveal'

interface SectionHeadProps {
  index?: string
  label: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export function SectionHead({ index, label, title, description, align = 'left' }: SectionHeadProps) {
  const isCenter = align === 'center'
  return (
    <div style={{
      marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
      textAlign: align,
      maxWidth: isCenter ? '46rem' : 'none',
      marginLeft: isCenter ? 'auto' : 0,
      marginRight: isCenter ? 'auto' : 0,
    }}>
      <Reveal className="eyebrow" as="span" style={{ justifyContent: isCenter ? 'center' : 'flex-start' }}>
        {index && <span style={{ color: 'var(--accent)' }}>{index}</span>}
        {label}
      </Reveal>
      <Reveal as="h2" delay={60} className="display" style={{ fontSize: 'clamp(2rem, 4.4vw, 3.4rem)', margin: '1rem 0 0', color: 'var(--fg)' }}>
        {title}
      </Reveal>
      {description && (
        <Reveal as="p" delay={120} style={{
          margin: '1.1rem 0 0',
          color: 'var(--fg-2)',
          fontSize: 'clamp(1rem, 1.6vw, 1.18rem)',
          lineHeight: 1.6,
          maxWidth: '40rem',
          marginLeft: isCenter ? 'auto' : 0,
          marginRight: isCenter ? 'auto' : 0,
        }}>
          {description}
        </Reveal>
      )}
    </div>
  )
}

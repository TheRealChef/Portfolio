export function richText(html: string): string {
  return html
    .replace(/<strong>/g, '<strong style="color:var(--fg);font-weight:600">')
    .replace(/<\/strong>/g, '</strong>')
}

export function fmtDate(iso: string, lang: 'en' | 'hr'): string {
  try {
    return new Date(iso).toLocaleDateString(lang === 'hr' ? 'hr-HR' : 'en-GB', { month: 'short', year: 'numeric' })
  } catch {
    return ''
  }
}

export function hexIsLight(hex: string): boolean {
  const h = String(hex).replace('#', '')
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0')
  const r = parseInt(x.slice(0, 2), 16)
  const g = parseInt(x.slice(2, 4), 16)
  const b = parseInt(x.slice(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62
}

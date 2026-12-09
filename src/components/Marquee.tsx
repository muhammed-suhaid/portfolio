// Endless sideways-moving strip of skills and tools (from data/skills.ts). Pauses on hover.
import { skills } from '../data/skills'
import { ICONS, iconFor } from './icons'

function Row({ items, reverse }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className={`marquee-track flex w-max gap-4 ${reverse ? 'marquee-reverse' : ''}`}>
        {[...items, ...items].map((s, i) => {
          const k = iconFor(s)
          return (
            <span key={i} aria-hidden={i >= items.length}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line px-5 py-2.5 text-ink/85 hover:border-accent hover:text-accent transition-colors">
              {k
                ? <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#B9FF8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{ICONS[k]}</svg>
                : <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
              {s}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function Marquee() {
  const all = skills.flatMap((g) => g.items)
  const half = Math.ceil(all.length / 2)
  return (
    <section aria-label="Skills and tools" className="py-6 space-y-4">
      <Row items={all.slice(0, half)} />
      <Row items={all.slice(half)} reverse />
    </section>
  )
}

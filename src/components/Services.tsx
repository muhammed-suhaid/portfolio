// "What I can do": numbered list. Content from data/profile.ts (services).
import { profile } from '../data/profile'
import Reveal from './Reveal'

export default function Services() {
  return (
    <section aria-label="What I can do" className="px-6 md:px-10 py-16 max-w-7xl mx-auto">
      <Reveal><h3 className="label text-accent mb-6">What I can do</h3></Reveal>
      <ul>
        {profile.services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <li className="group flex items-baseline gap-6 border-t border-line py-6 hover:border-accent transition-colors">
              <span className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
              <span className="display text-2xl md:text-3xl group-hover:text-accent transition-colors">{s.title}</span>
              <span className="hidden md:block ml-auto label text-muted">{s.detail}</span>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

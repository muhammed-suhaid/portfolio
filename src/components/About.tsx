// About / story + "What I can do". Content from data/profile.ts (story, services).
import { profile } from '../data/profile'
import Reveal, { SectionTitle } from './Reveal'

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-28 max-w-7xl mx-auto">
      <SectionTitle index="01 — About">My story</SectionTitle>
      <div className="space-y-6 max-w-3xl">
        {profile.story.map((line, i) => (
          <Reveal key={i} delay={i * 0.12}><p className="text-xl md:text-2xl text-ink/85 leading-relaxed">{line}</p></Reveal>
        ))}
      </div>
      <div className="mt-24">
        <Reveal><h3 className="label text-accent mb-6">What I can do</h3></Reveal>
        <ul>
          {profile.services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="group flex items-baseline gap-6 border-t border-line py-6 hover:border-accent transition-colors">
                <span className="label text-accent">{String(i + 1).padStart(2, '0')}</span>
                <span className="display text-3xl md:text-5xl group-hover:text-accent transition-colors">{s.title}</span>
                <span className="hidden md:block ml-auto label text-muted">{s.detail}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

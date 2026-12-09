// "Beyond code" hobby cards. Content from data/profile.ts (hobbies).
import { profile } from '../data/profile'
import Reveal, { SectionTitle } from './Reveal'

export default function Hobbies() {
  return (
    <section id="beyond" className="px-6 md:px-10 py-28 max-w-7xl mx-auto">
      <SectionTitle index="05 — Beyond code">Beyond code</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {profile.hobbies.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.06}>
            <div className="rounded-2xl border border-line p-5 h-full hover:border-accent transition-colors">
              <h3 className="display text-2xl">{h.title}</h3>
              <p className="text-sm text-ink/60 mt-2">{h.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

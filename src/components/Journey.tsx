// Timeline + certifications. Content from data/journey.ts.
import { journey, certifications } from '../data/journey'
import Reveal, { SectionTitle } from './Reveal'

export default function Journey() {
  return (
    <section id="journey" className="px-6 md:px-10 py-28 max-w-7xl mx-auto">
      <SectionTitle index="03 — Journey">The journey</SectionTitle>
      <div className="grid md:grid-cols-[2fr_1fr] gap-16">
        <ol className="border-l border-line ml-2">
          {journey.map((j, i) => (
            <Reveal key={j.title} delay={i * 0.08}>
              <li className="relative pl-8 pb-12">
                <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-accent glow" />
                <p className="label text-accent">{j.when}</p>
                <h3 className="display text-3xl md:text-4xl mt-2">{j.title}</h3>
                <p className="text-ink/70 mt-2 max-w-xl">{j.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal>
          <h3 className="label text-accent mb-4">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.title} className="border-b border-line pb-4">
                <p className="text-ink">{c.title}</p>
                <p className="text-sm text-ink/60 mt-1">{c.issuer}</p>
                <a href={c.link} target="_blank" rel="noreferrer" className="label text-accent hover:underline mt-2 inline-block">View certificate ↗</a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

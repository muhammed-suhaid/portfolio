// About: my story with an Education column beside it. Content from data/profile.ts (story, education).
import { profile } from '../data/profile'
import Reveal, { SectionTitle } from './Reveal'

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-28 max-w-7xl mx-auto">
      <SectionTitle index="01 — About">My story</SectionTitle>
      <div className="grid lg:grid-cols-[2fr_1fr] gap-12 lg:gap-16">
        <div className="space-y-6">
          <Reveal><p className="display text-3xl md:text-4xl">I’m <span className="accent-serif">{profile.name},</span> a {profile.role.toLowerCase()} from Kozhikode, Kerala.</p></Reveal>
          {profile.story.map((line, i) => (
            <Reveal key={i} delay={i * 0.12}><p className="text-lg md:text-xl text-ink/80 leading-relaxed">{line}</p></Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <h3 className="label text-accent mb-4">Education</h3>
          <ul className="space-y-4">
            {profile.education.map((e) => (
              <li key={e.degree} className="rounded-2xl border border-line p-5 hover:border-accent transition-colors">
                {e.when && <p className="label text-accent">{e.when}</p>}
                <p className="display text-xl mt-2">{e.degree}</p>
                {e.place && <p className="text-ink/65 mt-1">{e.place}</p>}
                {e.score && <p className="label text-muted mt-2">Score · {e.score}</p>}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

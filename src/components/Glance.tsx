// At a glance: the key facts and numbers a recruiter should see first.
// Facts come from data/profile.ts; numbers are counted from projects.ts and journey.ts.
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { certifications } from '../data/journey'
import Reveal from './Reveal'

export default function Glance() {
  const stats = [
    [projects.filter((p) => p.deployed).length, 'apps shipped to the Google Play Store'],
    [projects.filter((p) => p.type === 'company').length, 'company projects'],
    [profile.personalProjects, 'projects built'],
    [certifications.length, 'certifications'],
  ] as const
  return (
    <section aria-label="At a glance" className="px-6 md:px-10 pb-16 max-w-7xl mx-auto">
      <Reveal>
        <dl className="grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-4 border-y border-line py-6">
          {profile.facts.map(([k, v]) => (
            <div key={k}><dt className="label text-muted">{k}</dt><dd className="mt-1 text-ink">{v}</dd></div>
          ))}
        </dl>
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
        {stats.map(([n, label], i) => (
          <Reveal key={label} delay={i * 0.06}>
            <div className="rounded-2xl border border-line p-5 h-full hover:border-accent transition-colors">
              <p className="display text-5xl text-accent">{n}</p>
              <p className="text-sm text-ink/70 mt-2">{label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

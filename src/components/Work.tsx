// Selected work: filter pills + a 3-column grid of cards with hover quick look (see ProjectCard). Content from data/projects.ts.
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import { SectionTitle } from './Reveal'
import ProjectCard from './ProjectCard'

const filters = ['All', 'Company', 'Personal', 'Mobile', 'Web'] as const

export default function Work() {
  const [f, setF] = useState<(typeof filters)[number]>('All')
  const list = projects.filter((p) =>
    f === 'All' ? true :
    f === 'Company' ? p.type === 'company' :
    f === 'Personal' ? p.type === 'personal' :
    f === 'Mobile' ? p.platform !== 'web' : p.platform !== 'mobile')

  return (
    <section id="work" className="px-6 md:px-10 py-28 max-w-7xl mx-auto">
      <SectionTitle index="03 — Work">Selected work</SectionTitle>
      <p className="text-ink/60 -mt-8 mb-8">Hover a project for a quick look, or open it for the full story.</p>
      <div className="flex flex-wrap gap-3 mb-10" role="group" aria-label="Filter projects">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x}
            className={`label rounded-full px-4 py-2 border transition-colors ${f === x ? 'bg-accent text-bg border-accent' : 'border-line text-ink/70 hover:border-accent'}`}>{x}</button>
        ))}
      </div>
      <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout className="h-full" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <ProjectCard p={p} index={projects.indexOf(p)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

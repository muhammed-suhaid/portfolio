// Selected work: filter pills + feature cards. Content from data/projects.ts.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import { SectionTitle } from './Reveal'
import { typeLabel } from './labels'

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
      <SectionTitle index="02 — Work">Selected work</SectionTitle>
      <div className="flex flex-wrap gap-3 mb-10" role="group" aria-label="Filter projects">
        {filters.map((x) => (
          <button key={x} onClick={() => setF(x)} aria-pressed={f === x}
            className={`label rounded-full px-4 py-2 border transition-colors ${f === x ? 'bg-accent text-bg border-accent' : 'border-line text-ink/70 hover:border-accent'}`}>{x}</button>
        ))}
      </div>
      <motion.div layout className="grid md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }}>
              <Link to={`/work/${p.slug}`} className="group block rounded-3xl border border-line bg-[#0e0e0d] p-8 min-h-72 hover:border-accent hover:glow transition-all">
                <div className="flex justify-between label text-muted"><span>{typeLabel(p.type)}</span><span>{p.platform}</span></div>
                <h3 className="display text-5xl mt-10 group-hover:text-accent transition-colors">{p.title}</h3>
                <p className="text-ink/70 mt-4 max-w-md">{p.summary}</p>
                <div className="flex gap-2 flex-wrap mt-6">{p.stack.map((s) => <span key={s} className="label text-accent/80">{s}</span>)}</div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}

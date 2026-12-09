// One project card in the Work grid. Hovering opens a quick-look panel over the card with the
// key points; it closes when the mouse leaves. "View full details" opens the project page.
// On touch screens the first tap opens the quick look, and the button inside navigates.
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import type { Project } from '../data/projects'
import { typeLabel } from './labels'

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches

export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  const thumb = p.images[0] ? `projects/${p.slug}/${p.images[0]}` : null
  const url = `/work/${p.slug}`

  return (
    <div className="relative h-full" onMouseEnter={() => canHover() && setOpen(true)} onMouseLeave={() => setOpen(false)}>
      {/* the card */}
      <button type="button" onClick={() => (canHover() ? nav(url) : setOpen(true))}
        className="group text-left w-full h-full flex flex-col rounded-3xl border border-line bg-[#0e0e0d] overflow-hidden hover:border-accent/60 transition-colors">
        <div className="relative aspect-[4/3] overflow-hidden bg-line">
          {thumb
            ? <img src={thumb} alt="" loading="lazy" className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
            : <div className="w-full h-full grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgb(185_255_138/0.18),transparent_60%)]">
                <span className="display text-7xl text-accent/40">{p.title[0]}</span>
              </div>}
          <span className="absolute top-3 left-3 label rounded-full bg-bg/80 backdrop-blur px-3 py-1">{String(index + 1).padStart(2, '0')}</span>
          {p.deployed && <span className="absolute top-3 right-3 label rounded-full bg-accent text-bg px-3 py-1">Live</span>}
        </div>
        <div className="p-5 flex flex-col flex-1">
          <div className="flex justify-between label text-muted"><span>{typeLabel(p.type)}</span><span>{p.platform}</span></div>
          <h3 className="display text-2xl mt-3 group-hover:text-accent transition-colors">{p.title}</h3>
          <p className="text-ink/70 mt-2 text-sm line-clamp-2">{p.summary}</p>
          <div className="flex gap-2 flex-wrap mt-auto pt-4">{p.stack.slice(0, 4).map((s) => <span key={s} className="label text-accent/80">{s}</span>)}</div>
        </div>
      </button>

      {/* quick look */}
      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-label={`${p.title} quick look`}
            initial={{ opacity: 0, y: 8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-0 z-30 min-h-full rounded-3xl border border-accent bg-[#0c0c0b]/97 backdrop-blur p-5 glow">
            <div className="flex justify-between items-start gap-3">
              <div>
                <p className="label text-accent">{typeLabel(p.type)}{p.deployed ? ' · Live' : ''}</p>
                <h3 className="display text-2xl mt-1">{p.title}</h3>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close quick look" className="label text-muted hover:text-accent p-1">✕</button>
            </div>
            <p className="text-ink/80 text-sm mt-3">{p.summary}</p>
            {p.deployed && <p className="text-sm mt-3 text-accent/90">↗ {p.deployed}</p>}
            <ul className="mt-4 space-y-1.5 text-sm text-ink/80">
              {p.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><span className="text-accent">▸</span><span className="line-clamp-2">{f}</span></li>)}
            </ul>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {p.stack.map((s) => <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs">{s}</span>)}
            </div>
            <div className="flex flex-wrap gap-3 mt-5">
              <Link to={url} className="rounded-full bg-accent text-bg px-4 py-2 label font-medium hover:scale-105 transition-transform">View full details →</Link>
              {p.links.playStore && <a href={p.links.playStore} target="_blank" rel="noreferrer" className="rounded-full border border-ink/30 px-4 py-2 label hover:border-accent hover:text-accent">Play Store ↗</a>}
              {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer" className="rounded-full border border-ink/30 px-4 py-2 label hover:border-accent hover:text-accent">GitHub</a>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

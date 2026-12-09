// Project page (#/work/<slug>). All content comes from data/projects.ts.
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import { typeLabel } from '../components/labels'
import VideoEmbed from '../components/VideoEmbed'
import Gallery from '../components/Gallery'
import BeforeAfter from '../components/BeforeAfter'
import Reveal from '../components/Reveal'

export default function ProjectDetail() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  if (i < 0) return <Navigate to="/" replace />
  const p = projects[i]
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]

  return (
    <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="px-6 md:px-10 pt-28 pb-20 max-w-5xl mx-auto">
      <Link to="/" className="label text-muted hover:text-accent">← Back</Link>
      <span className="block label text-accent mt-10">{typeLabel(p.type)}</span>
      <h1 className="display text-6xl md:text-9xl mt-3">{p.title}</h1>
      <p className="text-xl text-ink/80 mt-6 max-w-2xl">{p.summary}</p>

      {p.images.length > 0 && <div className="mt-12"><Gallery slug={p.slug} images={p.images} /></div>}
      {p.videoUrl && <div className="mt-16"><h2 className="label text-accent mb-3">Demo video</h2><VideoEmbed url={p.videoUrl} /></div>}

      <Reveal className="mt-16"><h2 className="label text-accent mb-3">Overview</h2><p className="text-lg text-ink/85 max-w-3xl">{p.description}</p></Reveal>
      <Reveal className="mt-12">
        <h2 className="label text-accent mb-3">Key features</h2>
        <ul className="list-disc pl-5 space-y-1 text-ink/85">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
      </Reveal>
      {(p.problem || p.solution || p.impact) && (
        <Reveal className="mt-12 grid md:grid-cols-3 gap-4">
          {([['Problem', p.problem], ['Solution', p.solution], ['Impact', p.impact]] as const).filter(([, x]) => x).map(([t, x]) => (
            <div key={t} className="rounded-2xl border border-line p-5"><h3 className="label text-accent mb-2">{t}</h3><p className="text-ink/80">{x}</p></div>
          ))}
        </Reveal>
      )}
      <Reveal className="mt-12"><h2 className="label text-accent mb-3">Tech stack</h2><div className="flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="rounded-full border border-line px-3 py-1 text-sm">{s}</span>)}</div></Reveal>
      {p.architecture && <Reveal className="mt-12"><h2 className="label text-accent mb-3">Architecture</h2><p className="text-ink/85 max-w-3xl">{p.architecture}</p></Reveal>}
      {p.challenges && <Reveal className="mt-12"><h2 className="label text-accent mb-3">Challenges & learnings</h2><p className="text-ink/85 max-w-3xl">{p.challenges}</p></Reveal>}
      {p.before && p.after && <Reveal className="mt-12"><h2 className="label text-accent mb-3">Before / after</h2><BeforeAfter slug={p.slug} before={p.before} after={p.after} /></Reveal>}

      {p.credits && p.credits.length > 0 && (
        <Reveal className="mt-12 rounded-2xl border border-accent/30 p-5">
          <h2 className="label text-accent mb-2">Credits</h2>
          <ul className="space-y-2 text-ink/85">
            {p.credits.map((c) => (
              <li key={c.url}>{c.text} <a className="text-accent underline underline-offset-4" href={c.url} target="_blank" rel="noreferrer">{c.label}</a></li>
            ))}
          </ul>
        </Reveal>
      )}

      <div className="mt-12 flex flex-wrap gap-4 items-center">
        {p.links.github && <a className="rounded-full border border-ink/30 px-5 py-2 label hover:border-accent hover:text-accent" href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>}
        {p.links.playStore && <a className="rounded-full border border-ink/30 px-5 py-2 label hover:border-accent hover:text-accent" href={p.links.playStore} target="_blank" rel="noreferrer">Play Store</a>}
        {p.links.live && <a className="rounded-full border border-ink/30 px-5 py-2 label hover:border-accent hover:text-accent" href={p.links.live} target="_blank" rel="noreferrer">Live</a>}
        {p.type === 'company' && <span className="label text-muted">Company project — source is private</span>}
      </div>

      <nav className="mt-20 flex justify-between border-t border-line pt-8" aria-label="Project navigation">
        <Link to={`/work/${prev.slug}`} className="hover:text-accent"><span className="label text-muted block">← Previous</span><span className="display text-3xl">{prev.title}</span></Link>
        <Link to={`/work/${next.slug}`} className="text-right hover:text-accent"><span className="label text-muted block">Next →</span><span className="display text-3xl">{next.title}</span></Link>
      </nav>
    </motion.article>
  )
}

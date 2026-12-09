// Hero: "Hi, I'm Suhaid." intro, headline with an italic accent, short intro, highlight tags,
// buttons and photo. Content from data/profile.ts (hero, photo).
import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data/profile'
import Magnetic from './Magnetic'
import ResumeButton from './ResumeButton'

const rise = (i: number) => ({ initial: { y: '110%' }, animate: { y: 0 }, transition: { duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const } })

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true)
  const h = profile.hero
  const lines = [
    <>Hi, I'm <span className="accent-serif">{h.name}.</span></>,
    <>{h.headline}</>,
    <span className="accent-serif">{h.accent}</span>,
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-10 pt-28 pb-16">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} aria-hidden className="absolute rounded-full border border-accent/30"
          style={{ width: 24 + i * 18, height: 24 + i * 18, left: `${60 + i * 12}%`, top: `${20 + i * 22}%` }}
          animate={{ y: [0, -18, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <div className="relative grid md:grid-cols-[1.6fr_1fr] gap-12 items-center w-full max-w-7xl mx-auto">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 label text-accent mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />{profile.role} · Kozhikode, Kerala
          </motion.p>
          <h1 className="display text-5xl md:text-6xl xl:text-7xl text-ink">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-1"><motion.span className="block" {...rise(i)}>{l}</motion.span></span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-6 max-w-xl text-ink/65 leading-relaxed">{h.intro}</motion.p>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }} className="flex flex-wrap gap-2 mt-6" aria-label="Highlights">
            {h.tags.map((t, i) => (
              <li key={t} className={`rounded-full px-3 py-1 text-sm border ${i === 0 ? 'border-accent bg-accent/10 text-accent' : 'border-line text-ink/80'}`}>{t}</li>
            ))}
          </motion.ul>
          <div className="flex gap-4 mt-8 flex-wrap">
            <Magnetic primary onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>View work</Magnetic>
            <ResumeButton />
          </div>
        </div>
        <div className="mx-auto w-64 md:w-full max-w-sm aspect-[4/5] rounded-[2rem] overflow-hidden border border-accent/30 glow bg-line grid place-items-center">
          {photoOk
            ? <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="w-full h-full object-cover" onError={() => setPhotoOk(false)} />
            : <span className="display text-8xl text-accent/40">S</span>}
        </div>
      </div>
    </section>
  )
}

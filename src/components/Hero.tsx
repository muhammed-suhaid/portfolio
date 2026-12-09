// Hero: glowing headline, cursor-following spotlight, photo frame. Content from data/profile.ts.
import { motion } from 'framer-motion'
import { useState } from 'react'
import { profile } from '../data/profile'
import Magnetic from './Magnetic'
import ResumeButton from './ResumeButton'

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true)
  const words = profile.heroLines

  return (
    <section id="home" className="relative min-h-screen flex items-center px-6 md:px-10 pt-24">
      {[0, 1, 2].map((i) => (
        <motion.span key={i} aria-hidden className="absolute rounded-full border border-accent/30"
          style={{ width: 24 + i * 18, height: 24 + i * 18, left: `${60 + i * 12}%`, top: `${20 + i * 22}%` }}
          animate={{ y: [0, -18, 0] }} transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
      <div className="relative grid md:grid-cols-[1.6fr_1fr] gap-12 items-center w-full max-w-7xl mx-auto">
        <div>
          <h1 className="display text-[11vw] md:text-[7vw] text-ink drop-shadow-[0_0_24px_rgba(185,255,138,0.3)]">
            {words.map((w, i) => (
              <span key={w} className="block overflow-hidden">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}>
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <p className="label text-accent mt-6">{profile.role} · {profile.tagline}</p>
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

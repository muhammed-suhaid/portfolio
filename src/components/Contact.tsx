// Closing "Let's talk" section. Links from data/profile.ts.
import { useState } from 'react'
import { profile } from '../data/profile'
import Reveal from './Reveal'
import Magnetic from './Magnetic'
import ResumeButton from './ResumeButton'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(profile.email) } catch { /* ignore */ } setCopied(true); setTimeout(() => setCopied(false), 1800) }
  return (
    <section id="contact" className="px-6 md:px-10 py-32 max-w-7xl mx-auto">
      <Reveal>
        <p className="label text-accent mb-3">06 — Contact</p>
        <h2 className="display text-5xl md:text-7xl">Let’s <span className="accent-serif">talk.</span></h2>
        <p className="mt-6 text-xl text-ink/80">{profile.email}</p>
        <p className="mt-2 text-lg text-ink/70">{profile.phone} <span className="label text-accent ml-2">WhatsApp</span></p>
        <div className="flex flex-wrap gap-4 mt-8">
          <Magnetic primary onClick={copy}>{copied ? 'Copied ✓' : 'Copy email'}</Magnetic>
          <Magnetic href={profile.whatsapp} external>WhatsApp</Magnetic>
          <Magnetic href={`tel:${profile.phone.replace(/\s/g, '')}`}>Call</Magnetic>
          <Magnetic href={profile.linkedin} external>LinkedIn</Magnetic>
          <Magnetic href={profile.github} external>GitHub</Magnetic>
          <ResumeButton />
        </div>
      </Reveal>
    </section>
  )
}

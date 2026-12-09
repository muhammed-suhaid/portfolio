// Bottom-right "Say hello" pill: copies your email (from data/profile.ts).
import { useState } from 'react'
import { profile } from '../data/profile'

export default function HelloPill() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email) } catch { window.location.href = `mailto:${profile.email}` }
    setCopied(true); setTimeout(() => setCopied(false), 1800)
  }
  return (
    <button onClick={copy} className="fixed bottom-5 right-5 z-40 rounded-full bg-accent text-bg px-5 py-3 label font-medium glow hover:scale-105 transition-transform" aria-live="polite">
      {copied ? 'Email copied ✓' : 'Say hello'}
    </button>
  )
}

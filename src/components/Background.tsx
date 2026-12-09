// One continuous page-wide background: cursor glow, outlined circles, dotted rings,
// curved lines and stroke-only tool logos. All green, no fills. Purely decorative.
import { useEffect } from 'react'
import { ICONS } from './icons'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'


// [left %, top %, size px, kind, icon/ring style]
const ITEMS: [number, number, number, 'icon' | 'circle' | 'dots', string?][] = [
  [8, 7, 56, 'icon', 'flutter'], [88, 14, 64, 'icon', 'react'], [12, 26, 48, 'icon', 'code'],
  [90, 34, 52, 'icon', 'firebase'], [6, 47, 60, 'icon', 'tailwind'], [92, 58, 48, 'icon', 'git'],
  [10, 70, 54, 'icon', 'android'], [86, 80, 56, 'icon', 'flutter'], [14, 90, 48, 'icon', 'git'], [50, 96, 52, 'icon', 'appstore'], [48, 40, 44, 'icon', 'android'], [30, 60, 44, 'icon', 'react'],
  [75, 5, 120, 'circle'], [4, 18, 80, 'circle'], [80, 45, 160, 'circle'], [5, 62, 110, 'circle'], [70, 92, 140, 'circle'],
  [60, 12, 220, 'dots'], [-3, 38, 260, 'dots'], [85, 66, 240, 'dots'], [30, 84, 200, 'dots'], [96, 24, 120, 'dots'],
]

export default function Background() {
  const x = useMotionValue(-999)
  const y = useMotionValue(-999)
  const bg = useMotionTemplate`radial-gradient(480px circle at ${x}px ${y}px, rgb(185 255 138 / 0.14), transparent 70%)`
  useEffect(() => {
    const m = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', m); return () => window.removeEventListener('mousemove', m)
  }, [x, y])

  return (
    <>
      {/* cursor glow: fixed to the viewport so it never cuts at a section edge */}
      <motion.div className="fixed inset-0 z-0 pointer-events-none" style={{ background: bg }} aria-hidden />
      {/* decorations: span the whole page height */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#B9FF8A" strokeOpacity="0.22">
          <path d="M-5 8 C 30 0, 50 25, 105 12" vectorEffect="non-scaling-stroke" />
          <path d="M-5 30 C 40 45, 60 15, 105 38" vectorEffect="non-scaling-stroke" />
          <path d="M-5 55 C 25 70, 70 40, 105 62" vectorEffect="non-scaling-stroke" />
          <path d="M-5 78 C 35 65, 65 95, 105 82" vectorEffect="non-scaling-stroke" />
          <path d="M-5 96 C 30 105, 70 85, 105 98" vectorEffect="non-scaling-stroke" />
        </svg>
        {ITEMS.map(([l, t, s, kind, icon], i) => (
          <motion.div key={i} className="absolute" style={{ left: `${l}%`, top: `${t}%`, width: s, height: s }}
            animate={{ y: [0, i % 2 ? -14 : 14, 0], rotate: kind === 'dots' ? [0, 360] : 0 }}
            transition={{ duration: kind === 'dots' ? 60 + i * 4 : 6 + (i % 4), repeat: Infinity, ease: kind === 'dots' ? 'linear' : 'easeInOut' }}>
            {kind === 'icon' && <svg viewBox="0 0 24 24" fill="none" stroke="#B9FF8A" strokeOpacity="0.4" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round">{ICONS[icon!]}</svg>}
            {kind === 'circle' && <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="#B9FF8A" strokeOpacity="0.28" strokeWidth="1" /></svg>}
            {kind === 'dots' && <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="none" stroke="#B9FF8A" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="0.1 5" strokeLinecap="round" /></svg>}
          </motion.div>
        ))}
      </div>
    </>
  )
}

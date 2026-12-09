// Minimal screenshot strip: swipe/scroll sideways, small dots show position, click to enlarge.
// The lightbox renders in a portal so it covers the nav.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function Gallery({ slug, images }: { slug: string; images: string[] }) {
  const strip = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const n = images.length
  const src = (f: string) => `projects/${slug}/${f}`

  // dots follow scroll progress: first dot = start of strip, last dot = end
  const onScroll = () => {
    const el = strip.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setActive(max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (n - 1)))
  }
  // eased scroll to a pixel position, done by hand so it behaves the same in every browser
  const animateTo = (to: number) => {
    const el = strip.current
    if (!el) return
    const from = el.scrollLeft
    const t0 = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 400)
      el.scrollLeft = from + (to - from) * (1 - Math.pow(1 - t, 3))
      onScroll()
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }
  const maxScroll = () => (strip.current ? strip.current.scrollWidth - strip.current.clientWidth : 0)
  const scrollTo = (k: number) => animateTo((k / Math.max(1, n - 1)) * maxScroll()) // dot click
  // arrows move one card; wrap around at either end
  const nudge = (dir: 1 | -1) => {
    const el = strip.current
    if (!el) return
    const card = (el.children[0] as HTMLElement).offsetWidth + 20
    const max = maxScroll()
    if (dir === 1) animateTo(el.scrollLeft >= max - 4 ? 0 : Math.min(max, el.scrollLeft + card))
    else animateTo(el.scrollLeft <= 4 ? max : Math.max(0, el.scrollLeft - card))
  }
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n))

  useEffect(() => {
    if (open === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = '' }
  })

  return (
    <div>
      <div ref={strip} onScroll={onScroll} tabIndex={0} aria-label="Screenshots"
        className="relative flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {images.map((f, k) => (
          <button key={f} onClick={() => setOpen(k)} aria-label={`Open screenshot ${k + 1}`}
            className="shrink-0 w-[220px] md:w-[260px] aspect-[9/16] rounded-2xl overflow-hidden bg-line">
            <img src={src(f)} alt={`${slug} screen ${k + 1}`} loading="lazy" draggable={false} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
      {n > 1 && (
        <div className="flex items-center justify-center gap-4 mt-3">
          <button onClick={() => nudge(-1)} aria-label="Previous screenshot"
            className="w-9 h-9 rounded-full border border-ink/25 text-ink hover:border-accent hover:text-accent transition-colors">←</button>
          <div className="flex gap-2">
            {images.map((_, k) => (
              <button key={k} onClick={() => scrollTo(k)} aria-label={`Go to screenshot ${k + 1}`} aria-current={k === active}
                className={`w-2 h-2 rounded-full transition-colors ${k === active ? 'bg-accent' : 'bg-ink/25 hover:bg-ink/50'}`} />
            ))}
          </div>
          <button onClick={() => nudge(1)} aria-label="Next screenshot"
            className="w-9 h-9 rounded-full border border-ink/25 text-ink hover:border-accent hover:text-accent transition-colors">→</button>
        </div>
      )}

      {open !== null && createPortal(
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[200] bg-black grid place-items-center p-4" onClick={() => setOpen(null)}>
          <button className="absolute top-5 right-6 label text-ink hover:text-accent" onClick={() => setOpen(null)}>Close ✕</button>
          <img src={src(images[open])} alt={`${slug} screen ${open + 1}`} className="max-h-[88vh] max-w-full rounded-2xl" onClick={(e) => e.stopPropagation()} />
          {n > 1 && <>
            <button className="absolute left-4 top-1/2 label p-3 text-ink hover:text-accent" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Previous">←</button>
            <button className="absolute right-4 top-1/2 label p-3 text-ink hover:text-accent" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Next">→</button>
          </>}
        </div>, document.body)}
    </div>
  )
}

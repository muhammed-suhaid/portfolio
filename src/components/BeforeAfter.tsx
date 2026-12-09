// Before/after slider. Only rendered when a project sets `before` and `after`.
import { useState } from 'react'

export default function BeforeAfter({ slug, before, after }: { slug: string; before: string; after: string }) {
  const [v, setV] = useState(50)
  return (
    <div className="relative max-w-sm mx-auto rounded-2xl overflow-hidden border border-line select-none">
      <img src={`projects/${slug}/${after}`} alt="After" className="w-full block" />
      <img src={`projects/${slug}/${before}`} alt="Before" className="absolute inset-0 w-full h-full object-cover" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }} />
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Before and after" className="absolute bottom-3 inset-x-4 accent-[#B9FF8A]" />
    </div>
  )
}

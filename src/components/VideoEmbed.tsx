// Click-to-load YouTube embed (keeps the page fast). Empty videoUrl shows a placeholder.
import { useState } from 'react'

const idOf = (u: string) => u.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]

export default function VideoEmbed({ url }: { url: string }) {
  const [play, setPlay] = useState(false)
  const id = idOf(url)
  if (!id) return <div className="aspect-video rounded-2xl border border-dashed border-line grid place-items-center label text-muted">Demo video coming soon</div>
  return (
    <div className="aspect-video rounded-2xl overflow-hidden border border-line bg-black">
      {play
        ? <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title="Project demo" allow="autoplay; encrypted-media" allowFullScreen />
        : <button onClick={() => setPlay(true)} className="relative w-full h-full group" aria-label="Play demo video">
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity" />
            <span className="absolute inset-0 grid place-items-center"><span className="rounded-full bg-accent text-bg w-16 h-16 grid place-items-center glow">▶</span></span>
          </button>}
    </div>
  )
}

// Top-right navigation. Links scroll to Home sections; on mobile becomes a full-screen menu.
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const links = [
  ['Home', 'home'], ['About', 'about'], ['Journey', 'journey'],
  ['Work', 'work'], ['Stack', 'stack'], ['Contact', 'contact'],
] as const

export default function Nav() {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()
  const { pathname } = useLocation()

  const go = (id: string) => {
    setOpen(false)
    const scroll = () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    if (pathname !== '/') { nav('/'); setTimeout(scroll, 150) } else scroll()
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 mix-blend-normal">
      <Link to="/" className="display text-xl text-accent" aria-label="Home">S</Link>
      <nav className="hidden md:flex gap-7" aria-label="Primary">
        {links.map(([l, id]) => (
          <button key={id} onClick={() => go(id)} className="label text-ink/70 hover:text-accent transition-colors">{l}</button>
        ))}
      </nav>
      <button className="md:hidden label text-ink" onClick={() => setOpen(true)} aria-label="Open menu">Menu</button>
      {open && (
        <div className="fixed inset-0 bg-bg z-50 flex flex-col items-center justify-center gap-6">
          <button className="absolute top-5 right-6 label" onClick={() => setOpen(false)}>Close</button>
          {links.map(([l, id]) => (
            <button key={id} onClick={() => go(id)} className="display text-4xl hover:text-accent">{l}</button>
          ))}
        </div>
      )}
    </header>
  )
}

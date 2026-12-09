// Footer: name and year from data/profile.ts.
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-6 md:px-10 py-8 flex justify-between label text-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>Built with React</span>
    </footer>
  )
}

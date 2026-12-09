// Button/link that gently follows the cursor.
import { useRef, type ReactNode } from 'react'

export default function Magnetic({ children, href, onClick, primary, download, external }: { children: ReactNode; href?: string; onClick?: () => void; primary?: boolean; download?: boolean | string; external?: boolean }) {
  const ref = useRef<HTMLAnchorElement & HTMLButtonElement>(null)
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect()
    ref.current!.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }
  const cls = `inline-block rounded-full px-6 py-3 label transition-[transform,background] duration-200 ${primary ? 'bg-accent text-bg font-medium glow' : 'border border-ink/30 hover:border-accent hover:text-accent'}`
  return href
    ? <a ref={ref} href={href} download={download} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})} onMouseMove={move} onMouseLeave={reset} className={cls}>{children}</a>
    : <button ref={ref} onClick={onClick} onMouseMove={move} onMouseLeave={reset} className={cls}>{children}</button>
}

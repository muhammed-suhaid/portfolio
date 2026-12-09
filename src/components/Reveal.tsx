// Scroll-triggered fade/blur-in wrapper used across sections.
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ index, children }: { index: string; children: ReactNode }) {
  return (
    <Reveal className="mb-12">
      <p className="label text-accent mb-3">{index}</p>
      <h2 className="display text-4xl md:text-5xl">{children}</h2>
    </Reveal>
  )
}

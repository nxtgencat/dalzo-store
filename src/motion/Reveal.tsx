import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from './useReducedMotion'
import { ease, duration } from './tokens'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

/**
 * One-shot reveal for large editorial blocks only, never product grids.
 *
 * Content is visible at rest: the initial offset is applied only after mount, so a
 * failed observer, a screenshot taken without scrolling, or any environment without
 * IntersectionObserver still shows the block. Motion is a bonus, never a gate.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: [0.001, 1], y: [12, 0] }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: duration.entry, ease: ease.out, delay }}
    >
      {children}
    </motion.div>
  )
}

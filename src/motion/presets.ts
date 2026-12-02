import type { motion } from 'motion/react'
import { duration, ease, spring } from './tokens'

type Transition = NonNullable<Parameters<typeof motion.div>[0]['transition']>

export const fade: Transition = { duration: duration.base, ease: ease.out }
export const fadeFast: Transition = { duration: duration.fast, ease: ease.out }
export const slide: Transition = { duration: duration.slow, ease: ease.out }
export const springy: Transition = spring

export const sheetPanel = {
  initial: { y: '100%' },
  animate: { y: 0 },
  exit: { y: '100%' },
}

export const drawerPanel = {
  initial: { x: '100%' },
  animate: { x: 0 },
  exit: { x: '100%' },
}

import { useReducedMotion as useMotionReducedMotion } from 'motion/react'

/** Single source for reduced-motion decisions. */
export function useReducedMotion(): boolean {
  return useMotionReducedMotion() ?? false
}

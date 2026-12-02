export const duration = {
  fast: 0.12,
  base: 0.18,
  slow: 0.24,
  entry: 0.4,
  hero: 0.6,
} as const

export const ease = {
  out: [0.2, 0, 0, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
}

export const spring = {
  type: 'spring',
  duration: 0.3,
  bounce: 0,
} as const

export const fadeRise = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
}

export const iconSwap = {
  initial: { opacity: 0, scale: 0.25, filter: 'blur(4px)' },
  animate: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, scale: 0.25, filter: 'blur(4px)' },
}

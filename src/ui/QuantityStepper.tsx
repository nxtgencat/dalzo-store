import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/motion/useReducedMotion'

type QuantityStepperProps = {
  value: number
  onChange: (next: number) => void
  min?: number
  max?: number
  label?: string
  size?: 'sm' | 'md'
  className?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 0,
  max = 20,
  label = 'Quantity',
  size = 'md',
  className,
}: QuantityStepperProps) {
  const reduced = useReducedMotion()
  const [bump, setBump] = useState(0)
  const prev = useRef(value)
  useEffect(() => {
    if (prev.current !== value) {
      setBump((b) => b + 1)
      prev.current = value
    }
  }, [value])

  const step = (delta: number) => onChange(Math.min(max, Math.max(min, value + delta)))

  const h = size === 'sm' ? 'h-9' : 'h-11'
  const w = size === 'sm' ? 'w-9' : 'w-11'

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full bg-leaf-700 text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]',
        h,
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => step(-1)}
        className={cn(
          'grid place-items-center rounded-full transition-colors duration-150 hover:bg-white/10 press',
          w,
          h,
        )}
        aria-label={value <= min ? 'Remove item' : `Decrease ${label.toLowerCase()}`}
      >
        <Minus size={16} strokeWidth={2} aria-hidden="true" />
      </button>
      <div className="relative min-w-7 overflow-hidden text-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={reduced ? false : { y: bump > 1 ? 12 : 0, opacity: bump > 1 ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { y: -12, opacity: 0 }}
            transition={reduced ? { duration: 0.1 } : { duration: 0.18, ease: [0.2, 0, 0, 1] }}
            className="tnum block text-sm font-bold"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => step(1)}
        disabled={value >= max}
        className={cn(
          'grid place-items-center rounded-full transition-colors duration-150 hover:bg-white/10 press disabled:opacity-40',
          w,
          h,
        )}
        aria-label={`Increase ${label.toLowerCase()}`}
      >
        <Plus size={16} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}

export function StepperWithReadout({
  value,
  onChange,
  variantLabel,
}: {
  value: number
  onChange: (n: number) => void
  variantLabel: string
}) {
  return (
    <div className="flex items-center gap-2.5">
      <QuantityStepper value={value} onChange={onChange} size="sm" />
      <span className="tnum text-xs text-ink-3">
        {value} × {variantLabel}
      </span>
    </div>
  )
}

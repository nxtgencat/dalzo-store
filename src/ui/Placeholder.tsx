import type { Shape, Tint } from '@/data/schemas'
import { cn } from '@/lib/cn'

const tintClass: Record<Tint, string> = {
  veg: 'bg-tint-veg',
  fruit: 'bg-tint-fruit',
  dairy: 'bg-tint-dairy',
  bakery: 'bg-tint-bakery',
  pantry: 'bg-tint-pantry',
  spice: 'bg-tint-spice',
  frozen: 'bg-tint-frozen',
  meat: 'bg-tint-meat',
  baby: 'bg-tint-baby',
  organic: 'bg-tint-organic',
}

const aspect = {
  square: 'aspect-square',
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '16/9': 'aspect-[16/9]',
  '2/1': 'aspect-[2/1]',
}

type PlaceholderProps = {
  tone: Tint
  shape: Shape
  ratio?: keyof typeof aspect
  label?: string
  className?: string
  compact?: boolean
}

/** Tonal stand-in for a photograph. Real images replace it without layout change. */
export function Placeholder({ tone, shape, ratio = 'square', label, className, compact }: PlaceholderProps) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden rounded-[12px]',
        tintClass[tone],
        aspect[ratio],
        className,
      )}
      role="img"
      aria-label={label ? `${label} (illustration placeholder)` : 'Illustration placeholder'}
    >
      <Form shape={shape} />
      {label && !compact && (
        <span className="absolute bottom-2 left-1/2 max-w-[90%] -translate-x-1/2 truncate rounded-full bg-paper/70 px-2 py-0.5 text-[12px] font-semibold tracking-wide text-ink-2 backdrop-blur-[2px]">
          {label}
        </span>
      )}
    </div>
  )
}

function Form({ shape }: { shape: Shape }) {
  const stroke = 'var(--color-ink)'
  const common = { fill: 'none', stroke, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 120 120" className="h-[62%] w-[62%] opacity-80" aria-hidden="true">
      {shape === 'leafy' && (
        <g {...common} strokeWidth="2.4">
          <path d="M60 98c-4-22-2-42 4-58" />
          <path d="M63 44c14 2 25 12 28 26-15 3-26-6-28-26Z" fill="rgba(255,255,255,0.45)" />
          <path d="M61 58c-13 4-22 14-24 27 13 1 22-8 24-27Z" fill="rgba(255,255,255,0.3)" />
        </g>
      )}
      {shape === 'round' && (
        <g {...common} strokeWidth="2.4">
          <circle cx="60" cy="66" r="28" fill="rgba(255,255,255,0.4)" />
          <path d="M60 38c0-8 5-13 11-15" />
          <path d="M64 30c9-6 18-2 20 6-8 4-16 3-20-6Z" fill="rgba(255,255,255,0.5)" />
        </g>
      )}
      {shape === 'bottle' && (
        <g {...common} strokeWidth="2.4">
          <path d="M52 28h16v12l6 10v44a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V50l6-10V28Z" fill="rgba(255,255,255,0.4)" />
          <path d="M46 66h28" />
        </g>
      )}
      {shape === 'loaf' && (
        <g {...common} strokeWidth="2.4">
          <path d="M28 78c0-16 14-30 32-30s32 14 32 30v8H28v-8Z" fill="rgba(255,255,255,0.4)" />
          <path d="M44 56c2-6 8-10 16-10M60 46c8 0 14 4 16 10" />
          <path d="M28 86h64" />
        </g>
      )}
      {shape === 'jar' && (
        <g {...common} strokeWidth="2.4">
          <path d="M44 40h32v8l4 6v36a6 6 0 0 1-6 6H46a6 6 0 0 1-6-6V54l4-6v-8Z" fill="rgba(255,255,255,0.4)" />
          <path d="M40 56h40M46 32h28" />
        </g>
      )}
      {shape === 'packet' && (
        <g {...common} strokeWidth="2.4">
          <path d="M38 34h44l6 54H32l6-54Z" fill="rgba(255,255,255,0.4)" />
          <path d="M38 34c8 6 36 6 44 0" />
          <path d="M48 62h24" />
        </g>
      )}
      {shape === 'grain' && (
        <g {...common} strokeWidth="2.4">
          <path d="M40 88c-4-16 2-32 10-44 8 12 14 28 10 44" fill="rgba(255,255,255,0.4)" />
          <path d="M62 88c-2-14 2-28 10-38 6 12 10 26 6 38" />
          <path d="M32 88h56" />
        </g>
      )}
      {shape === 'root' && (
        <g {...common} strokeWidth="2.4">
          <path d="M58 34c12 6 18 20 16 34-2 12-10 20-18 18-8-2-12-12-10-24 2-12 6-24 12-28Z" fill="rgba(255,255,255,0.4)" />
          <path d="M60 40c-2-8-8-12-14-12" />
          <path d="M46 88l-6 12M60 90l2 12" />
        </g>
      )}
      {shape === 'flower' && (
        <g {...common} strokeWidth="2.4">
          <path d="M60 46c-10-14-2-26 8-20 8 6 4 16-8 20Z" fill="rgba(255,255,255,0.45)" />
          <path d="M64 50c14-8 24 2 18 12-6 8-16 4-18-12Z" fill="rgba(255,255,255,0.35)" />
          <path d="M56 54c-6 16-18 18-22 8-4-9 8-14 22-8Z" fill="rgba(255,255,255,0.3)" />
          <path d="M60 58c8 14 2 26-6 24-8-2-8-14 6-24Z" fill="rgba(255,255,255,0.4)" />
        </g>
      )}
      {shape === 'fish' && (
        <g {...common} strokeWidth="2.4">
          <path d="M28 64c14-16 34-20 50-10l14-10v34l-14-8c-16 14-36 10-50-6Z" fill="rgba(255,255,255,0.4)" />
          <circle cx="46" cy="58" r="2.5" fill={stroke} />
        </g>
      )}
      {shape === 'cube' && (
        <g {...common} strokeWidth="2.4">
          <path d="M60 32l28 16v32L60 96 32 80V48l28-16Z" fill="rgba(255,255,255,0.4)" />
          <path d="M32 48l28 16 28-16M60 64v32" />
        </g>
      )}
      {shape === 'egg' && (
        <g {...common} strokeWidth="2.4">
          <path d="M60 30c14 0 24 22 24 38a24 24 0 0 1-48 0c0-16 10-38 24-38Z" fill="rgba(255,255,255,0.45)" />
          <path d="M48 62c4-6 12-6 16 0" />
        </g>
      )}
    </svg>
  )
}

import { Star } from 'lucide-react'
import { cn } from '@/lib/cn'

type RatingProps = {
  value: number
  count: number
  className?: string
  labelled?: boolean
}

/** Demo ratings: the label keeps them honest. */
export function Rating({ value, count, className, labelled = false }: RatingProps) {
  return (
    <span className={cn('inline-flex items-center gap-1 text-xs text-ink-2', className)}>
      <Star size={13} strokeWidth={1.5} fill="currentColor" className="text-turmeric-500" aria-hidden="true" />
      <span className="tnum font-semibold text-ink">{value.toFixed(1)}</span>
      <span className="tnum text-ink-3">({count.toLocaleString('en-IN')})</span>
      {labelled && <span className="text-ink-3">demo</span>}
    </span>
  )
}

import { money } from '@/lib/money'
import { cn } from '@/lib/cn'

type PriceProps = {
  pricePaise: number
  mrpPaise?: number
  unit?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Price({ pricePaise, mrpPaise, unit, size = 'md', className }: PriceProps) {
  const hasMrp = typeof mrpPaise === 'number' && mrpPaise > pricePaise
  const sizeClass =
    size === 'lg'
      ? 'text-2xl'
      : size === 'sm'
        ? 'text-[15px]'
        : 'text-[17px]'
  return (
    <span className={cn('tnum inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5', className)}>
      <span className={cn('font-bold tracking-tight text-ink', sizeClass)}>{money(pricePaise)}</span>
      {hasMrp && (
        <span className="text-[13px] text-ink-3 line-through">{money(mrpPaise)}</span>
      )}
      {unit && <span className="t-micro w-full text-ink-3">{unit}</span>}
    </span>
  )
}

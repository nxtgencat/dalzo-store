import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { money } from '@/lib/money'

type Row = { label: ReactNode; value: ReactNode; muted?: boolean; strong?: boolean; free?: boolean }

export function Receipt({
  title,
  rows,
  total,
  savings,
  className,
  footer,
  note,
}: {
  title?: string
  rows: Row[]
  total: { label: string; valuePaise: number }
  savings?: number
  className?: string
  footer?: ReactNode
  note?: ReactNode
}) {
  return (
    <div className={cn('receipt rounded-[6px] px-5 pt-5 pb-3', className)}>
      {title && <p className="mb-3 text-[13px] font-bold tracking-[0.02em] text-ink-2">{title}</p>}
      <dl className="space-y-2.5">
        {rows.map((row, i) => (
          <div key={i} className="flex items-baseline justify-between gap-3 text-sm">
            <dt className={cn('text-ink-2', row.muted && 'text-ink-3')}>{row.label}</dt>
            <dd
              className={cn(
                'tnum shrink-0 text-right text-ink',
                row.strong && 'font-bold',
                row.free && 'font-semibold text-leaf-700',
              )}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
      <div className="my-3 border-t border-dashed border-ink/20" />
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-bold text-ink">{total.label}</span>
        <span className="tnum text-lg font-extrabold tracking-tight text-ink">
          {money(total.valuePaise)}
        </span>
      </div>
      {typeof savings === 'number' && savings > 0 && (
        <p className="mt-2 text-[13px] font-semibold text-leaf-700">
          You saved {money(savings)}
        </p>
      )}
      {note && <div className="mt-3 text-[12px] leading-snug text-ink-3">{note}</div>}
      {footer && <div className="mt-3">{footer}</div>}
    </div>
  )
}

import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Small inline marker that a value is demo data, used sparingly. */
export function DemoMark({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[4px] px-1 py-0.5 text-[12px] font-semibold text-ink-3 ring-line',
        className,
      )}
      title="Demo content, not real data"
    >
      {children ?? 'Demo'}
    </span>
  )
}

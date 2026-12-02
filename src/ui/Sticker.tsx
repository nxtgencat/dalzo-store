import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Sticker({
  children,
  tone = 'chilli',
  className,
}: {
  children: ReactNode
  tone?: 'chilli' | 'turmeric' | 'leaf'
  className?: string
}) {
  const tones = {
    chilli: 'bg-chilli-600 text-white',
    turmeric: 'bg-turmeric-500 text-ink',
    leaf: 'bg-leaf-700 text-white',
  }
  return <span className={cn('sticker', tones[tone], className)}>{children}</span>
}

export function SectionHeading({
  title,
  action,
  id,
  description,
  className,
}: {
  title: ReactNode
  action?: ReactNode
  id?: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('mb-5 flex items-end justify-between gap-4 md:mb-6', className)}>
      <div>
        <h2 id={id} className="t-h2">
          {title}
        </h2>
        {description && <p className="t-small mt-1 text-ink-2">{description}</p>}
      </div>
      {action && <div className="shrink-0 pb-1">{action}</div>}
    </div>
  )
}

export function Hairline({ className }: { className?: string }) {
  return <hr className={cn('border-0 border-t border-line', className)} />
}

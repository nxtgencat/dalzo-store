import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type BadgeProps = {
  children: ReactNode
  tone?: 'neutral' | 'leaf' | 'chilli' | 'turmeric' | 'outline'
  className?: string
}

const tones = {
  neutral: 'bg-paper-2 text-ink-2',
  leaf: 'bg-leaf-100 text-leaf-700',
  chilli: 'bg-chilli-100 text-chilli-600',
  turmeric: 'bg-turmeric-200 text-ink',
  outline: 'text-ink-2 ring-line',
}

export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

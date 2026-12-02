import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type EmptyStateProps = {
  title: string
  body?: string
  action?: ReactNode
  children?: ReactNode
  className?: string
  compact?: boolean
}

export function EmptyState({ title, body, action, children, className, compact }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center rounded-card bg-paper-2/60 px-6 text-center',
        compact ? 'py-8' : 'py-14',
        className,
      )}
    >
      <svg viewBox="0 0 64 64" className="mb-4 size-14 text-ink-3" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M16 26h32l-4 26H20l-4-26Z" />
          <path d="M24 26c0-6 3.5-10 8-10s8 4 8 10" />
        </g>
      </svg>
      <p className="t-h3">{title}</p>
      {body && <p className="t-small mt-2 max-w-sm text-ink-2">{body}</p>}
      {action && <div className="mt-5">{action}</div>}
      {children}
    </div>
  )
}

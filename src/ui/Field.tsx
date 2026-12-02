import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type FieldProps = {
  label: string
  htmlFor?: string
  hint?: string
  error?: string
  children: ReactNode
  className?: string
  optional?: boolean
}

export function Field({ label, htmlFor, hint, error, children, className, optional }: FieldProps) {
  const hintId = htmlFor ? `${htmlFor}-hint` : undefined
  const errorId = htmlFor ? `${htmlFor}-error` : undefined
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">
        {label}
        {optional && <span className="ml-1.5 font-normal text-ink-3">(optional)</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={hintId} className="t-micro text-ink-3">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="t-micro font-medium text-chilli-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

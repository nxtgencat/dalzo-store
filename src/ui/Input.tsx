import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean
}

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        'h-11 w-full rounded-ctl bg-white px-3.5 text-[16px] text-ink placeholder:text-ink-3',
        'ring-line transition-shadow duration-150 ease-haat',
        'focus:shadow-[inset_0_0_0_1.5px_var(--color-leaf-700),0_0_0_3px_rgb(30_74_51/0.10)] focus:outline-none',
        'disabled:cursor-not-allowed disabled:bg-paper-2 disabled:text-ink-3',
        invalid && 'shadow-[inset_0_0_0_1.5px_var(--color-chilli-600)]',
        className,
      )}
      {...props}
    />
  )
}

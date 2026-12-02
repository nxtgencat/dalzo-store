import { cn } from '@/lib/cn'

type ChipProps = {
  active?: boolean
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export function Chip({ active, children, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'press inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-[background-color,color,box-shadow] duration-150 ease-haat',
        active
          ? 'bg-ink text-paper'
          : 'bg-paper text-ink-2 ring-line hover:bg-paper-2',
        className,
      )}
    >
      {children}
    </button>
  )
}

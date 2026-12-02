import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { brand } from '@/data/brand'

export function Wordmark({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'paper' }) {
  return (
    <span className={cn('inline-flex items-baseline gap-[3px]', className)}>
      <span
        className={cn(
          'font-display text-[28px] leading-none font-extrabold tracking-[-0.045em] lowercase',
          tone === 'ink' ? 'text-ink' : 'text-paper',
        )}
      >
        haat
      </span>
      <span className="mb-[3px] size-[7px] rounded-full bg-turmeric-500" aria-hidden="true" />
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-2 rounded-md', className)} aria-label={`${brand.name} home`}>
      <span className="grid size-9 place-items-center rounded-[10px] bg-leaf-700" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="size-[19px]" fill="none">
          <path d="M6 18V6h2.4v4.1h7.2V6H18v12h-2.4v-4.6H8.4V18H6Z" fill="#F2B01E" />
        </svg>
      </span>
      <Wordmark className="inline-flex" />
    </Link>
  )
}

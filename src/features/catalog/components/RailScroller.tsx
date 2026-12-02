import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { cn } from '@/lib/cn'

export function RailScroller({ children, label, className }: { children: React.ReactNode; label: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.6), behavior: 'smooth' })
  }
  return (
    <div className={cn('relative', className)}>
      <div
        ref={ref}
        className="rail -mx-4 px-4 pb-1 md:mx-0 md:px-0"
        role="region"
        aria-label={label}
      >
        {children}
      </div>
      <div className="pointer-events-none absolute top-1/2 right-0 hidden -translate-y-1/2 md:block">
        <div className="pointer-events-auto flex flex-col gap-1">
          <button
            type="button"
            onClick={() => scroll(-1)}
            className="grid size-9 place-items-center rounded-full bg-paper text-ink shadow-card press hover:bg-paper-2"
            aria-label="Scroll left"
          >
            <ChevronLeft size={17} strokeWidth={2} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            className="grid size-9 place-items-center rounded-full bg-paper text-ink shadow-card press hover:bg-paper-2"
            aria-label="Scroll right"
          >
            <ChevronRight size={17} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}

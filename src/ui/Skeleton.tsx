import { cn } from '@/lib/cn'

export function Skeleton({ className, rounded = 'rounded-[12px]' }: { className?: string; rounded?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-[shimmer_1.6s_linear_infinite] bg-[linear-gradient(90deg,var(--color-paper-2)_25%,var(--color-paper-3)_37%,var(--color-paper-2)_63%)] bg-[length:400%_100%]',
        rounded,
        className,
      )}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-card bg-paper p-2.5 shadow-card">
      <Skeleton className="aspect-square w-full" />
      <div className="space-y-2 px-1 pt-3 pb-1">
        <Skeleton className="h-3 w-1/3" rounded="rounded-full" />
        <Skeleton className="h-4 w-4/5" rounded="rounded-full" />
        <Skeleton className="h-4 w-1/2" rounded="rounded-full" />
      </div>
    </div>
  )
}

export function GridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function LineSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="size-16 shrink-0" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-3.5 w-2/3" rounded="rounded-full" />
            <Skeleton className="h-3 w-1/3" rounded="rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
}

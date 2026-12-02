import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { BrandMarquee } from '@/features/home/components/BrandMarquee'
import { cn } from '@/lib/cn'

export function PageHead({
  title,
  count,
  description,
  children,
  back,
  className,
}: {
  title: ReactNode
  count?: string
  description?: string
  children?: ReactNode
  back?: { to: string; label: string }
  className?: string
}) {
  return (
    <div className={cn('border-b border-line pb-5', className)}>
      {back && (
        <Link
          to={back.to}
          className="mb-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-2 hover:text-ink"
        >
          <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h1 className="t-h1">{title}</h1>
        {count && <span className="tnum text-[13px] font-semibold text-ink-3">{count}</span>}
      </div>
      {description && <p className="t-small mt-2 max-w-2xl text-ink-2">{description}</p>}
      {children && <div className="mt-4">{children}</div>}
    </div>
  )
}

export function Breadcrumb({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-[12px] text-ink-3">
        {items.map((item, i) => (
          <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link to={item.to} className="hover:text-ink hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink-2">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export { BrandMarquee }

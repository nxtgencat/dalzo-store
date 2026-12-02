import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { categoriesQuery } from '@/features/catalog/queries'
import { Placeholder } from '@/ui/Placeholder'

type CategoryRailProps = {
  limit?: number
  className?: string
}

export function CategoryRail({ limit, className }: CategoryRailProps) {
  const { data = [] } = useQuery(categoriesQuery())
  const items = typeof limit === 'number' ? data.slice(0, limit) : data

  return (
    <div className={className}>
      <div className="rail -mx-4 px-4 pb-1 md:mx-0 md:grid md:grid-cols-6 md:gap-3 md:overflow-visible md:px-0 lg:grid-cols-6">
        {items.map((c) => (
          <Link
            key={c.id}
            to={`/c/${c.slug}`}
            className="group flex w-[104px] shrink-0 flex-col items-center gap-2 rounded-card p-2 transition-[background-color,box-shadow,transform] duration-200 ease-haat hover:-translate-y-0.5 hover:bg-paper-2/70 focus-visible:outline-2 md:w-auto"
          >
            <Placeholder
              tone={c.tint}
              shape={c.shape}
              ratio="square"
              className="w-full !rounded-[16px]"
              compact
            />
            <span className="text-center text-[13px] leading-tight font-semibold text-ink">{c.name}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

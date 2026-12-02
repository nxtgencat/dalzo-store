import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { categoriesQuery } from '@/features/catalog/queries'
import { PageHead } from '@/features/catalog/components/PageHead'
import { Placeholder } from '@/ui/Placeholder'
import { Skeleton } from '@/ui/Skeleton'

export default function CategoriesPage() {
  const { data, isPending } = useQuery(categoriesQuery())
  return (
    <div className="container-haat py-6 md:py-8">
      <PageHead
        title="The whole shop"
        count={data ? `${data.length} categories` : undefined}
        description="Twelve shelves, arranged the way a market is. Start where the meal starts."
      />
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {isPending
          ? Array.from({ length: 12 }).map((_, i) => <Skeleton key={i} className="h-44" />)
          : data?.map((c) => (
              <Link
                key={c.id}
                to={`/c/${c.slug}`}
                className="group flex flex-col rounded-card bg-paper p-2.5 shadow-card transition-[transform,box-shadow] duration-200 ease-haat hover:-translate-y-0.5 hover:shadow-card-hover"
              >
                <Placeholder tone={c.tint} shape={c.shape} ratio="4/3" compact />
                <div className="px-1.5 pt-3 pb-1">
                  <h2 className="font-display text-[16px] font-bold">{c.name}</h2>
                  <p className="mt-0.5 text-[12px] text-ink-3">{c.tagline}</p>
                </div>
              </Link>
            ))}
      </div>
    </div>
  )
}

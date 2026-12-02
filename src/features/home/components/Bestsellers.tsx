import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { bestsellersQuery, dealsQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { ProductCardSkeleton } from '@/ui/Skeleton'
import { SectionHeading } from '@/ui/Sticker'

export function Bestsellers() {
  const { data, isPending } = useQuery(bestsellersQuery())
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="best-heading">
      <SectionHeading
        id="best-heading"
        title="Bought every week"
        description="The shelf that fills itself. Ratings are demo data."
        action={
          <Link to="/categories" className="inline-flex items-center gap-1 text-[13px] font-semibold text-leaf-700 hover:text-leaf-900">
            All categories
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        }
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {isPending
          ? Array.from({ length: 8 }).map((_, i) => <ProductCardSkeleton key={i} />)
          : data?.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  )
}

export function DealsStrip() {
  const { data, isPending } = useQuery(dealsQuery())
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="deals-heading">
      <SectionHeading
        id="deals-heading"
        title="A little cheaper this week"
        description="Real discounts on real stock, while it lasts."
        action={
          <Link to="/offers" className="inline-flex items-center gap-1 text-[13px] font-semibold text-leaf-700 hover:text-leaf-900">
            All offers
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        }
      />
      <div className="rail -mx-4 px-4 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
        {isPending
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-[46%] shrink-0 md:w-auto">
                <ProductCardSkeleton />
              </div>
            ))
          : data?.slice(0, 8).map((p) => (
              <div key={p.id} className="w-[46%] shrink-0 md:w-auto">
                <ProductCard product={p} />
              </div>
            ))}
      </div>
    </section>
  )
}


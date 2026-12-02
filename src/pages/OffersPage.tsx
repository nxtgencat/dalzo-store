import { useQuery } from '@tanstack/react-query'
import { dealsQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { GridSkeleton } from '@/ui/Skeleton'
import { PageHead } from '@/features/catalog/components/PageHead'
import { DemoMark } from '@/ui/DemoMark'
import { Sticker } from '@/ui/Sticker'

export default function OffersPage() {
  const { data, isPending } = useQuery(dealsQuery())
  return (
    <div className="container-haat py-6 md:py-8">
      <PageHead
        title="Today’s deals"
        count={data ? `${data.length} ${data.length === 1 ? 'offer' : 'offers'}` : undefined}
        description="Discounts come off the shelf price, not an inflated one. While stock lasts."
      >
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Sticker tone="turmeric">FRESH10</Sticker>
            <span className="text-[13px] text-ink-2">10% off fresh produce over ₹499, up to ₹150.</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Sticker tone="leaf">WELCOME100</Sticker>
            <span className="text-[13px] text-ink-2">₹100 off your first order.</span>
            <DemoMark />
          </div>
        </div>
      </PageHead>
      <div className="mt-6">
        {isPending ? (
          <GridSkeleton count={8} />
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {data?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

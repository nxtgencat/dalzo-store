import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { Heart, X } from 'lucide-react'
import { useWishlist } from '@/state/wishlist'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { GridSkeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'
import { Button } from '@/ui/Button'

export default function AccountWishlist() {
  const ids = useWishlist((s) => s.ids)
  const remove = useWishlist((s) => s.remove)
  const { data, isPending } = useQuery({
    queryKey: ['wishlist-products', ids],
    queryFn: async () => {
      const { productsRepository } = await import('@/data/repositories/products')
      return productsRepository.getProductsByIds(ids)
    },
    enabled: ids.length > 0,
  })

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <h1 className="t-h2">Wishlist</h1>
        {ids.length > 0 && (
          <button type="button" onClick={() => ids.forEach(remove)} className="text-[12px] font-semibold text-ink-3 hover:text-ink">
            Clear all
          </button>
        )}
      </div>

      <div className="mt-4">
        {ids.length === 0 ? (
          <EmptyState
            title="Nothing saved yet"
            body="Tap the heart on a product to keep it here for later."
            action={<Button asChild><Link to="/categories">Browse the shop</Link></Button>}
          />
        ) : isPending ? (
          <GridSkeleton count={4} />
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {data?.map((p) => (
              <div key={p.id} className="relative">
                <ProductCard product={p} />
                <button
                  type="button"
                  onClick={() => remove(p.id)}
                  className="absolute top-1.5 right-1.5 grid size-7 place-items-center rounded-full bg-paper/90 text-ink-3 shadow-card hover:text-chilli-600"
                  aria-label={`Remove ${p.name} from wishlist`}
                >
                  <X size={12} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <p className="mt-4 flex items-center gap-1.5 text-[12px] text-ink-3">
        <Heart size={11} strokeWidth={2} aria-hidden="true" />
        Saved on this device for the demo.
      </p>
    </div>
  )
}

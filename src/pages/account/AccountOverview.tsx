import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { ArrowRight, Package, Wallet, Heart } from 'lucide-react'
import { ordersQuery, addressesQuery } from '@/features/account/queries'
import { userQuery } from '@/features/home/queries'
import { Skeleton } from '@/ui/Skeleton'
import { money } from '@/lib/money'
import { formatDate } from '@/lib/format'
import { Button } from '@/ui/Button'
import { useWishlist } from '@/state/wishlist'
import { ProductImage } from '@/ui/ProductImage'
import { Placeholder } from '@/ui/Placeholder'

export default function AccountOverview() {
  const { data: orders, isPending } = useQuery(ordersQuery())
  const { data: user } = useQuery(userQuery())
  const { data: addresses } = useQuery(addressesQuery())
  const wishlist = useWishlist((s) => s.ids)
  const last = orders?.[0]

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <h1 className="t-h2">Your account</h1>
        <p className="text-[12px] text-ink-3">{addresses?.length ?? 0} saved addresses · {wishlist.length} wishlisted</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-card bg-paper-2/60 p-4">
          <Package size={17} strokeWidth={1.6} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-2 text-[12px] font-semibold text-ink-3">Orders</p>
          <p className="tnum mt-0.5 font-display text-2xl font-extrabold">{orders?.length ?? 0}</p>
        </div>
        <div className="rounded-card bg-paper-2/60 p-4">
          <Wallet size={17} strokeWidth={1.6} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-2 text-[12px] font-semibold text-ink-3">Wallet</p>
          <p className="tnum mt-0.5 font-display text-2xl font-extrabold">{user ? money(user.walletPaise) : '—'}</p>
        </div>
        <div className="rounded-card bg-paper-2/60 p-4">
          <Heart size={17} strokeWidth={1.6} className="text-leaf-700" aria-hidden="true" />
          <p className="mt-2 text-[12px] font-semibold text-ink-3">Wishlist</p>
          <p className="tnum mt-0.5 font-display text-2xl font-extrabold">{wishlist.length}</p>
        </div>
      </div>

      <section className="mt-6" aria-labelledby="last-order-heading">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="last-order-heading" className="text-[13px] font-bold">
            Latest order
          </h2>
          <Link to="/account/orders" className="inline-flex items-center gap-1 text-[12px] font-semibold text-leaf-700">
            All orders <ArrowRight size={12} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
        {isPending ? (
          <Skeleton className="mt-2 h-28 w-full" />
        ) : last ? (
          <Link
            to={`/order/${last.id}`}
            className="mt-2 flex flex-wrap items-center gap-3 rounded-card bg-paper p-3.5 shadow-card transition-shadow duration-150 hover:shadow-card-hover"
          >
            <div className="flex -space-x-2">
              {last.items.slice(0, 3).map((i) => (
                <ProductImage key={i.variantId} alt={i.name} tone={i.tint} shape={i.shape} className="size-12 shadow-card" compact />
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold">{last.number}</p>
              <p className="text-[12px] text-ink-3">
                {formatDate(last.createdAt)} · {last.items.length} lines ·{' '}
                <span className="tnum">{money(last.totals.totalPaise)}</span>
              </p>
            </div>
            <span className="rounded-full bg-turmeric-200 px-2 py-0.5 text-[12px] font-bold text-ink">Placed</span>
          </Link>
        ) : (
          <div className="mt-2 rounded-card bg-paper-2/60 p-5 text-center">
            <p className="text-[13px] font-semibold">No orders yet</p>
            <p className="mt-1 text-[12px] text-ink-2">Your first basket is the one you’ll reorder.</p>
            <Button asChild size="sm" className="mt-3">
              <Link to="/c/vegetables">Start shopping</Link>
            </Button>
          </div>
        )}
      </section>

      <section className="mt-6" aria-labelledby="quick-heading">
        <h2 id="quick-heading" className="text-[13px] font-bold">
          Your weekly shop
        </h2>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <Link to="/account/lists" className="flex items-center justify-between gap-3 rounded-inner bg-paper-2/60 px-3.5 py-3 hover:bg-paper-2">
            <div>
              <p className="text-[12px] font-semibold">Saved lists</p>
              <p className="text-[12px] text-ink-2">Add “My weekly basket” in one tap.</p>
            </div>
            <Placeholder tone="pantry" shape="grain" className="size-10" compact />
          </Link>
          <Link to="/account/wishlist" className="flex items-center justify-between gap-3 rounded-inner bg-paper-2/60 px-3.5 py-3 hover:bg-paper-2">
            <div>
              <p className="text-[12px] font-semibold">Wishlist</p>
              <p className="text-[12px] text-ink-2">Things you’re waiting to buy.</p>
            </div>
            <Placeholder tone="fruit" shape="round" className="size-10" compact />
          </Link>
        </div>
      </section>
    </div>
  )
}

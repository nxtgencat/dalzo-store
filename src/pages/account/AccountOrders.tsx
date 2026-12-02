import { useState } from 'react'
import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ChevronRight, RotateCcw } from 'lucide-react'
import { toast } from 'sonner'
import { ordersQuery } from '@/features/account/queries'
import { ProductImage } from '@/ui/ProductImage'
import { EmptyState } from '@/ui/EmptyState'
import { Skeleton } from '@/ui/Skeleton'
import { Button } from '@/ui/Button'
import { money } from '@/lib/money'
import { formatDate } from '@/lib/format'
import { productsRepository } from '@/data/repositories/products'
import { useCart } from '@/state/cart'
import { cn } from '@/lib/cn'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'delivered', label: 'Delivered' },
] as const

const STATUS = {
  placed: { label: 'Placed', tone: 'bg-turmeric-200 text-ink' },
  packed: { label: 'Packed', tone: 'bg-leaf-100 text-leaf-700' },
  out_for_delivery: { label: 'Out for delivery', tone: 'bg-leaf-200 text-leaf-900' },
  delivered: { label: 'Delivered', tone: 'bg-paper-3 text-ink-2' },
  cancelled: { label: 'Cancelled', tone: 'bg-chilli-100 text-chilli-600' },
} as const

export default function AccountOrders() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all')
  const { data, isPending } = useQuery(ordersQuery(filter === 'all' ? undefined : filter))
  const add = useCart((s) => s.add)

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <h1 className="t-h2">Orders</h1>
        <p className="text-[12px] text-ink-3">Demo orders placed on this device</p>
      </div>

      <div className="mt-3 flex gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={cn(
              'press inline-flex h-8 items-center rounded-full px-3 text-[12px] font-semibold',
              filter === f.id ? 'bg-ink text-paper' : 'bg-paper text-ink-2 ring-line',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-2">
        {isPending ? (
          Array.from({ length: 2 }).map((_, i) => <Skeleton key={i} className="h-32 w-full" />)
        ) : data && data.length ? (
          data.map((order) => {
            const status = STATUS[order.status]
            return (
              <article key={order.id} className="rounded-card bg-paper p-3.5 shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[12px] font-semibold">{order.number}</p>
                    <p className="text-[12px] text-ink-3">
                      {formatDate(order.createdAt)} · {order.slot.dateLabel}, {order.slot.window}
                    </p>
                  </div>
                  <span className={cn('rounded-full px-2 py-0.5 text-[12px] font-bold', status.tone)}>{status.label}</span>
                </div>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {order.items.slice(0, 4).map((i) => (
                      <ProductImage key={i.variantId} alt={i.name} tone={i.tint} shape={i.shape} className="size-11" compact />
                    ))}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[12px] text-ink-2">
                      {order.items.map((i) => i.name).join(', ')}
                    </p>
                    <p className="tnum text-[12px] text-ink-3">{money(order.totals.totalPaise)}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <Button asChild variant="outline" size="sm">
                    <Link to={`/order/${order.id}`}>
                      Details
                      <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={async () => {
                      const cards = await productsRepository.getProductsByIds(order.items.map((i) => i.productId))
                      const available = new Set(cards.map((c) => c.id))
                      order.items.forEach((item) => {
                        if (available.has(item.productId)) add(item.productId, item.variantId, item.qty)
                      })
                      const skipped = order.items.length - available.size
                      toast(
                        skipped
                          ? `${available.size} lines added back. ${skipped} no longer sold.`
                          : `${order.items.length} lines added back`,
                        { description: 'Check the basket for current prices.' },
                      )
                    }}
                  >
                    <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
                    Reorder
                  </Button>
                </div>
              </article>
            )
          })
        ) : (
          <EmptyState
            title={filter === 'all' ? 'No orders yet' : `No ${filter} orders`}
            body={filter === 'all' ? 'Place a demo order and it lands here, ready to reorder.' : 'Try another filter, or place a new order.'}
            action={
              <Button asChild size="sm">
                <Link to="/c/vegetables">Start shopping</Link>
              </Button>
            }
            compact
          />
        )}
      </div>
    </div>
  )
}

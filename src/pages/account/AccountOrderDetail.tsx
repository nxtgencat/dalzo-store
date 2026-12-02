import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { Check, Download } from 'lucide-react'
import { orderQuery } from '@/features/account/queries'
import { Button } from '@/ui/Button'
import { Skeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'
import { ProductImage } from '@/ui/ProductImage'
import { Receipt } from '@/ui/Receipt'
import { money } from '@/lib/money'
import { formatAddress, formatDateTime } from '@/lib/format'
import { cn } from '@/lib/cn'

const TRACK = ['Placed', 'Packed', 'Out for delivery', 'Delivered'] as const

export default function AccountOrderDetail() {
  const { id = '' } = useParams()
  const { data: order, isPending } = useQuery(orderQuery(id))

  if (isPending) {
    return <Skeleton className="h-72 w-full" />
  }
  if (!order) {
    return (
      <EmptyState
        title="Order not found"
        body="This order is not on this device."
        action={<Button asChild><Link to="/account/orders">Back to orders</Link></Button>}
      />
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-line pb-4">
        <div>
          <Link to="/account/orders" className="text-[12px] font-semibold text-ink-3 hover:text-ink">
            ← Orders
          </Link>
          <h1 className="t-h2 mt-1">{order.number}</h1>
          <p className="text-[12px] text-ink-3">Placed {formatDateTime(order.createdAt)}</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => window.print()}>
          <Download size={13} strokeWidth={2} aria-hidden="true" />
          Invoice
        </Button>
      </div>

      <div className="mt-4 grid gap-5 md:grid-cols-[1fr_280px]">
        <div>
          <ol className="flex items-center gap-1">
            {TRACK.map((t, i) => (
              <li key={t} className="flex flex-1 items-center gap-1">
                <span className={cn('grid size-5 shrink-0 place-items-center rounded-full text-[12px] font-bold', i === 0 ? 'bg-leaf-700 text-white' : 'bg-paper-2 text-ink-3')}>
                  {i === 0 ? <Check size={10} strokeWidth={3} /> : i + 1}
                </span>
                <span className={cn('hidden text-[12px] sm:block', i === 0 ? 'font-semibold text-ink' : 'text-ink-3')}>{t}</span>
                {i < TRACK.length - 1 && <span className="h-px flex-1 bg-line" aria-hidden="true" />}
              </li>
            ))}
          </ol>

          <ul className="mt-4 divide-y divide-line border-y border-line">
            {order.items.map((item) => (
              <li key={item.variantId} className="flex items-center gap-2.5 py-2.5">
                <ProductImage alt={item.name} tone={item.tint} shape={item.shape} className="size-11" compact />
                <div className="min-w-0 flex-1">
                  <Link to={`/p/${item.slug}`} className="text-[12px] font-semibold hover:underline">
                    {item.name}
                  </Link>
                  <p className="text-[12px] text-ink-3">
                    {item.variantLabel} · qty {item.qty}
                  </p>
                </div>
                <span className="tnum text-[12px] font-semibold">{money(item.pricePaise * item.qty)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <div className="rounded-inner bg-paper-2/60 p-3">
              <p className="text-[12px] font-semibold text-ink-3">Delivered to</p>
              <p className="mt-0.5 text-[12px] font-semibold">{order.address.label}</p>
              <p className="text-[12px] text-ink-2">{formatAddress(order.address)}</p>
            </div>
            <div className="rounded-inner bg-paper-2/60 p-3">
              <p className="text-[12px] font-semibold text-ink-3">Slot and payment</p>
              <p className="mt-0.5 text-[12px] font-semibold">
                {order.slot.dateLabel} · {order.slot.window}
              </p>
              <p className="text-[12px] text-ink-2">{order.payment.label}</p>
            </div>
          </div>
        </div>

        <div>
          <Receipt
            title="Bill"
            rows={[
              { label: 'Item total', value: money(order.totals.subtotalPaise) },
              ...(order.totals.couponDiscountPaise
                ? [{ label: `Coupon ${order.totals.couponCode}`, value: `− ${money(order.totals.couponDiscountPaise)}` }]
                : []),
              { label: 'Delivery', value: order.totals.deliveryFeePaise === 0 ? 'Free' : money(order.totals.deliveryFeePaise) },
              { label: 'Handling', value: money(order.totals.handlingFeePaise) },
              ...(order.totals.codFeePaise ? [{ label: 'COD fee', value: money(order.totals.codFeePaise) }] : []),
            ]}
            total={{ label: 'Total', valuePaise: order.totals.totalPaise }}
            savings={order.totals.savingsPaise + order.totals.couponDiscountPaise}
            note="Demo invoice. Not a tax document."
          />
          <Button asChild variant="outline" block size="sm" className="mt-2">
            <Link to="/account/help">Get help with this order</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}

import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router'
import { Check, MapPin, Clock, ArrowRight, Truck } from 'lucide-react'
import { orderQuery } from '@/features/account/queries'
import { EmptyState } from '@/ui/EmptyState'
import { Button } from '@/ui/Button'
import { Skeleton } from '@/ui/Skeleton'
import { ProductImage } from '@/ui/ProductImage'
import { Receipt } from '@/ui/Receipt'
import { formatAddress, formatDateTime } from '@/lib/format'
import { money } from '@/lib/money'
import { cn } from '@/lib/cn'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { motion } from 'motion/react'

const TRACK = [
  { id: 'placed', label: 'Placed', note: 'We have your order' },
  { id: 'packed', label: 'Packed', note: 'Basket packed at the store' },
  { id: 'out_for_delivery', label: 'Out for delivery', note: 'On the way to you' },
  { id: 'delivered', label: 'Delivered', note: 'Handed over' },
]

export default function OrderPage() {
  const { id = '' } = useParams()
  const { data: order, isPending } = useQuery(orderQuery(id))
  const reduced = useReducedMotion()

  if (isPending) {
    return (
      <div className="container-haat py-10">
        <Skeleton className="h-10 w-72" rounded="rounded-full" />
        <Skeleton className="mt-4 h-44 w-full" />
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container-haat py-14">
        <EmptyState
          title="We can’t find that order"
          body="If you placed it on this device, it may have been cleared. Check your orders in the account."
          action={
            <Button asChild>
              <Link to="/account/orders">Your orders</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const currentIndex = TRACK.findIndex((t) => t.id === order.status)
  const activeIndex = currentIndex < 0 ? 0 : currentIndex

  return (
    <div className="container-haat py-6 md:py-8">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-leaf-100 px-2.5 py-1 text-[12px] font-bold text-leaf-700">
            <Check size={12} strokeWidth={2.6} aria-hidden="true" />
            Order placed
          </p>
          <h1 className="t-h1 mt-2">Order {order.number}</h1>
          <p className="mt-1 text-[13px] text-ink-2">
            Placed {formatDateTime(order.createdAt)} · {order.items.length} {order.items.length === 1 ? 'line' : 'lines'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link to="/account/orders">Track order</Link>
          </Button>
          <Button size="sm" asChild>
            <Link to="/">Continue shopping</Link>
          </Button>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-10">
        <div>
          <section aria-labelledby="track-heading" className="rounded-card bg-paper-2/60 p-4 md:p-5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 id="track-heading" className="text-[13px] font-bold">
                Where it is
              </h2>
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-leaf-700">
                <Clock size={12} strokeWidth={2} aria-hidden="true" />
                {order.slot.dateLabel}, {order.slot.window}
              </span>
            </div>
            <ol className="mt-4 space-y-0">
              {TRACK.map((t, i) => {
                const done = i <= activeIndex
                const active = i === activeIndex
                return (
                  <motion.li
                    key={t.id}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.2, 0, 0, 1], delay: i * 0.12 }}
                    className="relative flex gap-3 pb-5 last:pb-0"
                  >
                    {i < TRACK.length - 1 && (
                      <span
                        className={cn(
                          'absolute top-6 left-[11px] h-[calc(100%-12px)] w-0.5',
                          i < activeIndex ? 'bg-leaf-700' : 'bg-paper-3',
                        )}
                        aria-hidden="true"
                      />
                    )}
                    <span
                      className={cn(
                        'relative z-10 grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                        done ? 'bg-leaf-700 text-white' : 'bg-paper text-ink-3 ring-line',
                      )}
                      aria-hidden="true"
                    >
                      {done ? <Check size={12} strokeWidth={3} /> : i + 1}
                    </span>
                    <div>
                      <p className={cn('text-[13px] font-semibold', active && 'text-leaf-900')}>
                        {t.label}
                        {active && <span className="ml-1.5 rounded-full bg-turmeric-200 px-1.5 py-0.5 text-[12px] font-bold">Now</span>}
                      </p>
                      <p className="text-[12px] text-ink-3">{t.note}</p>
                    </div>
                  </motion.li>
                )
              })}
            </ol>
            <p className="mt-4 rounded-inner bg-paper px-3 py-2 text-[12px] text-ink-3">
              Demo tracker: statuses are illustrative and do not update in real time.
            </p>
          </section>

          <section className="mt-6" aria-labelledby="items-heading">
            <h2 id="items-heading" className="text-[13px] font-bold">
              What you ordered
            </h2>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {order.items.map((item) => (
                <li key={`${item.productId}-${item.variantId}`} className="flex items-center gap-3 py-3">
                  <ProductImage alt={item.name} tone={item.tint} shape={item.shape} className="size-12" compact />
                  <div className="min-w-0 flex-1">
                    <Link to={`/p/${item.slug}`} className="text-[13px] font-semibold hover:underline">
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
          </section>

          <section className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Delivery and payment">
            <div className="rounded-inner bg-paper-2/60 p-3">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-3">
                <MapPin size={11} strokeWidth={2} aria-hidden="true" /> Delivering to
              </p>
              <p className="mt-1 text-[12px] font-semibold">{order.address.label}</p>
              <p className="text-[12px] leading-snug text-ink-2">{formatAddress(order.address)}</p>
              <p className="tnum mt-1 text-[12px] text-ink-3">{order.contact.phone}</p>
            </div>
            <div className="rounded-inner bg-paper-2/60 p-3">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-3">
                <Truck size={11} strokeWidth={2} aria-hidden="true" /> Slot and payment
              </p>
              <p className="mt-1 text-[12px] font-semibold">
                {order.slot.dateLabel} · {order.slot.window}
              </p>
              <p className="text-[12px] text-ink-2">{order.payment.label}</p>
              <p className="mt-1 text-[12px] text-ink-3">
                {order.substitution === 'replace' ? 'Substitute similar items' : order.substitution === 'call' ? 'Call before substituting' : 'Refund unavailable lines'}
              </p>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <Receipt
            title="Your bill"
            rows={[
              { label: 'Item total (MRP)', value: money(order.totals.mrpTotalPaise), muted: true },
              { label: 'Discount on MRP', value: `− ${money(order.totals.savingsPaise)}` },
              ...(order.totals.couponDiscountPaise
                ? [{ label: `Coupon ${order.totals.couponCode}`, value: `− ${money(order.totals.couponDiscountPaise)}` }]
                : []),
              { label: 'Delivery', value: order.totals.deliveryFeePaise === 0 ? 'Free' : money(order.totals.deliveryFeePaise), free: order.totals.deliveryFeePaise === 0 },
              { label: 'Handling', value: money(order.totals.handlingFeePaise) },
              ...(order.totals.codFeePaise ? [{ label: 'COD fee', value: money(order.totals.codFeePaise) }] : []),
            ]}
            total={{ label: 'Paid', valuePaise: order.totals.totalPaise }}
            savings={order.totals.savingsPaise + order.totals.couponDiscountPaise}
            note="Demo order. No money moved."
          />
          <div className="mt-3 flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm" block>
              <Link to="/account/orders">
                All orders
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <Button asChild block size="sm" className="mt-2">
            <Link to="/account/help">Need help with this order?</Link>
          </Button>
        </aside>
      </div>
    </div>
  )
}

import { Link } from 'react-router'
import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, Tag, Truck, X } from 'lucide-react'
import { toast } from 'sonner'
import { useCartView } from '@/features/cart/hooks'
import { useCart } from '@/state/cart'
import { useCheckout } from '@/state/checkout'
import { useQueryClient } from '@tanstack/react-query'
import { couponQuery } from '@/features/checkout/queries'
import { bestsellersQuery } from '@/features/catalog/queries'
import { ProductImage } from '@/ui/ProductImage'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { Receipt } from '@/ui/Receipt'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { EmptyState } from '@/ui/EmptyState'
import { LineSkeleton } from '@/ui/Skeleton'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { ProductCardSkeleton } from '@/ui/Skeleton'
import { computeTotals, couponDiscount, freeDeliveryRemaining } from '@/lib/pricing'
import { money } from '@/lib/money'
import { brand } from '@/data/brand'
import { announce } from '@/lib/a11y'
import { cn } from '@/lib/cn'

export default function CartPage() {
  const { lines, priced, loading } = useCartView()
  const totals = computeTotals(priced, { coupon: undefined })
  const remaining = freeDeliveryRemaining(totals.subtotalPaise)
  const progress = Math.min(100, Math.round((totals.subtotalPaise / brand.freeDeliveryThresholdPaise) * 100))

  return (
    <div className="container-haat py-6 pb-28 md:py-8 lg:pb-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
        <div className="flex items-baseline gap-3">
          <h1 className="t-h1">Your basket</h1>
          <span className="tnum text-[13px] text-ink-3">
            {lines.reduce((n, l) => n + l.qty, 0)} {lines.reduce((n, l) => n + l.qty, 0) === 1 ? 'item' : 'items'}
          </span>
        </div>
        <p className="text-[12px] text-ink-3">{brand.deliveryPromise}</p>
      </div>

      {loading ? (
        <div className="mt-5">
          <LineSkeleton rows={3} />
        </div>
      ) : lines.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="Your basket is empty"
            body="The whole shop is open. Start with what you cook this week."
            action={
              <div className="flex flex-wrap justify-center gap-2">
                <Button asChild>
                  <Link to="/c/vegetables">Shop vegetables</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/c/staples-grains">Weekly staples</Link>
                </Button>
              </div>
            }
          />
        </div>
      ) : (
        <div className="mt-5 grid min-w-0 gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-10">
          <div className="min-w-0">
            <div className="mb-4 rounded-inner bg-paper-2/80 px-4 py-3">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-[13px] text-ink-2">
                  <Truck size={14} strokeWidth={1.8} className="text-leaf-700" aria-hidden="true" />
                  {remaining > 0 ? (
                    <>
                      Add <span className="tnum font-bold text-ink">{money(remaining)}</span> for free delivery
                    </>
                  ) : (
                    <span className="font-semibold text-leaf-700">Free delivery unlocked</span>
                  )}
                </p>
                <span className="tnum text-[12px] text-ink-3">{money(brand.freeDeliveryThresholdPaise)}</span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-3">
                <motion.div
                  className={cn('h-full rounded-full', remaining > 0 ? 'bg-turmeric-500' : 'bg-leaf-500')}
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
                />
              </div>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              <AnimatePresence initial={false}>
                {lines.map((line) => (
                  <CartLine key={line.variantId} line={line} />
                ))}
              </AnimatePresence>
            </ul>

            <SubstitutionPreference />
            <CouponBox subtotalPaise={totals.subtotalPaise} />
            <ForgotSomething />
          </div>

          <aside className="lg:sticky lg:top-[140px] lg:self-start">
            <Summary />
          </aside>
        </div>
      )}

      {lines.length > 0 && (
        <div className="fixed inset-x-0 bottom-14 z-30 border-t border-line bg-paper/97 px-4 py-2.5 backdrop-blur-md lg:hidden">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <p className="tnum text-[15px] font-extrabold">{money(totals.totalPaise)}</p>
              <p className="text-[12px] text-ink-3">{lines.length} {lines.length === 1 ? 'line' : 'lines'} · incl. taxes</p>
            </div>
            <Button asChild size="lg">
              <Link to="/checkout">
                Checkout
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

function CartLine({ line }: { line: ReturnType<typeof useCartView>['lines'][number] }) {
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const undoRemove = useCart((s) => s.undoRemove)
  const unavailable = line.stock <= 0

  return (
    <motion.li
      layout
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
      className={cn('flex gap-3 py-4 md:gap-4', unavailable && 'opacity-60')}
    >
      <Link to={`/p/${line.slug}`} className="shrink-0">
        <ProductImage
          src={line.image}
          alt={line.name}
          tone={line.tint}
          shape={line.shape}
          className="size-[76px] md:size-[92px]"
          compact
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[12px] font-semibold text-ink-3">{line.brandName}</p>
            <Link to={`/p/${line.slug}`} className="text-[14px] leading-snug font-semibold text-ink hover:underline">
              {line.name}
            </Link>
            <p className="mt-0.5 text-[12px] text-ink-3">
              {line.variantLabel}
              {unavailable ? ' · Out of stock' : line.stock < 8 ? ` · only ${line.stock} left` : ''}
            </p>
          </div>
          <p className="tnum shrink-0 text-[14px] font-bold">{money(line.pricePaise * line.qty)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <QuantityStepper
            value={line.qty}
            onChange={(n) => {
              if (n === 0) {
                remove(line.variantId)
                toast(`Removed ${line.name}`, {
                  action: {
                    label: 'Undo',
                    onClick: () => {
                      undoRemove()
                      announce(`${line.name} restored`)
                    },
                  },
                })
              } else setQty(line.variantId, n)
              announce(`${line.name} quantity ${n}`)
            }}
            max={Math.min(brand.maxQtyPerLine, Math.max(1, line.stock))}
            size="sm"
            label={`Quantity for ${line.name}`}
          />
          <div className="flex items-center gap-3">
            {line.mrpPaise > line.pricePaise && (
              <span className="hidden text-[12px] text-ink-3 sm:block">
                Saved {money((line.mrpPaise - line.pricePaise) * line.qty)}
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                remove(line.variantId)
                toast(`${line.name} removed`, {
                  action: {
                    label: 'Undo',
                    onClick: () => undoRemove(),
                  },
                })
              }}
              className="inline-flex size-9 items-center justify-center rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
              aria-label={`Remove ${line.name}`}
            >
              <X size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.li>
  )
}

function SubstitutionPreference() {
  const value = useCheckout((s) => s.substitution)
  const setValue = useCheckout((s) => s.setSubstitution)
  const OPTIONS = [
    { id: 'replace', label: 'Replace with a similar item' },
    { id: 'call', label: 'Call me first' },
    { id: 'refund', label: 'Refund that line' },
  ] as const
  return (
    <fieldset className="mt-5">
      <legend className="text-[12px] font-bold text-ink">If something is out of stock</legend>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {OPTIONS.map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setValue(o.id)}
            aria-pressed={value === o.id}
            className={cn(
              'press inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold transition-colors duration-150',
              value === o.id ? 'bg-ink text-paper' : 'bg-paper text-ink-2 ring-line hover:bg-paper-2',
            )}
          >
            {value === o.id && <Check size={12} strokeWidth={2.4} aria-hidden="true" />}
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function CouponBox({ subtotalPaise }: { subtotalPaise: number }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const queryClient = useQueryClient()
  const couponCode = useCheckout((s) => s.couponCode)
  const setCoupon = useCheckout((s) => s.setCoupon)
  const { data: applied } = useQuery({ ...couponQuery(couponCode ?? ''), enabled: Boolean(couponCode) })

  const apply = async () => {
    if (!code.trim()) return
    setPending(true)
    setError(null)
    try {
      const result = await queryClient.fetchQuery(couponQuery(code.trim()))
      if (!result) {
        setError('That code isn’t valid. Check the spelling and try again.')
        return
      }
      const discount = couponDiscount(result, subtotalPaise, false)
      if (!discount.ok) {
        setError(
          discount.reason === 'expired'
            ? 'That code expired. Try FRESH10 instead.'
            : discount.reason === 'minimum'
              ? `Add ${money(result.minOrderPaise - subtotalPaise)} more to use ${result.code}.`
              : discount.reason === 'first-order'
                ? `${result.code} is for first orders only.`
                : 'That code isn’t valid for this basket.',
        )
        setCoupon(null)
        return
      }
      setCoupon(result.code)
      toast(`${result.code} applied`, { description: result.label })
      announce(`Coupon ${result.code} applied`)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="mt-5 rounded-inner bg-paper-2/60 p-3.5">
      <p className="flex items-center gap-1.5 text-[12px] font-bold text-ink">
        <Tag size={14} strokeWidth={1.8} className="text-leaf-700" aria-hidden="true" />
        Have a coupon?
      </p>
      {applied ? (
        <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-leaf-100 px-3 py-2">
          <div>
            <p className="text-[12px] font-bold text-leaf-900">{applied.code}</p>
            <p className="text-[12px] text-leaf-700">{applied.label}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setCoupon(null)
              setCode('')
            }}
            className="text-[12px] font-semibold text-leaf-700 underline"
          >
            Remove
          </button>
        </div>
      ) : (
        <>
          <div className="mt-2 flex gap-2">
            <Input
              value={code}
              onChange={(e) => {
                setCode(e.target.value.toUpperCase())
                setError(null)
              }}
              placeholder="Coupon code"
              aria-label="Coupon code"
              aria-describedby={error ? 'coupon-error' : 'coupon-hint'}
              invalid={Boolean(error)}
              className="h-10 bg-paper text-[14px]"
            />
            <Button variant="secondary" size="sm" onClick={apply} disabled={pending}>
              {pending ? 'Applying…' : 'Apply'}
            </Button>
          </div>
          {error ? (
            <p id="coupon-error" className="mt-1.5 text-[12px] font-medium text-chilli-600" role="alert">
              {error}
            </p>
          ) : (
            <p id="coupon-hint" className="mt-1.5 text-[12px] text-ink-3">
              Try FRESH10 · 10% off fresh over ₹499, up to ₹150.
            </p>
          )}
        </>
      )}
    </div>
  )
}

function ForgotSomething() {
  const { data, isPending } = useQuery(bestsellersQuery())
  return (
    <section className="mt-7" aria-labelledby="forgot-heading">
      <h2 id="forgot-heading" className="text-[13px] font-bold text-ink">
        Forgot something?
      </h2>
      <div className="rail mt-2 pb-2 overflow-x-hidden">
        {isPending
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-[150px] shrink-0">
                <ProductCardSkeleton />
              </div>
            ))
          : data?.slice(0, 4).map((p) => (
              <div key={p.id} className="w-[150px] shrink-0">
                <ProductCard product={p} />
              </div>
            ))}
      </div>
    </section>
  )
}

export function Summary({ paymentMethod }: { paymentMethod?: 'upi' | 'card' | 'netbanking' | 'cod' }) {
  const { priced } = useCartView()
  const couponCode = useCheckout((s) => s.couponCode)
  const { data: couponData } = useQuery({ ...couponQuery(couponCode ?? ''), enabled: Boolean(couponCode) })
  const final = computeTotals(priced, { coupon: couponData ?? undefined, paymentMethod })
  const couponRejected =
    Boolean(couponCode) &&
    (!couponData || (couponData && final.couponDiscountPaise === 0))

  return (
    <div>
      <Receipt
        title="Bill summary"
        rows={[
          { label: 'Item total (MRP)', value: money(final.mrpTotalPaise), muted: true },
          { label: 'Discount on MRP', value: `− ${money(final.savingsPaise)}` },
          ...(final.couponDiscountPaise > 0
            ? [{ label: `Coupon ${final.couponCode}`, value: `− ${money(final.couponDiscountPaise)}` }]
            : []),
          {
            label: 'Delivery',
            value: final.deliveryFeePaise === 0 ? 'Free' : money(final.deliveryFeePaise),
            free: final.deliveryFeePaise === 0,
          },
          { label: 'Handling', value: money(final.handlingFeePaise) },
          ...(final.codFeePaise > 0 ? [{ label: 'Cash on delivery', value: money(final.codFeePaise) }] : []),
        ]}
        total={{ label: 'To pay', valuePaise: final.totalPaise }}
        savings={final.savingsPaise + final.couponDiscountPaise}
        note={
          <span>
            {brand.gstNote}{' '}
            {couponRejected && couponData && (
              <strong className="font-semibold text-chilli-600">
                {couponCode} needs a basket of at least {money(couponData.minOrderPaise)}; it is not
                applied yet.
              </strong>
            )}
          </span>
        }
      />
      <Button asChild block size="lg" className="mt-3">
        <Link to="/checkout">
          Checkout
          <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </Button>
      <p className="mt-2 text-center text-[12px] text-ink-3">Demo checkout · no payment is taken</p>
    </div>
  )
}

import { motion, AnimatePresence } from 'motion/react'
import { Link } from 'react-router'
import { useCart } from '@/state/cart'
import { useCartView } from '@/features/cart/hooks'
import { useUi } from '@/state/ui'
import { toast } from 'sonner'
import { ProductImage } from '@/ui/ProductImage'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { money } from '@/lib/money'
import { computeTotals, freeDeliveryRemaining } from '@/lib/pricing'
import { Button } from '@/ui/Button'
import { EmptyState } from '@/ui/EmptyState'
import { brand } from '@/data/brand'
import { announce } from '@/lib/a11y'
import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

type Props = {
  onDone?: () => void
  compact?: boolean
}

export function CartContents({ onDone, compact }: Props) {
  const { lines, priced, loading, unavailable } = useCartView()
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const undoRemove = useCart((s) => s.undoRemove)
  const totals = computeTotals(priced)
  const remaining = freeDeliveryRemaining(totals.subtotalPaise)
  const progress = Math.min(100, Math.round((totals.subtotalPaise / brand.freeDeliveryThresholdPaise) * 100))

  if (!loading && !lines.length && !unavailable.length) {
    return (
      <EmptyState
        title="Nothing in the basket yet"
        body="Start with vegetables, or pick up the things you buy every week."
        action={
          <Button asChild>
            <Link to="/c/vegetables" onClick={onDone}>
              Shop vegetables
            </Link>
          </Button>
        }
        compact={compact}
      >
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {[
            ['Fruits', '/c/fruits'],
            ['Dairy and eggs', '/c/dairy-eggs'],
            ['Staples', '/c/staples-grains'],
          ].map(([label, href]) => (
            <Link
              key={href}
              to={href}
              onClick={onDone}
              className="rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink ring-line"
            >
              {label}
            </Link>
          ))}
        </div>
      </EmptyState>
    )
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3">
        {remaining > 0 ? (
          <p className="text-[13px] text-ink-2">
            Add <span className="tnum font-bold text-ink">{money(remaining)}</span> for free delivery
          </p>
        ) : (
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-leaf-700">
            <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            Free delivery unlocked
          </p>
        )}
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper-3">
          <motion.div
            className={cn('h-full rounded-full', remaining > 0 ? 'bg-turmeric-500' : 'bg-leaf-500')}
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          />
        </div>
      </div>

      <ul className="divide-y divide-line">
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <motion.li
              key={line.variantId}
              layout
              exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              className="flex gap-3 py-3.5"
            >
              <Link to={`/p/${line.slug}`} onClick={onDone} className="shrink-0">
                <ProductImage
                  src={line.image}
                  alt={line.name}
                  tone={line.tint}
                  shape={line.shape}
                  className="size-[64px]"
                  compact
                />
              </Link>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold text-ink-3">{line.brandName}</p>
                <Link to={`/p/${line.slug}`} onClick={onDone} className="line-clamp-2 text-[14px] leading-snug font-semibold text-ink hover:underline">
                  {line.name}
                </Link>
                <p className="mt-0.5 text-[12px] text-ink-3">{line.variantLabel}</p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <QuantityStepper
                    value={line.qty}
                    onChange={(next) => {
                      if (next === 0) {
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
                      } else {
                        setQty(line.variantId, next)
                      }
                      announce(`${line.name} quantity ${next}`)
                    }}
                    max={Math.min(brand.maxQtyPerLine, Math.max(1, line.stock))}
                    size="sm"
                    label={`Quantity for ${line.name}`}
                  />
                  <span className="tnum text-sm font-bold">{money(line.pricePaise * line.qty)}</span>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {unavailable.length > 0 && (
        <p className="mt-3 rounded-inner bg-turmeric-200/60 px-3 py-2 text-[12px] text-ink-2">
          {unavailable.length} item{unavailable.length > 1 ? 's are' : ' is'} no longer available and
          has been left out of the total.
        </p>
      )}

      <div className="mt-auto pt-4">
        <dl className="space-y-1.5 text-[13px]">
          <div className="flex justify-between">
            <dt className="text-ink-3">Subtotal</dt>
            <dd className="tnum font-semibold">{money(totals.subtotalPaise)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-3">Delivery</dt>
            <dd className={cn('tnum font-semibold', totals.deliveryFeePaise === 0 && 'text-leaf-700')}>
              {totals.deliveryFeePaise === 0 ? 'Free' : money(totals.deliveryFeePaise)}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-ink-3">Handling</dt>
            <dd className="tnum font-semibold">{money(totals.handlingFeePaise)}</dd>
          </div>
        </dl>
        <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-ink/20 pt-2">
          <span className="text-sm font-bold">Total</span>
          <span className="tnum text-lg font-extrabold">{money(totals.totalPaise)}</span>
        </div>
        <Button asChild block size="lg" className="mt-3">
          <Link to="/checkout" onClick={onDone}>
            Checkout · {money(totals.totalPaise)}
          </Link>
        </Button>
        <Button asChild variant="ghost" block size="sm" className="mt-1.5">
          <Link to="/cart" onClick={onDone}>
            View basket
          </Link>
        </Button>
      </div>
    </div>
  )
}

export function CartDrawer() {
  const open = useUi((s) => s.cartOpen)
  const close = useUi((s) => s.closeCart)
  const lines = useCart((s) => s.lines)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const [rendered] = useState(true)

  return (
    <AnimatePresence>
      {open && rendered && (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="Close basket"
            className="absolute inset-0 bg-leaf-950/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={close}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`Basket, ${count} items`}
            className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-paper shadow-pop"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <h2 className="t-h3">Basket</h2>
              <button
                type="button"
                onClick={close}
                className="grid size-10 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press"
                aria-label="Close basket"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5">
              <CartContents onDone={close} compact />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

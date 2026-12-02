import { AnimatePresence, motion } from 'motion/react'
import { Check, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'
import type { ProductCard as ProductCardType } from '@/data/repositories/products'
import { useCart } from '@/state/cart'
import { QuantityStepper } from '@/ui/QuantityStepper'
import { useReducedMotion } from '@/motion/useReducedMotion'
import { announce } from '@/lib/a11y'
import { cn } from '@/lib/cn'

type Props = {
  product: ProductCardType
  variantId?: string
  size?: 'sm' | 'md'
}

/** Add button that morphs into a stepper in place. */
export function QuickAdd({ product, variantId, size = 'sm' }: Props) {
  const reduced = useReducedMotion()
  const lines = useCart((s) => s.lines)
  const add = useCart((s) => s.add)
  const setQty = useCart((s) => s.setQty)
  const [justAdded, setJustAdded] = useState(false)
  const activeVariant = variantId ?? product.defaultVariantId
  const line = lines.find((l) => l.variantId === activeVariant)
  const qty = line?.qty ?? 0

  const onAdd = () => {
    add(product.id, activeVariant, 1)
    setJustAdded(true)
    window.setTimeout(() => setJustAdded(false), 900)
    announce(`${product.name} added to basket`)
  }

  const ctlSize = size === 'sm' ? 'size-9' : 'size-11'

  if (!product.inStock) {
    return (
      <span className="inline-flex h-9 items-center rounded-full bg-paper-2 px-3 text-[12px] font-semibold text-ink-3">
        Out of stock
      </span>
    )
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {qty === 0 ? (
          <motion.button
            key="add"
            type="button"
            onClick={onAdd}
            initial={reduced ? false : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.15, ease: [0.2, 0, 0, 1] }}
            className={cn(
              'press grid place-items-center rounded-full bg-leaf-700 text-white shadow-[0_1px_2px_rgb(20_32_26/0.2)] transition-colors duration-150 hover:bg-leaf-900',
              ctlSize,
            )}
            aria-label={`Add ${product.name} to basket`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="check"
                  initial={reduced ? false : { opacity: 0, scale: 0.25, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Check size={size === 'sm' ? 16 : 18} strokeWidth={2.4} aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={reduced ? false : { opacity: 0, scale: 0.25 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Plus size={size === 'sm' ? 16 : 18} strokeWidth={2.2} aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            initial={reduced ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
          >
            <QuantityStepper
              value={qty}
              onChange={(next) => {
                if (next === 0) {
                  setQty(activeVariant, 0)
                  toast(`Removed ${product.name}`)
                } else {
                  setQty(activeVariant, next)
                }
              }}
              size="sm"
              label={`Quantity for ${product.name}`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

import { brand } from '@/data/brand'
import type { Coupon } from '@/data/schemas'

export type PricedLine = {
  productId: string
  variantId: string
  qty: number
  pricePaise: number
  mrpPaise: number
}

export type Totals = {
  subtotalPaise: number
  mrpTotalPaise: number
  savingsPaise: number
  couponCode?: string
  couponDiscountPaise: number
  deliveryFeePaise: number
  handlingFeePaise: number
  codFeePaise: number
  totalPaise: number
}

export type CouponResult =
  | { ok: true; discountPaise: number; code: string }
  | { ok: false; reason: 'invalid' | 'expired' | 'minimum' | 'first-order' | 'inactive' }

export function couponDiscount(
  coupon: Coupon,
  subtotalPaise: number,
  isReturningCustomer: boolean,
  now: Date = new Date(),
): CouponResult {
  if (!coupon.active) return { ok: false, reason: 'inactive' }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < now) return { ok: false, reason: 'expired' }
  if (subtotalPaise < coupon.minOrderPaise) return { ok: false, reason: 'minimum' }
  if (coupon.firstOrderOnly && isReturningCustomer) return { ok: false, reason: 'first-order' }

  const raw =
    coupon.kind === 'percent'
      ? Math.round((subtotalPaise * coupon.value) / 100)
      : coupon.value
  const capped = coupon.maxDiscountPaise ? Math.min(raw, coupon.maxDiscountPaise) : raw
  const discountPaise = Math.max(0, Math.min(capped, subtotalPaise))
  return { ok: true, discountPaise, code: coupon.code }
}

export function computeTotals(
  lines: PricedLine[],
  opts: {
    coupon?: Coupon
    isReturningCustomer?: boolean
    paymentMethod?: 'upi' | 'card' | 'netbanking' | 'cod'
    now?: Date
  } = {},
): Totals {
  const priced = lines.filter((l) => l.qty > 0 && l.pricePaise > 0)
  const subtotalPaise = priced.reduce((sum, l) => sum + l.pricePaise * l.qty, 0)
  const mrpTotalPaise = priced.reduce((sum, l) => sum + l.mrpPaise * l.qty, 0)

  let couponCode: string | undefined
  let couponDiscountPaise = 0
  if (opts.coupon) {
    const result = couponDiscount(
      opts.coupon,
      subtotalPaise,
      opts.isReturningCustomer ?? false,
      opts.now,
    )
    if (result.ok) {
      couponCode = result.code
      couponDiscountPaise = result.discountPaise
    }
  }

  const deliveryFeePaise =
    subtotalPaise >= brand.freeDeliveryThresholdPaise ? 0 : brand.deliveryFeePaise
  const handlingFeePaise = subtotalPaise > 0 ? brand.handlingFeePaise : 0
  const codFeePaise = opts.paymentMethod === 'cod' && subtotalPaise > 0 ? brand.codFeePaise : 0

  const totalPaise = Math.max(
    0,
    subtotalPaise -
      couponDiscountPaise +
      deliveryFeePaise +
      handlingFeePaise +
      codFeePaise,
  )

  return {
    subtotalPaise,
    mrpTotalPaise,
    savingsPaise: Math.max(0, mrpTotalPaise - subtotalPaise),
    couponCode,
    couponDiscountPaise,
    deliveryFeePaise,
    handlingFeePaise,
    codFeePaise,
    totalPaise,
  }
}

export function freeDeliveryRemaining(subtotalPaise: number): number {
  return Math.max(0, brand.freeDeliveryThresholdPaise - subtotalPaise)
}

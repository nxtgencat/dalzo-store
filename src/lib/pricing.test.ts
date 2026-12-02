import { describe, expect, it } from 'vitest'
import type { Coupon } from '@/data/schemas'
import { computeTotals, couponDiscount, freeDeliveryRemaining } from './pricing'
import type { PricedLine } from './pricing'

const line = (pricePaise: number, qty = 1, mrpPaise = pricePaise): PricedLine => ({
  productId: 'p',
  variantId: 'v',
  qty,
  pricePaise,
  mrpPaise,
})

const fresh10: Coupon = {
  code: 'FRESH10',
  label: '10% off',
  kind: 'percent',
  value: 10,
  maxDiscountPaise: 15000,
  minOrderPaise: 49900,
  active: true,
}

const welcome100: Coupon = {
  code: 'WELCOME100',
  label: '₹100 off',
  kind: 'flat',
  value: 10000,
  minOrderPaise: 29900,
  firstOrderOnly: true,
  active: true,
}

describe('computeTotals', () => {
  it('sums lines and mrp', () => {
    const t = computeTotals([line(10000, 2, 12000), line(5000, 1, 5000)])
    expect(t.subtotalPaise).toBe(25000)
    expect(t.mrpTotalPaise).toBe(29000)
    expect(t.savingsPaise).toBe(4000)
  })

  it('ignores zero and negative quantities', () => {
    const t = computeTotals([line(10000, 0), line(5000, -2), line(7000, 1)])
    expect(t.subtotalPaise).toBe(7000)
  })

  it('charges delivery under threshold and waives at threshold', () => {
    const below = computeTotals([line(49899)])
    expect(below.deliveryFeePaise).toBe(3900)
    const at = computeTotals([line(49900)])
    expect(at.deliveryFeePaise).toBe(0)
  })

  it('adds handling always and cod only for cod', () => {
    const upi = computeTotals([line(60000)], { paymentMethod: 'upi' })
    expect(upi.handlingFeePaise).toBe(900)
    expect(upi.codFeePaise).toBe(0)
    const cod = computeTotals([line(60000)], { paymentMethod: 'cod' })
    expect(cod.codFeePaise).toBe(2900)
  })

  it('applies percent coupon with cap', () => {
    const t = computeTotals([line(80000)], { coupon: fresh10 })
    expect(t.couponDiscountPaise).toBe(8000)
    const capped = computeTotals([line(200000)], { coupon: fresh10 })
    expect(capped.couponDiscountPaise).toBe(15000)
  })

  it('rejects coupon under minimum', () => {
    const r = couponDiscount(fresh10, 40000, false)
    expect(r.ok).toBe(false)
  })

  it('rejects expired coupon', () => {
    const expired: Coupon = { ...welcome100, expiresAt: '2020-01-01T00:00:00.000Z' }
    const r = couponDiscount(expired, 100000, false)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.reason).toBe('expired')
  })

  it('rejects first-order coupon for returning customer', () => {
    const r = couponDiscount(welcome100, 100000, true)
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.reason).toBe('first-order')
  })

  it('accepts first-order coupon for new customer', () => {
    const r = couponDiscount(welcome100, 40000, false)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.discountPaise).toBe(10000)
  })

  it('never discounts below zero or above subtotal', () => {
    const t = computeTotals([line(5000)], { coupon: { ...welcome100, minOrderPaise: 0 } })
    expect(t.couponDiscountPaise).toBeLessThanOrEqual(5000)
    expect(t.totalPaise).toBeGreaterThanOrEqual(0)
  })

  it('free delivery is judged on subtotal before coupon', () => {
    const t = computeTotals([line(49900)], { coupon: fresh10 })
    expect(t.deliveryFeePaise).toBe(0)
  })

  it('total equals the sum of its parts', () => {
    const t = computeTotals([line(30000, 2), line(12000, 1)], {
      coupon: fresh10,
      paymentMethod: 'cod',
    })
    expect(t.totalPaise).toBe(
      t.subtotalPaise -
        t.couponDiscountPaise +
        t.deliveryFeePaise +
        t.handlingFeePaise +
        t.codFeePaise,
    )
  })
})

describe('freeDeliveryRemaining', () => {
  it('returns the gap below threshold', () => {
    expect(freeDeliveryRemaining(39900)).toBe(10000)
  })
  it('returns zero at or above threshold', () => {
    expect(freeDeliveryRemaining(49900)).toBe(0)
    expect(freeDeliveryRemaining(90000)).toBe(0)
  })
})

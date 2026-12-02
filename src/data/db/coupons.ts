import type { Coupon } from '@/data/schemas'

const day = 86_400_000
const now = Date.now()

export const coupons: Coupon[] = [
  {
    code: 'FRESH10',
    label: '10% off fresh produce, up to ₹150',
    kind: 'percent',
    value: 10,
    maxDiscountPaise: 15000,
    minOrderPaise: 49900,
    active: true,
  },
  {
    code: 'WELCOME100',
    label: '₹100 off your first order',
    kind: 'flat',
    value: 10000,
    minOrderPaise: 29900,
    firstOrderOnly: true,
    active: true,
  },
  {
    code: 'EXPIRED50',
    label: '₹50 off, ended last month',
    kind: 'flat',
    value: 5000,
    minOrderPaise: 19900,
    expiresAt: new Date(now - 30 * day).toISOString(),
    active: true,
  },
  {
    code: 'NOTREAL',
    label: 'Not a coupon at all',
    kind: 'flat',
    value: 5000,
    minOrderPaise: 0,
    active: false,
  },
]

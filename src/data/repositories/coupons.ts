import { coupons } from '@/data/db/coupons'
import { delay, clone } from '@/data/network'
import type { Coupon } from '@/data/schemas'

export const couponsRepository = {
  async list(): Promise<Coupon[]> {
    await delay(80)
    return clone(coupons.filter((c) => c.active))
  },
  async get(code: string): Promise<Coupon | null> {
    await delay(160)
    const found = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase())
    return found ? clone(found) : null
  },
}

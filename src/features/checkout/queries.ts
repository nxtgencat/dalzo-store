import { queryOptions } from '@tanstack/react-query'
import { couponsRepository } from '@/data/repositories/coupons'
import { slotsRepository } from '@/data/repositories/slots'

export const checkoutKeys = {
  coupon: (code: string) => ['coupon', code] as const,
  slots: ['slots'] as const,
}

export const couponQuery = (code: string) =>
  queryOptions({
    queryKey: checkoutKeys.coupon(code),
    queryFn: () => couponsRepository.get(code),
    staleTime: 60_000,
    enabled: Boolean(code),
  })

export const slotsQuery = () =>
  queryOptions({
    queryKey: checkoutKeys.slots,
    queryFn: () => slotsRepository.list(),
    staleTime: 60_000,
  })

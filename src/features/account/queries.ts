import { queryOptions } from '@tanstack/react-query'
import { ordersRepository } from '@/data/repositories/orders'
import { addressesRepository } from '@/data/repositories/users'

export const accountKeys = {
  orders: (status?: string) => ['orders', status ?? 'all'] as const,
  order: (id: string) => ['orders', 'detail', id] as const,
  addresses: ['addresses'] as const,
}

export const ordersQuery = (status?: 'active' | 'delivered') =>
  queryOptions({
    queryKey: accountKeys.orders(status),
    queryFn: () => ordersRepository.list(status),
    staleTime: 30_000,
  })

export const orderQuery = (id: string) =>
  queryOptions({
    queryKey: accountKeys.order(id),
    queryFn: () => ordersRepository.get(id),
    staleTime: 30_000,
  })

export const addressesQuery = () =>
  queryOptions({
    queryKey: accountKeys.addresses,
    queryFn: () => addressesRepository.list(),
    staleTime: 60_000,
  })

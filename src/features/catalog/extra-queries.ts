import { queryOptions } from '@tanstack/react-query'
import { productsRepository } from '@/data/repositories/products'

export const extraKeys = {
  byIds: (ids: string[]) => ['catalog', 'by-ids', ids.join(',')] as const,
}

/** Resolves product ids (from a saved list, wishlist or previous order) to cards. */
export const productsByIdsQuery = (ids: string[]) =>
  queryOptions({
    queryKey: extraKeys.byIds(ids),
    queryFn: () => productsRepository.getProductsByIds(ids),
    staleTime: 60_000,
    enabled: ids.length > 0,
  })

export const labelsByIdsQuery = (ids: string[]) =>
  queryOptions({
    queryKey: ['catalog', 'labels', ids.join(',')],
    queryFn: () => productsRepository.labelsByIds(ids),
    staleTime: 60_000,
    enabled: ids.length > 0,
  })

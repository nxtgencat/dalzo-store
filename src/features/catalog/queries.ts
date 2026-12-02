import { keepPreviousData, queryOptions } from '@tanstack/react-query'
import { productsRepository } from '@/data/repositories/products'
import type { ListProductsArgs } from '@/data/repositories/products'

export const catalogKeys = {
  all: ['catalog'] as const,
  list: (args: ListProductsArgs) => ['catalog', 'list', args] as const,
  product: (slug: string) => ['catalog', 'product', slug] as const,
  categories: ['catalog', 'categories'] as const,
  bestsellers: ['catalog', 'bestsellers'] as const,
  fresh: (category: string) => ['catalog', 'fresh', category] as const,
  deals: ['catalog', 'deals'] as const,
}

export const categoriesQuery = () =>
  queryOptions({
    queryKey: catalogKeys.categories,
    queryFn: () => productsRepository.categories(),
    staleTime: 5 * 60_000,
  })

export const productsQuery = (args: ListProductsArgs) =>
  queryOptions({
    queryKey: catalogKeys.list(args),
    queryFn: () => productsRepository.listProducts(args),
    staleTime: 60_000,
    placeholderData: keepPreviousData,
  })

export const productQuery = (slug: string) =>
  queryOptions({
    queryKey: catalogKeys.product(slug),
    queryFn: () => productsRepository.getProduct(slug),
    staleTime: 60_000,
  })

export const bestsellersQuery = () =>
  queryOptions({
    queryKey: catalogKeys.bestsellers,
    queryFn: () => productsRepository.bestsellers(8),
    staleTime: 5 * 60_000,
  })

export const freshQuery = (category: string) =>
  queryOptions({
    queryKey: catalogKeys.fresh(category),
    queryFn: () => productsRepository.freshByCategory(category, 4),
    staleTime: 5 * 60_000,
  })

export const dealsQuery = () =>
  queryOptions({
    queryKey: catalogKeys.deals,
    queryFn: () => productsRepository.deals(8),
    staleTime: 5 * 60_000,
  })

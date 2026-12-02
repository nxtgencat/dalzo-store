import { queryOptions } from '@tanstack/react-query'
import { searchRepository } from '@/data/repositories/search'

export const searchKeys = {
  suggest: (q: string) => ['search', 'suggest', q] as const,
  trending: ['search', 'trending'] as const,
}

export const suggestQuery = (q: string) =>
  queryOptions({
    queryKey: searchKeys.suggest(q),
    queryFn: () => searchRepository.suggest(q),
    staleTime: 60_000,
  })

export const trendingQuery = () =>
  queryOptions({
    queryKey: searchKeys.trending,
    queryFn: () => searchRepository.trending(),
    staleTime: 10 * 60_000,
  })

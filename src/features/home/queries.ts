import { queryOptions } from '@tanstack/react-query'
import { recipesRepository } from '@/data/repositories/recipes'
import { usersRepository } from '@/data/repositories/users'
import { pincodesRepository } from '@/data/repositories/pincodes'

export const homeKeys = {
  recipes: ['recipes'] as const,
  bundles: ['bundles'] as const,
  user: ['user'] as const,
  wishlist: ['wishlist'] as const,
  recent: ['recent-searches'] as const,
  savedLists: ['saved-lists'] as const,
}

export const recipesQuery = () =>
  queryOptions({ queryKey: homeKeys.recipes, queryFn: () => recipesRepository.list(), staleTime: 5 * 60_000 })

export const bundlesQuery = () =>
  queryOptions({ queryKey: homeKeys.bundles, queryFn: () => recipesRepository.bundles(), staleTime: 5 * 60_000 })

export const userQuery = () =>
  queryOptions({ queryKey: homeKeys.user, queryFn: () => usersRepository.getUser(), staleTime: 60_000 })

export const savedListsQuery = () =>
  queryOptions({ queryKey: homeKeys.savedLists, queryFn: () => usersRepository.savedLists() })

export const recentSearchesQuery = () =>
  queryOptions({ queryKey: homeKeys.recent, queryFn: () => usersRepository.recentSearches() })

export const popularPincodesQuery = () =>
  queryOptions({ queryKey: ['pincodes', 'popular'], queryFn: () => pincodesRepository.popular() })

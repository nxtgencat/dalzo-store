import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { readList, readNumber, readParam, writeParams } from '@/lib/url-state'
import type { SortKey } from '@/data/schemas'

export type ListingFilters = {
  brands: string[]
  diet: string[]
  minPaise?: number
  maxPaise?: number
  minRating?: number
  minDiscount?: number
  inStock: boolean
}

export type ListingState = {
  sort: SortKey
  page: number
  filters: ListingFilters
}

const SORTS: SortKey[] = ['relevance', 'price-asc', 'price-desc', 'discount', 'rating']

export function useListingState() {
  const [params, setParams] = useSearchParams()

  const state: ListingState = useMemo(() => {
    const sortRaw = readParam(params, 'sort', 'relevance') as SortKey
    return {
      sort: SORTS.includes(sortRaw) ? sortRaw : 'relevance',
      page: Math.max(1, Number(readParam(params, 'page', '1')) || 1),
      filters: {
        brands: readList(params, 'brand'),
        diet: readList(params, 'diet'),
        minPaise: readNumber(params, 'min'),
        maxPaise: readNumber(params, 'max'),
        minRating: readNumber(params, 'rating'),
        minDiscount: readNumber(params, 'discount'),
        inStock: params.get('stock') === '1',
      },
    }
  }, [params])

  const patch = (p: Record<string, string | number | string[] | undefined | null>) => {
    setParams(writeParams(params, { ...p, page: p.page ?? 1 }), { replace: true })
  }

  const reset = () =>
    setParams(writeParams(params, { brand: null, diet: null, min: null, max: null, rating: null, discount: null, stock: null, page: 1 }), {
      replace: true,
    })

  const activeCount =
    state.filters.brands.length +
    state.filters.diet.length +
    (state.filters.minPaise !== undefined || state.filters.maxPaise !== undefined ? 1 : 0) +
    (state.filters.minRating ? 1 : 0) +
    (state.filters.minDiscount ? 1 : 0) +
    (state.filters.inStock ? 1 : 0)

  return { state, patch, reset, activeCount }
}

export const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'discount', label: 'Biggest discount' },
  { value: 'rating', label: 'Top rated' },
]

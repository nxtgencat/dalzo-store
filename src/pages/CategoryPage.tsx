import { useQuery } from '@tanstack/react-query'
import { useParams, useSearchParams, Link } from 'react-router'
import { useEffect, useRef } from 'react'
import { categoriesQuery, productsQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { GridSkeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'
import { Button } from '@/ui/Button'
import { PageHead } from '@/features/catalog/components/PageHead'
import { useListingState, SORT_OPTIONS } from '@/features/catalog/hooks/useListingState'
import { FilterPanel } from '@/features/catalog/components/FilterPanel'
import { ActiveChips } from '@/features/catalog/components/ActiveChips'
import { MobileFilterSheet } from '@/features/catalog/components/MobileFilterSheet'
import { Select } from '@/ui/Select'
const PAGE_SIZE = 12

export default function CategoryPage() {
  const { slug = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const { state, patch, reset, activeCount } = useListingState()
  const { data: categories = [] } = useQuery(categoriesQuery())
  const category = categories.find((c) => c.slug === slug)
  const subcategories = categories.slice(1, 6)
  const topRef = useRef<HTMLDivElement>(null)
  const isFirst = useRef(true)

  const limit = state.page * PAGE_SIZE
  const listArgs = {
    category: category?.id,
    filters: state.filters,
    sort: state.sort,
    limit,
  }
  const { data, isPending, isError, refetch, isFetching } = useQuery(productsQuery(listArgs))

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      return
    }
    topRef.current?.scrollIntoView({ block: 'start' })
  }, [state.page])

  const brandNames = Object.fromEntries((data?.facetBrands ?? []).map((b) => [b.id, b.name]))

  if (!category && !isPending) {
    return (
      <div className="container-haat py-14">
        <EmptyState
          title="We couldn’t find that aisle"
          body="The category may have moved. Try the full shop."
          action={
            <Button asChild>
              <Link to="/categories">All categories</Link>
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <div className="container-haat py-6 md:py-8" ref={topRef}>
      <PageHead
        title={category?.name ?? 'Shop'}
        count={data ? `${data.total} items` : undefined}
        description={category?.description}
        back={{ to: '/categories', label: 'All categories' }}
      >
        <div className="flex items-center gap-2">
          <span className="rail gap-1.5">
            {subcategories.map((c) => (
              <Link
                key={c.id}
                to={`/c/${c.slug}`}
                className={`press inline-flex h-8 shrink-0 items-center rounded-full px-3 text-[12px] font-semibold transition-colors duration-150 ${
                  c.slug === slug
                    ? 'bg-ink text-paper'
                    : 'bg-paper text-ink-2 ring-line hover:bg-paper-2'
                }`}
              >
                {c.name}
              </Link>
            ))}
          </span>
        </div>
      </PageHead>

      <div className="mt-5 grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-8">
        <aside className="hidden lg:block">
          {data && (
            <div className="sticky top-[140px]">
              <FilterPanel
                filters={state.filters}
                brands={data.facetBrands}
                priceBounds={data.priceBounds}
                onChange={patch}
                onReset={reset}
                activeCount={activeCount}
              />
            </div>
          )}
        </aside>

        <div>
          <div className="sticky top-[104px] z-20 -mx-4 mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line bg-paper/95 px-4 py-2 backdrop-blur-md md:top-[104px] lg:top-[112px] md:-mx-0 md:border-0 md:px-0 md:py-0 md:pb-3">
            <div className="flex items-center gap-2 lg:hidden">
              {data && (
                <MobileFilterSheet
                  filters={state.filters}
                  brands={data.facetBrands}
                  priceBounds={data.priceBounds}
                  onChange={patch}
                  onReset={reset}
                  activeCount={activeCount}
                  resultCount={data.total}
                />
              )}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <span className="tnum hidden text-[12px] text-ink-3 sm:block">{data ? `${data.total} products` : ''}</span>
              <Select
                label="Sort products"
                value={state.sort}
                onValueChange={(v) => setSearchSort(v, setParams, params)}
                options={SORT_OPTIONS}
                className="h-9"
              />
            </div>
          </div>

          <div className="mb-3">
            <ActiveChips filters={state.filters} brandNames={brandNames} onChange={patch} onReset={reset} />
          </div>

          <div className="mt-3">
            {isPending ? (
              <GridSkeleton />
            ) : isError ? (
              <EmptyState
                title="That didn’t load"
                body="The catalogue didn’t come back. Try again in a moment."
                action={<Button onClick={() => refetch()}>Try again</Button>}
              />
            ) : data && data.items.length === 0 ? (
              <EmptyState
                title="Nothing matches those filters"
                body="Loosen one filter, or clear them all and start again."
                action={<Button onClick={reset}>Clear filters</Button>}
              />
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
                  {data?.items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {data?.nextCursor && (
                  <div className="mt-6 flex justify-center">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => patch({ page: state.page + 1 })}
                      disabled={isFetching}
                    >
                      {isFetching ? 'Loading…' : `Load more products`}
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function setSearchSort(value: string, setParams: ReturnType<typeof useSearchParams>[1], current: URLSearchParams) {
  const next = new URLSearchParams(current)
  if (value === 'relevance') next.delete('sort')
  else next.set('sort', value)
  next.delete('page')
  setParams(next, { replace: true })
}

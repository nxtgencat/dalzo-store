import { useQuery } from '@tanstack/react-query'
import { useSearchParams, Link } from 'react-router'
import { productsQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { GridSkeleton } from '@/ui/Skeleton'
import { EmptyState } from '@/ui/EmptyState'
import { Button } from '@/ui/Button'
import { filterSuggestions } from '@/features/search/suggestions'
import { useListingState, SORT_OPTIONS } from '@/features/catalog/hooks/useListingState'
import { FilterPanel } from '@/features/catalog/components/FilterPanel'
import { ActiveChips } from '@/features/catalog/components/ActiveChips'
import { MobileFilterSheet } from '@/features/catalog/components/MobileFilterSheet'
import { Select } from '@/ui/Select'
import { PageHead } from '@/features/catalog/components/PageHead'

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const { state, patch, reset, activeCount } = useListingState()
  const { data, isPending, isFetching } = useQuery(
    productsQuery({ q, filters: state.filters, sort: state.sort, limit: state.page * 12 }),
  )
  const suggestions = filterSuggestions(q)

  return (
    <div className="container-haat py-6 md:py-8">
      <PageHead
        title={q ? <>Results for “{q}”</> : 'Search'}
        count={data ? `${data.total} ${data.total === 1 ? 'item' : 'items'}` : undefined}
        description={q ? 'Prices include GST. Ratings are demo data.' : 'Search for a product, or pick a need.'}
      />

      {!q && (
        <div className="mt-6">
          <p className="text-[12px] font-semibold text-ink-3">Popular searches</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {['paneer', 'atta', 'bananas', 'sourdough', 'farm eggs', 'cold brew'].map((t) => (
              <Link
                key={t}
                to={`/search?q=${encodeURIComponent(t)}`}
                className="press inline-flex h-9 items-center rounded-full bg-paper px-3.5 text-[13px] font-semibold text-ink ring-line hover:bg-paper-2"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[220px_1fr] lg:gap-8">
        <aside className="hidden lg:block">
          {data && (
            <FilterPanel
              filters={state.filters}
              brands={data.facetBrands}
              priceBounds={data.priceBounds}
              onChange={patch}
              onReset={reset}
              activeCount={activeCount}
            />
          )}
        </aside>
        <div>
          <div className="flex items-center justify-between gap-2">
            {data && (
              <div className="lg:hidden">
                <MobileFilterSheet
                  filters={state.filters}
                  brands={data.facetBrands}
                  priceBounds={data.priceBounds}
                  onChange={patch}
                  onReset={reset}
                  activeCount={activeCount}
                  resultCount={data.total}
                />
              </div>
            )}
            <Select
              label="Sort products"
              value={state.sort}
              onValueChange={(v) => {
                const next = new URLSearchParams(params)
                if (v === 'relevance') next.delete('sort')
                else next.set('sort', v)
                next.delete('page')
                setParams(next, { replace: true })
              }}
              options={SORT_OPTIONS}
              className="ml-auto h-9"
            />
          </div>
          <div className="mt-3">
            <ActiveChips filters={state.filters} brandNames={Object.fromEntries((data?.facetBrands ?? []).map((b) => [b.id, b.name]))} onChange={patch} onReset={reset} />
          </div>
          <div className="mt-4">
            {isPending ? (
              <GridSkeleton />
            ) : data && data.items.length === 0 ? (
              <EmptyState
                title="Nothing for that search"
                body="Try a simpler word, or one of these nearby shelves."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    {suggestions.map((s) => (
                      <Link
                        key={s.href}
                        to={s.href}
                        className="rounded-full bg-paper px-3 py-1.5 text-[13px] font-semibold text-ink ring-line"
                      >
                        {s.label}
                      </Link>
                    ))}
                  </div>
                }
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
                    <Button variant="outline" size="lg" onClick={() => patch({ page: state.page + 1 })} disabled={isFetching}>
                      {isFetching ? 'Loading…' : 'Load more results'}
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

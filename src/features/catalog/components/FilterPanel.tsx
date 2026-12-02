import { useState } from 'react'
import { Check } from 'lucide-react'
import type { ListingFilters } from '../hooks/useListingState'
import { cn } from '@/lib/cn'
import { money } from '@/lib/money'

type Props = {
  filters: ListingFilters
  brands: { id: string; name: string; count: number }[]
  priceBounds: { minPaise: number; maxPaise: number }
  onChange: (patch: Record<string, string | number | string[] | undefined | null>) => void
  onReset: () => void
  activeCount: number
}

const DIETS = [
  { id: 'organic', label: 'Organic' },
  { id: 'vegan', label: 'Vegan' },
  { id: 'local', label: 'Local' },
]

const RATINGS = [4, 3]
const DISCOUNTS = [10, 20, 30]

const PRICE_BANDS = [
  { label: 'Under ₹50', min: 0, max: 5000 },
  { label: '₹50–₹100', min: 5000, max: 10000 },
  { label: '₹100–₹200', min: 10000, max: 20000 },
  { label: '₹200–₹500', min: 20000, max: 50000 },
  { label: 'Over ₹500', min: 50000, max: undefined },
]

export function FilterPanel({ filters, brands, priceBounds, onChange, onReset, activeCount }: Props) {
  const [brandQuery, setBrandQuery] = useState('')
  const filteredBrands = brands.filter((b) => b.name.toLowerCase().includes(brandQuery.toLowerCase()))

  const toggleBrand = (id: string) =>
    onChange({ brand: filters.brands.includes(id) ? filters.brands.filter((b) => b !== id) : [...filters.brands, id] })

  const toggleDiet = (id: string) =>
    onChange({ diet: filters.diet.includes(id) ? filters.diet.filter((d) => d !== id) : [...filters.diet, id] })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-ink">
          Filters {activeCount > 0 && <span className="text-ink-3">({activeCount})</span>}
        </p>
        {activeCount > 0 && (
          <button type="button" onClick={onReset} className="text-[12px] font-semibold text-leaf-700 hover:underline">
            Clear all
          </button>
        )}
      </div>

      <FilterSection title="Price">
        <div className="flex items-center justify-between text-[12px] text-ink-3">
          <span>{money(priceBounds.minPaise)}</span>
          <span>{money(priceBounds.maxPaise)}</span>
        </div>
        <ul className="mt-2 space-y-1">
          {PRICE_BANDS.map((band) => {
            const active =
              (filters.minPaise ?? 0) === band.min &&
              (filters.maxPaise === band.max || (band.max === undefined && filters.maxPaise === undefined && filters.minPaise === band.min))
            return (
              <li key={band.label}>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ min: active ? undefined : band.min, max: active ? undefined : band.max })
                  }
                  className={cn(
                    'flex min-h-9 w-full items-center justify-between rounded-md px-2 text-left text-[13px] hover:bg-paper-2',
                    active && 'bg-paper-2 font-semibold',
                  )}
                >
                  {band.label}
                  {active && <Check size={14} strokeWidth={2} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Brand">
        <input
          value={brandQuery}
          onChange={(e) => setBrandQuery(e.target.value)}
          placeholder="Find a brand"
          className="h-9 w-full rounded-[8px] bg-paper px-2.5 text-[13px] ring-line focus:outline-none focus:shadow-[inset_0_0_0_1.5px_var(--color-leaf-700)]"
          aria-label="Find a brand"
        />
        <ul className="mt-2 max-h-56 space-y-0.5 overflow-y-auto pr-1">
          {filteredBrands.map((b) => {
            const checked = filters.brands.includes(b.id)
            return (
              <li key={b.id}>
                <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-[13px] hover:bg-paper-2">
                  <CheckBox checked={checked} />
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleBrand(b.id)} />
                  <span className="flex-1">{b.name}</span>
                  <span className="tnum text-[12px] text-ink-3">{b.count}</span>
                </label>
              </li>
            )
          })}
          {filteredBrands.length === 0 && <li className="px-2 py-3 text-[12px] text-ink-3">No brand by that name.</li>}
        </ul>
      </FilterSection>

      <FilterSection title="Diet">
        <ul className="space-y-0.5">
          {DIETS.map((d) => {
            const checked = filters.diet.includes(d.id)
            return (
              <li key={d.id}>
                <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-[13px] hover:bg-paper-2">
                  <CheckBox checked={checked} />
                  <input type="checkbox" className="sr-only" checked={checked} onChange={() => toggleDiet(d.id)} />
                  {d.label}
                </label>
              </li>
            )
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Rating">
        <ul className="space-y-0.5">
          {RATINGS.map((r) => {
            const active = filters.minRating === r
            return (
              <li key={r}>
                <button
                  type="button"
                  onClick={() => onChange({ rating: active ? undefined : r })}
                  className={cn(
                    'flex min-h-9 w-full items-center justify-between rounded-md px-2 text-left text-[13px] hover:bg-paper-2',
                    active && 'bg-paper-2 font-semibold',
                  )}
                >
                  {r}★ and above
                  {active && <Check size={14} strokeWidth={2} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Discount">
        <ul className="space-y-0.5">
          {DISCOUNTS.map((d) => {
            const active = filters.minDiscount === d
            return (
              <li key={d}>
                <button
                  type="button"
                  onClick={() => onChange({ discount: active ? undefined : d })}
                  className={cn(
                    'flex min-h-9 w-full items-center justify-between rounded-md px-2 text-left text-[13px] hover:bg-paper-2',
                    active && 'bg-paper-2 font-semibold',
                  )}
                >
                  {d}% or more off
                  {active && <Check size={14} strokeWidth={2} aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      </FilterSection>

      <FilterSection title="Availability">
        <label className="flex min-h-9 cursor-pointer items-center gap-2.5 rounded-md px-2 text-[13px] hover:bg-paper-2">
          <CheckBox checked={filters.inStock} />
          <input
            type="checkbox"
            className="sr-only"
            checked={filters.inStock}
            onChange={() => onChange({ stock: filters.inStock ? undefined : '1' })}
          />
          In stock only
        </label>
      </FilterSection>
    </div>
  )
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line pt-4">
      <h3 className="mb-2 text-[12px] font-bold text-ink-2">{title}</h3>
      {children}
    </section>
  )
}

function CheckBox({ checked }: { checked: boolean }) {
  return (
    <span
      className={cn(
        'grid size-[17px] shrink-0 place-items-center rounded-[4px] transition-colors duration-150',
        checked ? 'bg-leaf-700 text-white' : 'bg-white shadow-[inset_0_0_0_1.5px_rgb(20_32_26/0.25)]',
      )}
      aria-hidden="true"
    >
      {checked && <Check size={11} strokeWidth={3} />}
    </span>
  )
}

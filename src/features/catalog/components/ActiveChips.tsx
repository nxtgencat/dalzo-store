import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import type { ListingFilters } from '../hooks/useListingState'
import { money } from '@/lib/money'
import { cn } from '@/lib/cn'

type Props = {
  filters: ListingFilters
  brandNames: Record<string, string>
  onChange: (patch: Record<string, string | number | string[] | undefined | null>) => void
  onReset: () => void
}

type Chip = { key: string; label: string; clear: () => void }

export function ActiveChips({ filters, brandNames, onChange, onReset }: Props) {
  const chips: Chip[] = []
  for (const b of filters.brands) {
    chips.push({
      key: `brand-${b}`,
      label: brandNames[b] ?? b,
      clear: () => onChange({ brand: filters.brands.filter((x) => x !== b) }),
    })
  }
  for (const d of filters.diet) {
    chips.push({ key: `diet-${d}`, label: d[0].toUpperCase() + d.slice(1), clear: () => onChange({ diet: filters.diet.filter((x) => x !== d) }) })
  }
  if (filters.minDiscount) {
    chips.push({ key: 'disc', label: `${filters.minDiscount}% off or more`, clear: () => onChange({ discount: undefined }) })
  }
  if (filters.minRating) {
    chips.push({ key: 'rating', label: `${filters.minRating}★ and above`, clear: () => onChange({ rating: undefined }) })
  }
  if (filters.inStock) {
    chips.push({ key: 'stock', label: 'In stock', clear: () => onChange({ stock: undefined }) })
  }
  if (filters.minPaise !== undefined || filters.maxPaise !== undefined) {
    chips.push({
      key: 'price',
      label:
        filters.maxPaise !== undefined
          ? `${money(filters.minPaise ?? 0)} – ${money(filters.maxPaise)}`
          : `Over ${money(filters.minPaise ?? 0)}`,
      clear: () => onChange({ min: undefined, max: undefined }),
    })
  }

  if (!chips.length) return null

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <AnimatePresence initial={false}>
        {chips.map((chip) => (
          <motion.button
            key={chip.key}
            layout
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.2, 0, 0, 1] }}
            type="button"
            onClick={chip.clear}
            className="inline-flex h-7 items-center gap-1 rounded-full bg-ink px-2.5 text-[12px] font-semibold text-paper hover:bg-leaf-900"
          >
            {chip.label}
            <X size={11} strokeWidth={2.2} aria-hidden="true" />
            <span className="sr-only">Remove filter</span>
          </motion.button>
        ))}
      </AnimatePresence>
      <button
        type="button"
        onClick={onReset}
        className="ml-1 inline-flex h-7 items-center rounded-full px-2 text-[12px] font-semibold text-ink-3 underline decoration-1 underline-offset-2 hover:text-ink"
      >
        Clear all
      </button>
    </div>
  )
}

export function SortBar({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('flex flex-wrap items-center justify-between gap-2', className)}>{children}</div>
}

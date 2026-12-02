import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { Sheet } from '@/ui/Sheet'
import { Button } from '@/ui/Button'
import { FilterPanel } from './FilterPanel'
import type { ListingFilters } from '../hooks/useListingState'

type Props = {
  filters: ListingFilters
  brands: { id: string; name: string; count: number }[]
  priceBounds: { minPaise: number; maxPaise: number }
  onChange: (patch: Record<string, string | number | string[] | undefined | null>) => void
  onReset: () => void
  activeCount: number
  resultCount: number
}

export function MobileFilterSheet(props: Props) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setOpen(true)} className="gap-1.5">
        <SlidersHorizontal size={15} strokeWidth={1.8} aria-hidden="true" />
        Filters
        {props.activeCount > 0 && (
          <span className="tnum grid size-4 place-items-center rounded-full bg-leaf-700 text-[12px] font-bold text-white">
            {props.activeCount}
          </span>
        )}
      </Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Filters"
        description="Narrow the shelf to what you need."
        footer={
          <Button block size="lg" onClick={() => setOpen(false)}>
            Show {props.resultCount} items
          </Button>
        }
      >
        <FilterPanel {...props} />
      </Sheet>
    </>
  )
}

import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Tabs } from '@/ui/Accordion'
import { freshQuery } from '@/features/catalog/queries'
import { ProductCard } from '@/features/catalog/components/ProductCard'
import { ProductCardSkeleton } from '@/ui/Skeleton'
import { SectionHeading } from '@/ui/Sticker'

const TABS = [
  { value: 'vegetables', label: 'Vegetables' },
  { value: 'fruits', label: 'Fruits' },
  { value: 'dairy-eggs', label: 'Dairy' },
  { value: 'bakery', label: 'Bakery' },
]

export function FreshRail() {
  const [tab, setTab] = useState('vegetables')
  const { data, isPending } = useQuery(freshQuery(tab))

  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="fresh-heading">
      <SectionHeading
        id="fresh-heading"
        title="Fresh today"
        description="Cut and packed this morning. Order before 4 pm for a same-day slot."
        action={
          <Link
            to="/c/vegetables"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-leaf-700 hover:text-leaf-900"
          >
            All fresh produce
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </Link>
        }
      />
      <Tabs value={tab} onValueChange={setTab} items={TABS} className="mb-5 max-w-md" />
      <div className="relative">
        {isPending ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div key={tab} className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 animate-[fadeIn_150ms_ease-out]">
            {data?.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            {data && data.length % 2 === 1 && (
              <Link
                to={`/c/${tab}`}
                className="hidden min-h-[200px] flex-col justify-between rounded-card bg-paper-2/70 p-4 md:flex"
              >
                <span className="text-[12px] font-semibold text-ink-3">More on this shelf</span>
                <span className="t-h3">See all {TABS.find((t) => t.value === tab)?.label.toLowerCase()}</span>
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-leaf-700">
                  Open the rail <ArrowRight size={13} strokeWidth={2} aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

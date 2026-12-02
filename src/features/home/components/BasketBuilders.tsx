import { useQuery } from '@tanstack/react-query'
import { Plus, Check } from 'lucide-react'
import { toast } from 'sonner'
import { useState } from 'react'
import { bundlesQuery } from '@/features/home/queries'
import { useCart } from '@/state/cart'
import { money } from '@/lib/money'
import { SectionHeading } from '@/ui/Sticker'
import { Skeleton } from '@/ui/Skeleton'
import { Placeholder } from '@/ui/Placeholder'
import { announce } from '@/lib/a11y'
import type { HydratedBundle } from '@/data/repositories/recipes'

export function BasketBuilders() {
  const { data, isPending } = useQuery(bundlesQuery())

  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="bundles-heading">
      <SectionHeading
        id="bundles-heading"
        title="Basket builders"
        description="A week’s worth in one tap. Add all, then take out what you already have."
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {isPending
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-card p-4 shadow-card">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="mt-4 h-4 w-2/3" rounded="rounded-full" />
                <Skeleton className="mt-2 h-3 w-full" rounded="rounded-full" />
              </div>
            ))
          : data?.map((bundle) => <BundleCard key={bundle.id} bundle={bundle} />)}
      </div>
    </section>
  )
}

function BundleCard({ bundle }: { bundle: HydratedBundle }) {
  const add = useCart((s) => s.add)
  const [added, setAdded] = useState(false)

  const onAdd = () => {
    bundle.items.forEach((item) => add(item.productId, item.variantId, item.qty))
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
    toast(`${bundle.title} added`, {
      description: `${bundle.items.length} lines in your basket.`,
    })
    announce(`${bundle.title} added to basket`)
  }

  return (
    <article className="group flex flex-col rounded-card bg-paper p-3 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-card-hover">
      <div className="relative flex h-[112px] items-center justify-center gap-1 overflow-hidden rounded-inner">
        {bundle.items.slice(0, 3).map((item, i) => (
          <Placeholder
            key={item.variantId}
            tone={item.tint}
            shape={item.shape}
            className={`w-[32%] ${i === 0 ? 'rotate-[-4deg]' : i === 1 ? 'z-10 scale-110' : 'rotate-[4deg]'}`}
            compact
          />
        ))}
      </div>
      <h3 className="mt-3 font-display text-[16px] font-bold">{bundle.title}</h3>
      <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-ink-2">{bundle.blurb}</p>
      <p className="mt-2 text-[12px] text-ink-3">
        {bundle.items.length} items · <span className="tnum font-semibold text-ink-2">{money(bundle.totalPaise)}</span>
      </p>
      <button
        type="button"
        onClick={onAdd}
        className="press mt-3 inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-leaf-700 text-[13px] font-semibold text-white transition-colors duration-150 hover:bg-leaf-900"
      >
        {added ? (
          <>
            <Check size={14} strokeWidth={2.4} aria-hidden="true" /> Added
          </>
        ) : (
          <>
            <Plus size={14} strokeWidth={2.4} aria-hidden="true" /> Add all, save {money(bundle.savePaise)}
          </>
        )}
      </button>
    </article>
  )
}

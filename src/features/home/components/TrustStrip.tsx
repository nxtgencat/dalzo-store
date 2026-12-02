import { Leaf, Tag, Truck, RotateCcw } from 'lucide-react'
import { brand } from '@/data/brand'
import { DemoMark } from '@/ui/DemoMark'

const ICONS = [Leaf, Tag, Truck, RotateCcw]

export function TrustStrip() {
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="trust-heading">
      <div className="flex items-baseline gap-2">
        <h2 id="trust-heading" className="t-h2">
          What we promise
        </h2>
        <DemoMark />
      </div>
      <ul className="mt-4 grid gap-4 border-y border-line py-5 sm:grid-cols-2 lg:grid-cols-4">
        {brand.trust.map((item, i) => {
          const Icon = ICONS[i]
          return (
            <li key={item.title} className="flex gap-3 lg:border-l lg:border-line lg:pl-5 lg:first:border-l-0 lg:first:pl-0">
              <Icon size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-leaf-700" aria-hidden="true" />
              <div>
                <p className="text-[14px] font-semibold text-ink">{item.title}</p>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-2">{item.body}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

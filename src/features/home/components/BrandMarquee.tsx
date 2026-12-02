import { Link } from 'react-router'
import { DemoMark } from '@/ui/DemoMark'

/** Wordmark placeholder for the brand marquee. Real logos go here later. */
const BRANDS = [
  { name: 'Amul', style: 'font-display font-extrabold tracking-tight' },
  { name: 'Aashirvaad', style: 'font-display font-bold' },
  { name: 'Tata Sampann', style: 'font-sans font-semibold tracking-[0.08em] text-[13px]' },
  { name: 'Daawat', style: 'font-display font-extrabold italic' },
  { name: 'Everest', style: 'font-display font-bold tracking-[0.02em]' },
  { name: 'Licious', style: 'font-sans font-bold lowercase tracking-tight' },
  { name: '24 Mantra', style: 'font-sans font-semibold text-[13px] tracking-[0.06em]' },
  { name: 'Milky Mist', style: 'font-display font-semibold' },
]

export function BrandMarquee() {
  return (
    <section className="border-y border-line py-8 md:py-10" aria-label="Brands we stock">
      <div className="container-haat mb-5 flex items-baseline justify-between gap-4">
        <h2 className="t-h3">Brands on the shelf</h2>
        <Link to="/brands" className="text-[13px] font-semibold text-leaf-700 hover:text-leaf-900">
          All brands
        </Link>
      </div>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track group flex w-max gap-10 px-4">
          {[...BRANDS, ...BRANDS].map((b, i) => (
            <span
              key={`${b.name}-${i}`}
              className="flex h-10 shrink-0 items-center text-[18px] text-ink-3 transition-colors duration-200 hover:text-ink"
              aria-hidden={i >= BRANDS.length}
            >
              <span className={b.style}>{b.name}</span>
            </span>
          ))}
        </div>
      </div>
      <div className="container-haat mt-4 flex flex-wrap items-center gap-x-2 gap-y-1">
        <p className="text-[12px] text-ink-3">
          Wordmarks shown are text placeholders for the brand logos to come.
        </p>
        <DemoMark>Brand logos</DemoMark>
      </div>
    </section>
  )
}

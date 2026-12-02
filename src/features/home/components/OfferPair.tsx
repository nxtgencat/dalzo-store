import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/motion/Reveal'
import { Sticker } from '@/ui/Sticker'
import { Placeholder } from '@/ui/Placeholder'

const COUPON_ROWS = [
  { label: 'Subtotal', value: '₹640' },
  { label: 'Coupon FRESH10', value: '− ₹64', green: true },
  { label: 'Delivery', value: 'Free', green: true },
  { label: 'Handling', value: '₹9' },
]

export function OfferPair() {
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="offers-heading">
      <div className="mb-5 flex items-end justify-between gap-4 md:mb-6">
        <div>
          <h2 id="offers-heading" className="t-h2">
            This week’s offers
          </h2>
          <p className="t-small mt-1 text-ink-2">Two coupons, printed on the receipt, no code-hunting.</p>
        </div>
        <Link to="/offers" className="shrink-0 pb-1 text-[13px] font-semibold text-leaf-700 hover:text-leaf-900">
          All offers
        </Link>
      </div>

      <Reveal className="grid gap-3 md:grid-cols-[1.12fr_0.88fr] md:gap-4">
        <Link
          to="/offers"
          className="group relative flex min-h-[248px] flex-col justify-between overflow-hidden rounded-card bg-turmeric-500 p-5 text-ink transition-transform duration-200 ease-haat hover:-translate-y-0.5 md:min-h-[292px] md:p-7"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[13px] font-bold">First shop</p>
              <p className="mt-2 font-display text-[64px] leading-[0.85] font-extrabold tracking-[-0.05em] md:text-[88px]">
                20%
              </p>
              <p className="mt-1 max-w-[24ch] text-[13px] font-semibold">
                off fresh produce on your first order over ₹499
              </p>
            </div>
            <Sticker tone="leaf" className="shrink-0 text-[12px]">
              FRESH10
            </Sticker>
          </div>

          <div className="mt-4 rounded-[10px] bg-paper/85 p-2.5 text-[12px] shadow-[0_1px_2px_rgb(20_32_26/0.12)]">
            <p className="flex items-center justify-between border-b border-dashed border-ink/20 pb-1 font-bold">
              <span>Basket after FRESH10</span>
              <span className="tnum">₹585</span>
            </p>
            {COUPON_ROWS.map((r) => (
              <p key={r.label} className="mt-1 flex items-center justify-between text-ink-2">
                <span>{r.label}</span>
                <span className={`tnum font-semibold ${r.green ? 'text-leaf-700' : ''}`}>{r.value}</span>
              </p>
            ))}
          </div>

          <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold">
            Shop fresh
            <ArrowRight size={15} strokeWidth={2.2} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>

        <Link
          to="/c/staples-grains"
          className="group relative flex min-h-[248px] flex-col justify-between overflow-hidden rounded-card bg-leaf-900 p-5 text-paper transition-transform duration-200 ease-haat hover:-translate-y-0.5 md:min-h-[292px] md:p-7"
        >
          <div>
            <p className="text-[13px] font-bold text-turmeric-200">Pantry run</p>
            <p className="mt-2 font-display text-[64px] leading-[0.85] font-extrabold tracking-[-0.05em] text-paper md:text-[88px]">
              12<span className="text-[40px] md:text-[48px]">kg</span>
            </p>
            <p className="mt-1 max-w-[26ch] text-[13px] font-semibold text-leaf-200">
              of staples in one basket: atta, rice, dal and oil
            </p>
          </div>
          <div className="mt-4 grid grid-cols-4 gap-1">
            <Placeholder tone="pantry" shape="grain" className="!rounded-[8px]" compact />
            <Placeholder tone="pantry" shape="grain" className="!rounded-[8px]" compact />
            <Placeholder tone="spice" shape="jar" className="!rounded-[8px]" compact />
            <Placeholder tone="fruit" shape="bottle" className="!rounded-[8px]" compact />
          </div>
          <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-turmeric-200">
            Fill the shelf
            <ArrowRight size={15} strokeWidth={2.2} className="transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </Link>
      </Reveal>
    </section>
  )
}

const NEEDS = [
  { label: 'Quick dinners', meta: '18', href: '/search?q=quick%20dinner', bg: 'bg-tint-veg', accent: 'text-leaf-700' },
  { label: 'Healthy snacks', meta: '12', href: '/search?q=healthy%20snacks', bg: 'bg-tint-organic', accent: 'text-leaf-700' },
  { label: 'Weekly staples', meta: '22', href: '/search?q=weekly%20staples', bg: 'bg-tint-pantry', accent: 'text-ink-2' },
  { label: 'Baby', meta: '9', href: '/search?q=baby', bg: 'bg-tint-baby', accent: 'text-beet-600' },
  { label: 'Organic', meta: '8', href: '/c/organic', bg: 'bg-tint-organic', accent: 'text-leaf-700' },
  { label: 'Party', meta: '14', href: '/search?q=party', bg: 'bg-tint-spice', accent: 'text-chilli-600' },
] as const

export function ShopByNeed() {
  return (
    <section className="container-haat py-8 md:py-12" aria-labelledby="needs-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 id="needs-heading" className="t-h2">
            Shop by need
          </h2>
          <p className="t-small mt-1 text-ink-2">Skip the aisles. Start with the plan.</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {NEEDS.map((n) => (
          <Link
            key={n.label}
            to={n.href}
            className={`group flex min-h-[132px] flex-col justify-between rounded-inner p-4 transition-[transform,box-shadow] duration-200 ease-haat hover:-translate-y-0.5 hover:shadow-card ${n.bg}`}
          >
            <span className="font-display text-[17px] leading-tight font-bold text-ink">{n.label}</span>
            <span className="flex items-baseline gap-1.5">
              <span className={`tnum font-display text-[28px] leading-none font-extrabold ${n.accent}`}>{n.meta}</span>
              <span className="text-[12px] font-medium text-ink-2">items</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

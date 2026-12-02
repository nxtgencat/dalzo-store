import { Link } from 'react-router'
import { Plus } from 'lucide-react'
import { toast } from 'sonner'
import { useCart } from '@/state/cart'
import { useUi } from '@/state/ui'

const LINKS = [
  {
    title: 'Shop',
    items: [
      ['All categories', '/categories'],
      ['Offers', '/offers'],
      ['Fresh today', '/c/vegetables'],
      ['Organic', '/c/organic'],
    ],
  },
  {
    title: 'Help',
    items: [
      ['Delivery', '/delivery'],
      ['Returns and refunds', '/returns'],
      ['FAQ', '/faq'],
      ['Contact', '/contact'],
    ],
  },
  {
    title: 'Company',
    items: [
      ['About Haat', '/about'],
      ['Terms', '/terms'],
      ['Privacy', '/privacy'],
    ],
  },
]

export function Footer() {
  const openCart = useUi((s) => s.openCart)
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0))
  return (
    <footer className="mt-16 bg-leaf-900 text-paper md:mt-24">
      <div className="container-haat py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Link to="/" className="inline-flex items-baseline gap-1.5" aria-label="Haat home">
              <span className="font-display text-[40px] leading-none font-extrabold tracking-[-0.045em] lowercase">
                haat
              </span>
              <span className="mb-1.5 size-2 rounded-full bg-turmeric-500" aria-hidden="true" />
            </Link>
            <p className="mt-3 max-w-[34ch] text-sm leading-relaxed text-leaf-200">
              The weekly market, sorted. Fresh produce and every staple, delivered in a slot you
              choose.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-8 sm:grid-cols-3" aria-label="Footer">
            {LINKS.map((group) => (
              <div key={group.title}>
                <h2 className="text-[13px] font-bold text-paper">{group.title}</h2>
                <ul className="mt-3 space-y-2">
                  {group.items.map(([label, href]) => (
                    <li key={label}>
                      <Link
                        to={href}
                        className="inline-flex min-h-8 items-center text-[13px] text-leaf-200 transition-colors duration-150 hover:text-paper"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/12 pt-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2" aria-label="Payment methods (demo)">
            {['UPI', 'Visa', 'Mastercard', 'RuPay', 'Netbanking', 'COD'].map((m) => (
              <span
                key={m}
                className="rounded-[5px] px-2 py-1 text-[12px] font-semibold text-leaf-200 ring-line-light"
              >
                {m}
              </span>
            ))}
          </div>
          <p className="text-[12px] leading-relaxed text-leaf-200">
            {brandLicence.brand} · {brandLicence.licence}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[62ch] text-[12px] leading-relaxed text-leaf-200">
            Demo store. Orders, prices, ratings and delivery promises are sample data and nothing is
            charged. {brandLicence.legal}
          </p>
          <button
            type="button"
            onClick={openCart}
            className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-leaf-200 underline decoration-1 underline-offset-4 hover:text-paper"
          >
            <Plus size={12} strokeWidth={2} aria-hidden="true" />
            Basket ({count})
          </button>
        </div>

        {import.meta.env.DEV && (
          <div className="mt-6 flex items-center gap-2 border-t border-white/12 pt-4">
            <button
              type="button"
              onClick={() => {
                localStorage.clear()
                toast('Demo data reset', { description: 'Reloading the shop with fresh fixtures.' })
                setTimeout(() => window.location.reload(), 700)
              }}
              className="text-[12px] text-leaf-200 underline decoration-1 underline-offset-4 hover:text-paper"
            >
              Reset demo data
            </button>
            <span className="text-[12px] text-leaf-200/70">dev only</span>
          </div>
        )}
      </div>
      <div className="border-t border-white/10 py-3">
        <p className="container-haat flex items-center gap-2 text-[12px] text-leaf-200/80">
          Made as a front-end demonstration. No backend is connected.
        </p>
      </div>
    </footer>
  )
}

const brandLicence = {
  brand: 'Haat Retail (demo)',
  licence: 'Licence number: add before launch',
  legal: 'All product imagery is a designed placeholder for photography to come.',
}

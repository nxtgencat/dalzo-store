import { Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { MapPin, Search, ShoppingBag, Heart, User, ChevronDown } from 'lucide-react'
import { categoriesQuery } from '@/features/catalog/queries'
import { useUi } from '@/state/ui'
import { useCart } from '@/state/cart'
import { money } from '@/lib/money'
import { computeTotals } from '@/lib/pricing'
import { useCartView } from '@/features/cart/hooks'
import { AnnouncementBar } from './AnnouncementBar'
import { Logo } from '@/ui/Logo'
import { Placeholder } from '@/ui/Placeholder'
import { useLocation } from 'react-router'

const POPULAR = [
  ['Vegetables', '/c/vegetables'],
  ['Fruits', '/c/fruits'],
  ['Dairy and Eggs', '/c/dairy-eggs'],
  ['Staples', '/c/staples-grains'],
  ['Spices', '/c/spices-masalas'],
]

export function Header() {
  const openSearch = useUi((s) => s.openSearch)
  const openCart = useUi((s) => s.openCart)
  const setLocationOpen = useUi((s) => s.setLocationOpen)
  const lines = useCart((s) => s.lines)
  const count = lines.reduce((n, l) => n + l.qty, 0)
  const { priced } = useCartView()
  const totals = computeTotals(priced)
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState<string | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const path = location.pathname
  const { data: categories = [] } = useQuery(categoriesQuery())

  useEffect(() => {
    setMenuOpen(null)
  }, [path])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(null)
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        const target = e.target as HTMLElement
        if (target.isContentEditable) return
        e.preventDefault()
        openSearch()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openSearch])

  const openMenu = (id: string) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMenuOpen(id), 120)
  }
  const closeMenu = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMenuOpen(null), 140)
  }

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-[6px]">
        <div className="container-haat flex items-center gap-3 py-3 md:gap-5">
          <Logo className="shrink-0" />

          <button
            type="button"
            onClick={() => setLocationOpen(true)}
            className="press hidden min-h-11 items-center gap-1.5 rounded-full px-2.5 text-left transition-colors duration-150 hover:bg-paper-2 lg:inline-flex"
          >
            <MapPin size={17} strokeWidth={1.6} className="text-leaf-700" aria-hidden="true" />
            <span className="whitespace-nowrap text-[12px] leading-tight">
              <span className="text-ink-3">Deliver to </span>
              <span className="font-semibold text-ink">Indiranagar 560038</span>
            </span>
            <ChevronDown size={13} strokeWidth={1.8} className="text-ink-3" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openSearch}
            className="press group hidden h-11 min-w-0 flex-1 items-center gap-2.5 rounded-full bg-paper-2 px-4 text-left text-sm text-ink-3 transition-colors duration-150 hover:bg-paper-3 md:flex lg:max-w-[560px]"
            aria-label="Search products, press slash to open"
          >
            <Search size={17} strokeWidth={1.6} aria-hidden="true" />
            <span className="truncate">Search for tomatoes, atta, paneer…</span>
            <kbd className="ml-auto hidden rounded-[4px] bg-paper px-1.5 py-0.5 text-[12px] font-semibold text-ink-3 ring-line lg:block">
              /
            </kbd>
          </button>

          <div className="ml-auto flex items-center gap-0.5">
            <button
              type="button"
              onClick={openSearch}
              className="grid size-11 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press md:hidden"
              aria-label="Search"
            >
              <Search size={20} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <Link
              to="/account/wishlist"
              className="hidden size-11 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press sm:grid"
              aria-label="Wishlist"
            >
              <Heart size={20} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <Link
              to="/account"
              className="hidden size-11 place-items-center rounded-full text-ink-2 hover:bg-paper-2 press md:grid"
              aria-label="Account"
            >
              <User size={20} strokeWidth={1.6} aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="press inline-flex h-11 items-center gap-2 rounded-full px-2.5 text-ink transition-colors duration-150 hover:bg-paper-2"
              aria-label={`Basket, ${count} items, ${money(totals.totalPaise)}`}
            >
              <span className="relative">
                <ShoppingBag size={20} strokeWidth={1.6} aria-hidden="true" />
                {count > 0 && (
                  <span className="tnum absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-chilli-600 px-1 text-[12px] font-bold text-white">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </span>
              <span className="tnum hidden text-[13px] font-bold xl:block">
                {count > 0 ? money(totals.totalPaise) : 'Basket'}
              </span>
            </button>
          </div>
        </div>

        <div className="container-haat pb-3 md:hidden">
          <button
            type="button"
            onClick={openSearch}
            className="flex h-10 w-full items-center gap-2.5 rounded-full bg-paper-2 px-4 text-left text-[13px] text-ink-3"
            aria-label="Search products"
          >
            <Search size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>Search tomatoes, atta, paneer…</span>
          </button>
        </div>

        <nav className="relative hidden border-t border-line md:block" aria-label="Categories">
          <div className="container-haat flex h-11 items-center gap-0.5 overflow-visible whitespace-nowrap lg:gap-1">
            <Link
              to="/offers"
              className="mr-1 inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2 text-[12px] font-bold text-chilli-600 hover:bg-chilli-100/60 lg:px-2.5"
            >
              Offers
            </Link>
            {POPULAR.map(([label, href], i) => (
              <div
                key={href}
                className="relative shrink-0"
                onMouseEnter={() => openMenu(categories[i]?.id ?? 'veg')}
                onMouseLeave={closeMenu}
              >
                <Link
                  to={href}
                  className="inline-flex h-8 items-center gap-1 rounded-full px-2 text-[12px] font-semibold text-ink-2 hover:bg-paper-2 lg:px-2.5"
                >
                  {label}
                  {i === 0 && <ChevronDown size={12} strokeWidth={1.8} aria-hidden="true" />}
                </Link>
                {i === 0 && categories[i] && (
                  <MegaMenu category={categories[i]} open={menuOpen === categories[i].id} />
                )}
              </div>
            ))}
            <Link
              to="/categories"
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2 text-[12px] font-semibold text-leaf-700 hover:bg-paper-2 lg:px-2.5"
            >
              All categories
            </Link>
            <span className="ml-auto hidden shrink-0 items-center gap-2 pl-3 text-[12px] font-medium text-ink-3 xl:inline-flex">
              <span className="size-1.5 rounded-full bg-leaf-500" aria-hidden="true" />
              Delivering to Indiranagar · same-day slots open
            </span>
          </div>
        </nav>
      </header>
    </>
  )
}

function MegaMenu({ category, open }: { category: { id: string; name: string; slug: string; tint: string; shape: string; tagline: string; description: string }, open: boolean }) {
  const { data: categories = [] } = useQuery(categoriesQuery())
  if (!open) return null
  return (
    <div className="absolute top-full left-0 z-50 pt-1">
      <div className="grid w-[640px] grid-cols-[1.1fr_1fr] gap-5 rounded-card bg-paper p-5 shadow-pop">
        <div>
          <p className="text-[12px] font-semibold text-ink-3">Fresh today</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-0.5">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/c/${c.slug}`}
                  className="block rounded-md px-2 py-1.5 text-[13px] font-medium text-ink-2 hover:bg-paper-2 hover:text-ink"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link
          to={`/c/${category.slug}`}
          className="group flex items-end justify-between gap-3 rounded-inner bg-paper-2 p-3.5"
        >
          <div>
            <p className="text-[12px] font-semibold text-ink-3">In season</p>
            <p className="mt-1 font-display text-lg font-bold">{category.tagline}</p>
            <p className="mt-1.5 text-[12px] leading-snug text-ink-3">{category.description}</p>
            <span className="mt-2.5 inline-block text-[12px] font-semibold text-leaf-700 group-hover:underline">
              Shop {category.name.toLowerCase()} →
            </span>
          </div>
          <Placeholder tone={category.tint as 'veg'} shape={category.shape as 'leafy'} className="size-20 shrink-0" compact />
        </Link>
      </div>
    </div>
  )
}

import { Link, useLocation } from 'react-router'
import { useUi } from '@/state/ui'
import { useCart } from '@/state/cart'
import { cn } from '@/lib/cn'

export function MobileTabBar() {
  const openCart = useUi((s) => s.openCart)
  const openSearch = useUi((s) => s.openSearch)
  const count = useCart((s) => s.lines.reduce((n, l) => n + l.qty, 0))
  const path = useLocation().pathname
  const tabs = [
    { label: 'Home', href: '/', icon: 'home' },
    { label: 'Categories', href: '/categories', icon: 'grid' },
    { label: 'Search', href: '#search', icon: 'search' },
    { label: 'Basket', href: '#cart', icon: 'bag' },
    { label: 'Account', href: '/account', icon: 'user' },
  ]
  return (
    <nav
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/97 backdrop-blur-md md:hidden"
      aria-label="Primary"
    >
      <ul className="flex h-14 items-stretch">
        {tabs.map((t) => {
          const active = path === t.href || (t.href !== '/' && path.startsWith(t.href))
          const content = (
            <>
              <span className="relative grid size-5 place-items-center">
                <TabIcon name={t.icon} active={active} />
                {t.icon === 'bag' && count > 0 && (
                  <span className="tnum absolute -top-1.5 -right-2 grid h-4 min-w-4 place-items-center rounded-full bg-chilli-600 px-1 text-[12px] font-bold text-white">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </span>
              <span className="mt-0.5 text-[12px] font-semibold">{t.label}</span>
            </>
          )
          return (
            <li key={t.label} className="flex-1">
              {t.icon === 'search' ? (
                <button type="button" onClick={openSearch} className="flex h-full w-full flex-col items-center justify-center text-ink-2">
                  {content}
                </button>
              ) : t.icon === 'bag' ? (
                <button type="button" onClick={openCart} className="flex h-full w-full flex-col items-center justify-center text-ink-2">
                  {content}
                </button>
              ) : (
                <Link
                  to={t.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn('flex h-full w-full flex-col items-center justify-center', active ? 'text-leaf-700' : 'text-ink-2')}
                >
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

function TabIcon({ name, active }: { name: string; active: boolean }) {
  const sw = active ? 2 : 1.7
  if (name === 'home') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" aria-hidden="true">
        <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-5h-6v5H5a1 1 0 0 1-1-1v-8.5Z" />
      </svg>
    )
  }
  if (name === 'grid') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.5" fill={active ? 'currentColor' : 'none'} />
        <rect x="13" y="4" width="7" height="7" rx="1.5" fill={active ? 'currentColor' : 'none'} />
        <rect x="4" y="13" width="7" height="7" rx="1.5" fill={active ? 'currentColor' : 'none'} />
        <rect x="13" y="13" width="7" height="7" rx="1.5" fill={active ? 'currentColor' : 'none'} />
      </svg>
    )
  }
  if (name === 'search') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4 4" />
      </svg>
    )
  }
  if (name === 'bag') {
    return (
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11a1 1 0 0 1-1 1H7.2a1 1 0 0 1-1-1L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
    )
  }
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.5" fill={active ? 'currentColor' : 'none'} />
      <path d="M5 20c.6-4 3-6 7-6s6.4 2 7 6" />
    </svg>
  )
}

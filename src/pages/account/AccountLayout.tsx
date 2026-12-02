import { Link, Outlet, useLocation } from 'react-router'
import { useAuth } from '@/state/auth'
import { cn } from '@/lib/cn'
import { Home, Package, MapPin, Heart, ListChecks, User, Wallet, CreditCard, LifeBuoy, LogOut } from 'lucide-react'

const NAV = [
  { to: '/account', label: 'Overview', icon: Home, end: true },
  { to: '/account/orders', label: 'Orders', icon: Package },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/lists', label: 'Saved lists', icon: ListChecks },
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/wallet', label: 'Wallet', icon: Wallet },
  { to: '/account/payments', label: 'Payment methods', icon: CreditCard },
  { to: '/account/help', label: 'Help', icon: LifeBuoy },
]

export default function AccountLayout() {
  const path = useLocation().pathname
  const user = useAuth((s) => s.user)
  const signOut = useAuth((s) => s.signOut)

  return (
    <div className="container-haat py-6 pb-28 md:py-8 lg:pb-8">
      <div className="grid min-w-0 gap-6 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10">
        <aside className="min-w-0">
          <div className="rounded-card bg-leaf-900 p-4 text-paper">
            <p className="text-[12px] font-semibold text-leaf-200">Signed in as</p>
            <p className="mt-0.5 font-display text-[17px] font-bold">{user?.name ?? 'Guest'}</p>
            <p className="tnum text-[12px] text-leaf-200">{user?.phone ? `+91 ${user.phone}` : 'Demo session'}</p>
            {!user && (
              <Link to="/login" className="mt-2 inline-block text-[12px] font-semibold text-turmeric-200 underline underline-offset-2">
                Sign in
              </Link>
            )}
          </div>
          <nav className="mt-3 hidden lg:block" aria-label="Account">
            <ul className="space-y-0.5">
              {NAV.map((item) => {
                const active = item.end ? path === item.to : path.startsWith(item.to)
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-10 items-center gap-2.5 rounded-inner px-2.5 text-[13px] font-medium transition-colors duration-150',
                        active ? 'bg-paper-2 font-semibold text-ink' : 'text-ink-2 hover:bg-paper-2/70 hover:text-ink',
                      )}
                    >
                      <item.icon size={15} strokeWidth={1.7} aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
            {user && (
              <button
                type="button"
                onClick={signOut}
                className="mt-2 flex min-h-10 w-full items-center gap-2.5 rounded-inner px-2.5 text-[13px] font-medium text-ink-3 hover:bg-paper-2/70"
              >
                <LogOut size={15} strokeWidth={1.7} aria-hidden="true" />
                Sign out
              </button>
            )}
          </nav>
          <div className="mt-3 min-w-0 overflow-x-auto lg:hidden">
            <ul className="rail gap-1.5">
              {NAV.map((item) => {
                const active = item.end ? path === item.to : path.startsWith(item.to)
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={cn(
                        'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold',
                        active ? 'bg-ink text-paper' : 'bg-paper text-ink-2 ring-line',
                      )}
                    >
                      <item.icon size={12} strokeWidth={2} aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </aside>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

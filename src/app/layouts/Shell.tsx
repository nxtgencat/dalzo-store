import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import { Header } from '@/features/home/components/Header'
import { Footer } from '@/features/home/components/Footer'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { SearchOverlay } from '@/features/search/components/SearchOverlay'
import { LocationSheet } from '@/features/home/components/LocationSheet'
import { ToastHost } from '@/ui/Toast'
import { OfflineBanner } from './OfflineBanner'

export function Shell() {
  const { pathname } = useLocation()
  const hideTabs = pathname.startsWith('/checkout') || pathname.startsWith('/login')

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-ctl focus:bg-leaf-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>
      <OfflineBanner />
      <Header />
      <main id="main" className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />
      {!hideTabs && <MobileTabBarLazy />}
      <CartDrawer />
      <SearchOverlay />
      <LocationSheet />
      <ToastHost />
      <ScrollRestoration />
    </div>
  )
}

function MobileTabBarLazy() {
  const [Comp, setComp] = useState<null | React.ComponentType>(null)
  useEffect(() => {
    import('@/features/home/components/MobileTabBar').then((m) => setComp(() => m.MobileTabBar))
  }, [])
  return Comp ? <Comp /> : null
}

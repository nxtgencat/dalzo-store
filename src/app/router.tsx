import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Shell } from './layouts/Shell'
import { HomePage } from '@/pages/HomePage'
import { RouteError } from '@/pages/RouteError'
import { NotFoundPage } from '@/pages/NotFoundPage'

const CategoriesPage = lazy(() => import('@/pages/CategoriesPage'))
const OffersPage = lazy(() => import('@/pages/OffersPage'))
const CategoryPage = lazy(() => import('@/pages/CategoryPage'))
const SearchPage = lazy(() => import('@/pages/SearchPage'))
const ProductPage = lazy(() => import('@/pages/ProductPage'))
const CartPage = lazy(() => import('@/pages/CartPage'))
const CheckoutPage = lazy(() => import('@/pages/CheckoutPage'))
const OrderPage = lazy(() => import('@/pages/OrderPage'))
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const AccountLayout = lazy(() => import('@/pages/account/AccountLayout'))
const AccountOverview = lazy(() => import('@/pages/account/AccountOverview'))
const AccountOrders = lazy(() => import('@/pages/account/AccountOrders'))
const AccountOrderDetail = lazy(() => import('@/pages/account/AccountOrderDetail'))
const AccountAddresses = lazy(() => import('@/pages/account/AccountAddresses'))
const AccountWishlist = lazy(() => import('@/pages/account/AccountWishlist'))
const AccountLists = lazy(() => import('@/pages/account/AccountLists'))
const AccountProfile = lazy(() => import('@/pages/account/AccountProfile'))
const AccountWallet = lazy(() => import('@/pages/account/AccountWallet'))
const AccountPayments = lazy(() => import('@/pages/account/AccountPayments'))
const AccountHelp = lazy(() => import('@/pages/account/AccountHelp'))
const StaticPage = lazy(() => import('@/pages/StaticPage'))

function Page({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageFallback />}>{children}</Suspense>
}

function PageFallback() {
  return (
    <div className="container-haat py-16" aria-busy="true" aria-live="polite">
      <div className="h-8 w-52 animate-pulse rounded-full bg-paper-2" />
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="h-56 animate-pulse rounded-card bg-paper-2" />
        ))}
      </div>
    </div>
  )
}

const router = createBrowserRouter([
  {
    element: <Shell />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'categories', element: <Page><CategoriesPage /></Page> },
      { path: 'offers', element: <Page><OffersPage /></Page> },
      { path: 'c/:slug', element: <Page><CategoryPage /></Page> },
      { path: 'search', element: <Page><SearchPage /></Page> },
      { path: 'p/:slug', element: <Page><ProductPage /></Page> },
      { path: 'cart', element: <Page><CartPage /></Page> },
      { path: 'checkout', element: <Page><CheckoutPage /></Page> },
      { path: 'order/:id', element: <Page><OrderPage /></Page> },
      { path: 'brands', element: <Page><StaticPage /></Page> },
      {
        path: 'account',
        element: <Page><AccountLayout /></Page>,
        children: [
          { index: true, element: <Page><AccountOverview /></Page> },
          { path: 'orders', element: <Page><AccountOrders /></Page> },
          { path: 'orders/:id', element: <Page><AccountOrderDetail /></Page> },
          { path: 'addresses', element: <Page><AccountAddresses /></Page> },
          { path: 'wishlist', element: <Page><AccountWishlist /></Page> },
          { path: 'lists', element: <Page><AccountLists /></Page> },
          { path: 'profile', element: <Page><AccountProfile /></Page> },
          { path: 'wallet', element: <Page><AccountWallet /></Page> },
          { path: 'payments', element: <Page><AccountPayments /></Page> },
          { path: 'help', element: <Page><AccountHelp /></Page> },
        ],
      },
      { path: ':page', element: <Page><StaticPage /></Page> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  { path: 'login', element: <Page><LoginPage /></Page> },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}

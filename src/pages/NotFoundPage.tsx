import { Link, useLocation } from 'react-router'
import { Button } from '@/ui/Button'
import { Placeholder } from '@/ui/Placeholder'
import { brand } from '@/data/brand'

export function NotFoundPage() {
  const path = useLocation().pathname
  return (
    <div className="container-haat py-16 md:py-24">
      <div className="mx-auto grid max-w-3xl items-center gap-10 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-[12px] font-semibold text-ink-3">{brand.name}</p>
          <h1 className="t-h1 mt-2">That aisle doesn’t exist.</h1>
          <p className="t-lead mt-3 max-w-md">
            We couldn’t find <span className="font-semibold text-ink">{path}</span>. The link may be
            old, or the page moved. The shop is still open.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button asChild>
              <Link to="/">Back to the shop</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/search">Search instead</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[13px]">
            {[
              ['Vegetables', '/c/vegetables'],
              ['Offers', '/offers'],
              ['Your orders', '/account/orders'],
            ].map(([label, href]) => (
              <Link key={href} to={href} className="font-semibold text-leaf-700 underline decoration-1 underline-offset-4">
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className="relative hidden aspect-square md:block">
          <Placeholder tone="veg" shape="leafy" className="absolute top-0 left-8 w-[62%] rotate-[-4deg]" />
          <Placeholder tone="fruit" shape="round" className="absolute right-0 bottom-6 w-[58%] rotate-[3deg]" />
        </div>
      </div>
    </div>
  )
}

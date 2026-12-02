import { Link, useRouteError } from 'react-router'
import { Button } from '@/ui/Button'
import { brand } from '@/data/brand'

export function RouteError() {
  const error = useRouteError()
  const message = error instanceof Error ? error.message : 'Something went wrong'
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-paper px-6 text-center">
      <p className="text-[12px] font-semibold text-ink-3">{brand.name}</p>
      <h1 className="t-h1 mt-2 max-w-md">This page tripped over something.</h1>
      <p className="t-lead mt-3 max-w-sm">{message}</p>
      <div className="mt-6 flex gap-2">
        <Button onClick={() => window.location.reload()}>Try again</Button>
        <Button variant="outline" asChild>
          <Link to="/">Back to the shop</Link>
        </Button>
      </div>
    </div>
  )
}

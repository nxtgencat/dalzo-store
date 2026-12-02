import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MapPin, Check, X, Search } from 'lucide-react'
import { Sheet } from '@/ui/Sheet'
import { Input } from '@/ui/Input'
import { Button } from '@/ui/Button'
import { useUi } from '@/state/ui'
import { pincodesRepository } from '@/data/repositories/pincodes'
import { popularPincodesQuery } from '@/features/home/queries'
import { brand } from '@/data/brand'
import { cn } from '@/lib/cn'

type Result =
  | { state: 'idle' }
  | { state: 'checking' }
  | { state: 'ok'; area: string; city: string; etaDays: number }
  | { state: 'error' }

export function LocationSheet() {
  const open = useUi((s) => s.locationOpen)
  const setOpen = useUi((s) => s.setLocationOpen)
  const [pincode, setPincode] = useState('')
  const [result, setResult] = useState<Result>({ state: 'idle' })
  const { data: popular = [] } = useQuery(popularPincodesQuery())

  const check = async (value: string) => {
    setPincode(value)
    if (value.length !== 6) {
      setResult({ state: 'idle' })
      return
    }
    setResult({ state: 'checking' })
    const r = await pincodesRepository.check(value)
    if (r.serviceable) {
      setResult({ state: 'ok', area: r.area!, city: r.city!, etaDays: r.etaDays! })
    } else {
      setResult({ state: 'error' })
    }
  }

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
      title="Where should we deliver?"
      description={`Check your 6-digit pincode. ${brand.slotsNote}.`}
    >
      <div className="space-y-4">
        <div className="relative">
          <MapPin
            size={18}
            strokeWidth={1.7}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3"
            aria-hidden="true"
          />
          <Input
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            value={pincode}
            onChange={(e) => check(e.target.value.replace(/\D/g, '').slice(0, 6))}
            placeholder="Pincode, e.g. 560038"
            aria-label="Pincode"
            className="pl-10"
            invalid={result.state === 'error'}
          />
        </div>

        {result.state === 'checking' && <p className="text-[13px] text-ink-3">Checking serviceability…</p>}

        {result.state === 'ok' && (
          <div className="flex items-start gap-3 rounded-inner bg-leaf-100 p-3.5" role="status">
            <Check size={17} strokeWidth={2.2} className="mt-0.5 shrink-0 text-leaf-700" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-leaf-900">
                {result.area}, {result.city}
              </p>
              <p className="mt-0.5 text-[13px] text-leaf-700">
                {result.etaDays === 0
                  ? 'Same-day slots available today.'
                  : 'Next-day slots available.'}
              </p>
            </div>
            <button type="button" onClick={() => setResult({ state: 'idle' })} className="ml-auto text-leaf-700" aria-label="Check another pincode">
              <X size={15} strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        )}

        {result.state === 'error' && (
          <div className="rounded-inner bg-chilli-100 p-3.5" role="alert">
            <p className="text-sm font-semibold text-chilli-600">We don’t deliver to {pincode} yet.</p>
            <p className="mt-0.5 text-[13px] text-ink-2">
              We’re adding new pincodes every month. Try one nearby:
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['560038', '560034', '560041'].map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => check(p)}
                  className="tnum press rounded-full bg-paper px-3 py-1.5 text-[12px] font-semibold text-ink ring-line"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <p className="text-[12px] font-semibold text-ink-3">Popular in Bengaluru</p>
          <ul className="mt-2 grid gap-1">
            {popular.map((p) => (
              <li key={p.pincode}>
                <button
                  type="button"
                  onClick={() => check(p.pincode)}
                  className={cn(
                    'flex w-full min-h-11 items-center justify-between rounded-lg px-3 py-2 text-left text-[13px] hover:bg-paper-2',
                    pincode === p.pincode && 'bg-paper-2',
                  )}
                >
                  <span className="font-medium text-ink">{p.area}</span>
                  <span className="tnum text-ink-3">{p.pincode}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {result.state === 'ok' && (
          <Button block size="lg" onClick={() => setOpen(false)}>
            Deliver here
          </Button>
        )}
        <p className="flex items-center gap-1.5 text-[12px] text-ink-3">
          <Search size={11} strokeWidth={1.6} aria-hidden="true" />
          Demo serviceability list: 15 pincodes in Bengaluru.
        </p>
      </div>
    </Sheet>
  )
}

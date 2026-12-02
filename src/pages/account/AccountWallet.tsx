import { useQuery } from '@tanstack/react-query'
import { Wallet as WalletIcon, Plus, ArrowDownLeft } from 'lucide-react'
import { userQuery } from '@/features/home/queries'
import { Skeleton } from '@/ui/Skeleton'
import { money } from '@/lib/money'
import { DemoMark } from '@/ui/DemoMark'
import { Button } from '@/ui/Button'
import { toast } from 'sonner'

const TXNS = [
  { id: 't1', label: 'Welcome credit', note: 'Added when you joined', paise: 50000, when: '21 Nov 2026', in: true },
  { id: 't2', label: 'Order HT20261024', note: 'Paid with wallet', paise: 128000, when: '29 Nov 2026', in: false },
]

export default function AccountWallet() {
  const { data: user, isPending } = useQuery(userQuery())
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div className="flex items-center gap-2">
          <h1 className="t-h2">Wallet</h1>
          <DemoMark />
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <div className="rounded-card bg-leaf-900 p-5 text-paper">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-leaf-200">
            <WalletIcon size={13} strokeWidth={1.8} aria-hidden="true" />
            Balance
          </p>
          {isPending ? (
            <Skeleton className="mt-2 h-9 w-32 bg-white/10" />
          ) : (
            <p className="tnum mt-1 font-display text-4xl font-extrabold tracking-tight">{money(user?.walletPaise ?? 0)}</p>
          )}
          <p className="mt-2 text-[12px] text-leaf-200">Demo credits. Not real money.</p>
          <Button
            size="sm"
            variant="turmeric"
            className="mt-4"
            onClick={() => toast('Top-ups are disabled in the demo')}
          >
            <Plus size={13} strokeWidth={2.4} aria-hidden="true" />
            Add money
          </Button>
        </div>
        <div className="rounded-card bg-paper-2/60 p-5">
          <p className="text-[12px] font-semibold text-ink-3">How it works</p>
          <p className="mt-1 text-[12px] leading-relaxed text-ink-2">
            Refunds from returned orders land here within 24 hours, and wallet credit can be applied at
            checkout. In this prototype the balance is fixed demo data.
          </p>
        </div>
      </div>

      <section className="mt-6" aria-labelledby="txn-heading">
        <h2 id="txn-heading" className="text-[13px] font-bold">
          Transactions
        </h2>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {TXNS.map((t) => (
            <li key={t.id} className="flex items-center gap-3 py-3">
              <span className={`grid size-8 shrink-0 place-items-center rounded-full ${t.in ? 'bg-leaf-100 text-leaf-700' : 'bg-paper-2 text-ink-3'}`}>
                <ArrowDownLeft size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-semibold">{t.label}</p>
                <p className="text-[12px] text-ink-3">
                  {t.when} · {t.note}
                </p>
              </div>
              <span className={`tnum text-[12px] font-bold ${t.in ? 'text-leaf-700' : 'text-ink'}`}>
                {t.in ? '+' : '−'}
                {money(t.paise)}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

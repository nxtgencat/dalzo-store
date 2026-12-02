import { useState } from 'react'
import { CreditCard, Smartphone, ShieldCheck, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/ui/Button'
import { Dialog } from '@/ui/Dialog'
import { Input } from '@/ui/Input'
import { Field } from '@/ui/Field'
import { DemoMark } from '@/ui/DemoMark'
import { EmptyState } from '@/ui/EmptyState'

type Method = { id: string; kind: 'upi' | 'card'; label: string; detail: string }

const SEED: Method[] = [{ id: 'm1', kind: 'upi', label: 'UPI', detail: 'ananya@okhdfcbank' }]

export default function AccountPayments() {
  const [methods, setMethods] = useState<Method[]>(SEED)
  const [open, setOpen] = useState(false)
  const [vpa, setVpa] = useState('')

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <div className="flex items-center gap-2">
          <h1 className="t-h2">Payment methods</h1>
          <DemoMark />
        </div>
        <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
          <Plus size={13} strokeWidth={2.4} aria-hidden="true" />
          Add UPI
        </Button>
      </div>

      <div className="mt-4 space-y-2">
        {methods.map((m) => (
          <article key={m.id} className="flex items-center gap-3 rounded-card bg-paper p-3.5 shadow-card">
            <span className="grid size-9 place-items-center rounded-full bg-paper-2 text-ink-2">
              {m.kind === 'upi' ? <Smartphone size={16} strokeWidth={1.8} aria-hidden="true" /> : <CreditCard size={16} strokeWidth={1.8} aria-hidden="true" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[12px] font-semibold">{m.label}</p>
              <p className="text-[12px] text-ink-3">{m.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setMethods((ms) => ms.filter((x) => x.id !== m.id))
                toast('Payment method removed')
              }}
              className="text-[12px] font-semibold text-ink-3 underline underline-offset-2 hover:text-chilli-600"
            >
              Remove
            </button>
          </article>
        ))}
        {!methods.length && (
          <EmptyState
            title="No saved methods"
            body="Add a UPI ID, or pay fresh at checkout each time."
            action={<Button onClick={() => setOpen(true)}>Add UPI</Button>}
            compact
          />
        )}
      </div>

      <div className="mt-4 flex items-start gap-2 rounded-inner bg-paper-2/60 p-3">
        <ShieldCheck size={15} strokeWidth={1.7} className="mt-0.5 shrink-0 text-leaf-700" aria-hidden="true" />
        <p className="text-[12px] leading-relaxed text-ink-2">
          Card numbers are never stored in this demo. UPI IDs are kept on this device only. A real
          build stores a token from the payment provider, not card data.
        </p>
      </div>

      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Add a UPI ID"
        description="Demo only. No bank is contacted."
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!/^[\w.-]{2,}@[a-z]{2,}$/i.test(vpa)) {
                  toast('That UPI ID looks wrong')
                  return
                }
                setMethods((ms) => [...ms, { id: `m-${Date.now()}`, kind: 'upi', label: 'UPI', detail: vpa }])
                setVpa('')
                setOpen(false)
                toast('UPI ID saved')
              }}
            >
              Save
            </Button>
          </>
        }
      >
        <Field label="UPI ID" htmlFor="pm-vpa">
          <Input id="pm-vpa" value={vpa} onChange={(e) => setVpa(e.target.value)} placeholder="name@bank" />
        </Field>
      </Dialog>
    </div>
  )
}

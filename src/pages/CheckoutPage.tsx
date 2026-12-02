import { useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router'
import { ChevronDown, Check, AlertCircle, ShieldCheck, Banknote } from 'lucide-react'
import { toast } from 'sonner'
import { useCartView } from '@/features/cart/hooks'
import { useCart } from '@/state/cart'
import { useCheckout } from '@/state/checkout'
import { useAuth } from '@/state/auth'
import { useUi } from '@/state/ui'
import { addressesQuery } from '@/features/account/queries'
import { couponQuery, slotsQuery } from '@/features/checkout/queries'
import { addressesRepository } from '@/data/repositories/users'
import { ordersRepository } from '@/data/repositories/orders'
import { paymentsRepository } from '@/data/repositories/payments'
import { pincodesRepository } from '@/data/repositories/pincodes'
import { computeTotals } from '@/lib/pricing'
import { money } from '@/lib/money'
import { formatAddress } from '@/lib/format'
import { brand } from '@/data/brand'
import { addressSchemaForm, contactSchema, cardSchema, upiSchema } from '@/features/checkout/schemas'
import type { AddressValues, CardValues, ContactValues } from '@/features/checkout/schemas'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Field } from '@/ui/Field'
import { Sheet } from '@/ui/Sheet'
import { Receipt } from '@/ui/Receipt'
import { EmptyState } from '@/ui/EmptyState'
import { cn } from '@/lib/cn'
import { announce } from '@/lib/a11y'
import { z } from 'zod'
import type { Address, OrderDraft, Slot } from '@/data/schemas'

const BANKS = ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra']

export default function CheckoutPage() {
  const { lines, priced, loading } = useCartView()
  const step = useCheckout((s) => s.step)
  const setStep = useCheckout((s) => s.setStep)
  const back = useCheckout((s) => s.back)
  const reset = useCheckout((s) => s.reset)
  const couponCode = useCheckout((s) => s.couponCode)
  const substitution = useCheckout((s) => s.substitution)
  const paymentMethod = useCheckout((s) => s.paymentMethod)
  const clientKey = useCheckout((s) => s.clientKey)
  const contact = useCheckout((s) => s.contact)
  const setContact = useCheckout((s) => s.setContact)
  const addressId = useCheckout((s) => s.addressId)
  const setAddressId = useCheckout((s) => s.setAddressId)
  const slotId = useCheckout((s) => s.slotId)
  const setSlotId = useCheckout((s) => s.setSlotId)
  const clearCart = useCart((s) => s.clear)
  const user = useAuth((s) => s.user)
  const navigate = useNavigate()
  const openLocation = useUi((s) => s.setLocationOpen)

  const { data: addresses = [], isPending: addrLoading } = useQuery(addressesQuery())
  const { data: slots = [] } = useQuery(slotsQuery())
  const { data: coupon } = useQuery({ ...couponQuery(couponCode ?? ''), enabled: Boolean(couponCode) })
  const { data: account } = useQuery({ queryKey: ['user'], queryFn: () => import('@/data/repositories/users').then((m) => m.usersRepository.getUser()) })

  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null)
  const [paymentDetail, setPaymentDetail] = useState<{ label: string; detail?: string } | null>(null)
  const [processing, setProcessing] = useState(false)
  const [failure, setFailure] = useState<string | null>(null)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const errorRef = useRef<HTMLDivElement>(null)
  const [errorSummary, setErrorSummary] = useState<string[]>([])
  const [addressSheet, setAddressSheet] = useState(false)

  const chosenAddress = addresses.find((a) => a.id === addressId) ?? addresses.find((a) => a.isDefault) ?? addresses[0]
  const slot = selectedSlot ?? slots.find((s) => s.id === slotId) ?? null
  const totals = computeTotals(priced, { coupon: coupon ?? undefined, paymentMethod })

  const contactForm = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: contact?.name ?? '', phone: contact?.phone ?? '', email: contact?.email ?? '' },
    mode: 'onSubmit',
  })

  useEffect(() => {
    if (account && !contact && !contactForm.formState.isDirty) {
      contactForm.reset({ name: account.name, phone: account.phone, email: account.email })
    }
  }, [account, contact, contactForm])

  if (!loading && !lines.length && !orderPlaced) {
    return (
      <div className="container-haat py-14">
        <EmptyState
          title="There’s nothing to check out"
          body="Your basket is empty. Add a few things and come back."
          action={
            <Button asChild>
              <Link to="/c/vegetables">Start shopping</Link>
            </Button>
          }
        />
      </div>
    )
  }

  const goAddress = async () => {
    const ok = await contactForm.trigger()
    if (!ok) {
      setErrorSummary(Object.values(contactForm.formState.errors).map((e) => e?.message ?? '').filter(Boolean))
      focusSummary()
      return
    }
    const values = contactForm.getValues()
    setContact(values)
    setErrorSummary([])
    setStep(1)
  }

  const goSlot = () => {
    if (!chosenAddress) {
      setErrorSummary(['Choose a delivery address.'])
      focusSummary()
      return
    }
    if (!chosenAddress.pincode.match(/^\d{6}$/)) {
      setErrorSummary(['The delivery pincode needs 6 digits.'])
      focusSummary()
      return
    }
    setAddressId(chosenAddress.id)
    setErrorSummary([])
    setStep(2)
  }

  const goPayment = () => {
    if (!slot) {
      setErrorSummary(['Choose a delivery slot.'])
      focusSummary()
      return
    }
    setSlotId(slot.id)
    setErrorSummary([])
    setStep(3)
  }

  const goReview = (confirmed?: { label: string; detail?: string }) => {
    const payment = confirmed ?? paymentDetail
    if (paymentMethod !== 'cod' && !payment) {
      setErrorSummary(['Confirm the payment method before review.'])
      focusSummary()
      return
    }
    setErrorSummary([])
    setStep(4)
  }

  const focusSummary = () => {
    window.setTimeout(() => {
      errorRef.current?.focus()
      errorRef.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    }, 30)
  }

  const placeOrder = async () => {
    if (processing || orderPlaced) return
    if (!contact || !chosenAddress || !slot) {
      setErrorSummary(['Some details are missing. Go back and complete each step.'])
      focusSummary()
      return
    }
    setProcessing(true)
    setFailure(null)

    const result = await paymentsRepository.pay(
      { method: paymentMethod, ...(paymentDetail?.detail ? { vpa: paymentDetail.detail } : {}) },
      { totals },
    ).catch(() => null)

    if (!result || !result.ok) {
      setProcessing(false)
      setFailure(result?.ok === false ? result.message : 'The payment could not be completed.')
      return
    }

    const draft: OrderDraft = {
      items: lines.map((l) => ({
        productId: l.productId,
        variantId: l.variantId,
        qty: l.qty,
        pricePaise: l.pricePaise,
        mrpPaise: l.mrpPaise,
      })),
      contact,
      address: chosenAddress,
      slot: { date: slot.date, dateLabel: slot.dateLabel, window: slot.window },
      payment: {
        method: paymentMethod,
        label: result.label,
        detail: paymentDetail?.detail,
      },
      substitution,
      couponCode: couponCode ?? undefined,
      totals: computeTotals(priced, { coupon: coupon ?? undefined, paymentMethod }),
      userId: user?.phone,
    }

    try {
      const order = await ordersRepository.placeOrder(draft, clientKey)
      setOrderPlaced(true)
      clearCart()
      reset()
      announce('Order placed')
      navigate(`/order/${order.id}`)
    } catch {
      setProcessing(false)
      setFailure('The order could not be confirmed. Your basket is safe. Try once more.')
      toast('Order failed', { description: 'Nothing was charged.' })
    }
  }

  const canSubmit = Boolean(contact && chosenAddress && slot) && !processing

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-5 pb-32 md:px-6 md:py-8 lg:pb-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-[12px] font-semibold text-ink-3">{brand.name} checkout</p>
          <h1 className="t-h2 mt-0.5">Five steps, one page</h1>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-ink-2">
          <ShieldCheck size={15} strokeWidth={1.6} className="text-leaf-700" aria-hidden="true" />
          Demo checkout. No card is charged and nothing is stored.
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-10">
        <div>
          {errorSummary.length > 0 && (
            <div
              ref={errorRef}
              tabIndex={-1}
              role="alert"
              className="mb-4 rounded-inner bg-chilli-100 p-3.5 outline-none"
            >
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-chilli-600">
                <AlertCircle size={14} strokeWidth={2} aria-hidden="true" />
                Check these before continuing
              </p>
              <ul className="mt-1 list-inside list-disc text-[12px] text-ink-2">
                {errorSummary.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          )}

          <ol className="space-y-2.5">
            <StepBlock index={0} step={step} title="Contact" summary={contact ? `${contact.name} · ${contact.phone}` : undefined}>
              <ContactStep form={contactForm} onContinue={goAddress} onEdit={() => setStep(0)} />
            </StepBlock>

            <StepBlock
              index={1}
              step={step}
              title="Delivery address"
              summary={chosenAddress ? `${chosenAddress.label} · ${chosenAddress.line1}` : undefined}
            >
              <div className="space-y-3">
                {addrLoading ? (
                  <p className="text-[12px] text-ink-3">Loading saved addresses…</p>
                ) : addresses.length ? (
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {addresses.map((a) => (
                      <li key={a.id}>
                        <button
                          type="button"
                          onClick={() => setAddressId(a.id)}
                          aria-pressed={chosenAddress?.id === a.id}
                          className={cn(
                            'flex h-full w-full flex-col rounded-inner p-3 text-left transition-[box-shadow,background-color] duration-150',
                            chosenAddress?.id === a.id
                              ? 'bg-leaf-100 shadow-[inset_0_0_0_1.5px_var(--color-leaf-700)]'
                              : 'bg-paper ring-line hover:bg-paper-2',
                          )}
                        >
                          <span className="flex items-center justify-between gap-2 text-[12px] font-bold">
                            {a.label}
                            {a.isDefault && <span className="text-[12px] font-semibold text-leaf-700">Default</span>}
                          </span>
                          <span className="mt-1 text-[12px] leading-snug text-ink-2">{a.name}</span>
                          <span className="mt-0.5 text-[12px] leading-snug text-ink-3">{formatAddress(a)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[12px] text-ink-3">No saved addresses yet. Add one below.</p>
                )}

                <Button variant="outline" size="sm" onClick={() => setAddressSheet(true)}>
                  Add another address
                </Button>

                <ServiceabilityCheck pincode={chosenAddress?.pincode} onCheckPincode={() => openLocation(true)} />

                {contactForm.formState.isSubmitSuccessful || step !== 1 ? null : null}
                <Button size="md" onClick={goSlot} className="mt-1">
                  Continue to slot
                </Button>
              </div>
            </StepBlock>

            <StepBlock index={2} step={step} title="Delivery slot" summary={slot ? `${slot.dayLabel}, ${slot.dateLabel} · ${slot.window}` : undefined}>
              <SlotPicker
                slots={slots}
                selected={slot}
                onSelect={(s) => {
                  setSelectedSlot(s)
                  setSlotId(s.id)
                }}
                onContinue={goPayment}
              />
            </StepBlock>

            <StepBlock
              index={3}
              step={step}
              title="Payment"
              summary={paymentDetail ? paymentDetail.label : paymentMethod === 'cod' ? 'Cash on delivery' : undefined}
            >
              <PaymentStep
                method={paymentMethod}
                setMethod={useCheckout.getState().setPaymentMethod}
                detail={paymentDetail}
                setDetail={setPaymentDetail}
                total={totals.totalPaise}
                onContinue={goReview}
              />
            </StepBlock>

            <StepBlock index={4} step={step} title="Review and place" summary={undefined}>
              <ReviewStep
                contact={contact}
                address={chosenAddress}
                slot={slot}
                payment={paymentDetail}
                substitution={substitution}
                onPlace={placeOrder}
                processing={processing}
                failure={failure}
                canSubmit={canSubmit}
                lines={lines}
                totals={totals}
              />
            </StepBlock>
          </ol>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-[100px]">
            <Receipt
              title={`${lines.length} ${lines.length === 1 ? 'line' : 'lines'} in this order`}
              rows={[
                { label: 'Item total', value: money(totals.mrpTotalPaise), muted: true },
                { label: 'Price discount', value: `− ${money(totals.savingsPaise)}` },
                ...(totals.couponDiscountPaise
                  ? [{ label: `Coupon ${totals.couponCode}`, value: `− ${money(totals.couponDiscountPaise)}` }]
                  : []),
                { label: 'Delivery', value: totals.deliveryFeePaise === 0 ? 'Free' : money(totals.deliveryFeePaise), free: totals.deliveryFeePaise === 0 },
                { label: 'Handling', value: money(totals.handlingFeePaise) },
                ...(totals.codFeePaise ? [{ label: 'COD fee', value: money(totals.codFeePaise) }] : []),
              ]}
              total={{ label: 'To pay', valuePaise: totals.totalPaise }}
              savings={totals.savingsPaise + totals.couponDiscountPaise}
              note={brand.gstNote}
            />
            <div className="mt-3 space-y-2">
              {step === 4 ? (
                <>
                  <Button block size="lg" onClick={placeOrder} disabled={!canSubmit} className="min-h-12">
                    {processing ? 'Placing order…' : `Place order · ${money(totals.totalPaise)}`}
                  </Button>
                  <p className="text-center text-[12px] text-ink-3">
                    By placing the order you agree to the demo terms.
                  </p>
                </>
              ) : (
                <p className="rounded-inner bg-paper-2/60 px-3 py-2.5 text-[12px] leading-relaxed text-ink-2">
                  Complete each step on the left. Your total updates as you go.
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/97 px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="tnum text-[15px] font-extrabold">{money(totals.totalPaise)}</p>
            <p className="text-[12px] text-ink-3">{totals.couponDiscountPaise ? `Coupon ${totals.couponCode} applied` : `${lines.length} lines`}</p>
          </div>
          <Button
            size="lg"
            onClick={() => (step === 0 ? goAddress() : step === 1 ? goSlot() : step === 2 ? goPayment() : step === 3 ? goReview() : placeOrder())}
            disabled={processing}
            className="min-w-[160px]"
          >
            {processing ? 'Placing…' : step === 4 ? 'Place order' : `Continue`}
          </Button>
        </div>
      </div>

      <AddressDialog
        open={addressSheet}
        account={account}
        onClose={() => setAddressSheet(false)}
        onCreated={(a) => {
          setAddressId(a.id)
          setAddressSheet(false)
        }}
      />

      {step > 0 && (
        <button type="button" onClick={back} className="mt-4 text-[12px] font-semibold text-ink-3 underline underline-offset-4">
          Back a step
        </button>
      )}
    </div>
  )
}

function StepBlock({
  index,
  step,
  title,
  summary,
  children,
}: {
  index: number
  step: number
  title: string
  summary?: string
  children: React.ReactNode
}) {
  const open = step === index
  const done = step > index
  return (
    <li
      className={cn(
        'overflow-hidden rounded-card transition-[background-color,box-shadow] duration-200',
        open ? 'bg-paper shadow-card' : 'bg-paper-2/60',
        done && 'bg-leaf-100/50',
      )}
    >
      <div className="flex items-center gap-3 px-4 py-3.5">
        <span
          className={cn(
            'grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold',
            done ? 'bg-leaf-700 text-white' : open ? 'bg-ink text-paper' : 'bg-paper text-ink-3 ring-line',
          )}
          aria-hidden="true"
        >
          {done ? <Check size={14} strokeWidth={2.6} /> : index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className={cn('text-[14px] font-bold', open || done ? 'text-ink' : 'text-ink-2')}>{title}</p>
          {done && summary && <p className="truncate text-[12px] text-ink-2">{summary}</p>}
        </div>
        {done && (
          <button
            type="button"
            onClick={() => useCheckout.getState().setStep(index)}
            className="text-[12px] font-semibold text-leaf-700 hover:underline"
          >
            Edit
          </button>
        )}
        {!done && !open && <ChevronDown size={15} strokeWidth={1.6} className="text-ink-3" aria-hidden="true" />}
      </div>
      {open && <div className="px-4 pb-4">{children}</div>}
    </li>
  )
}

function ContactStep({
  form,
  onContinue,
}: {
  form: ReturnType<typeof useForm<ContactValues>>
  onContinue: () => void
  onEdit?: () => void
}) {
  const {
    register,
    formState: { errors },
  } = form
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault()
        onContinue()
      }}
      noValidate
    >
      <p className="text-[12px] text-ink-2">
        No account needed. We’ll text the order updates to this number.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Full name" htmlFor="c-name" error={errors.name?.message}>
          <Input id="c-name" autoComplete="name" placeholder="Ananya Rao" aria-invalid={Boolean(errors.name)} {...register('name')} />
        </Field>
        <Field label="Mobile number" htmlFor="c-phone" error={errors.phone?.message} hint="We send a demo OTP, never a real one.">
          <div className="flex">
            <span className="grid h-11 place-items-center rounded-l-ctl bg-paper-2 px-3 text-[13px] font-semibold text-ink-2 ring-line">
              +91
            </span>
            <Input
              id="c-phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="98450 12345"
              className="rounded-l-none"
              aria-invalid={Boolean(errors.phone)}
              {...register('phone')}
            />
          </div>
        </Field>
      </div>
      <Field label="Email" htmlFor="c-email" error={errors.email?.message} optional hint="For the invoice copy.">
        <Input id="c-email" type="email" autoComplete="email" placeholder="you@example.com" {...register('email')} />
      </Field>
      <Button type="submit">Continue to address</Button>
    </form>
  )
}

function ServiceabilityCheck({ pincode, onCheckPincode }: { pincode?: string; onCheckPincode: () => void }) {
  const [result, setResult] = useState<string | null>(null)
  if (!pincode) return null
  return (
    <div className="rounded-inner bg-paper-2/60 px-3 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-ink-2">
          Delivering to <span className="tnum font-semibold text-ink">{pincode}</span>
        </p>
        <button
          type="button"
          className="text-[12px] font-semibold text-leaf-700 underline underline-offset-2"
          onClick={async () => {
            const r = await pincodesRepository.check(pincode)
            setResult(r.serviceable ? `Yes, ${r.area} is covered.` : 'Not serviceable on this list.')
            if (!r.serviceable) onCheckPincode()
          }}
        >
          Check coverage
        </button>
      </div>
      {result && <p className="mt-1 text-[12px] text-ink-3">{result}</p>}
    </div>
  )
}

function SlotPicker({
  slots,
  selected,
  onSelect,
  onContinue,
}: {
  slots: Slot[]
  selected: Slot | null
  onSelect: (s: Slot) => void
  onContinue: () => void
}) {
  const days = Array.from(new Map(slots.map((s) => [s.date, s])).values())
  const [day, setDay] = useState(days[0]?.date)
  const daySlots = slots.filter((s) => s.date === day)

  return (
    <div>
      <div className="rail gap-1.5">
        {days.map((d) => (
          <button
            key={d.date}
            type="button"
            onClick={() => setDay(d.date)}
            aria-pressed={day === d.date}
            className={cn(
              'press flex shrink-0 flex-col items-start rounded-inner px-3 py-2 text-left transition-colors duration-150',
              day === d.date ? 'bg-ink text-paper' : 'bg-paper text-ink ring-line hover:bg-paper-2',
            )}
          >
            <span className="text-[12px] font-semibold opacity-70">{d.dayLabel}</span>
            <span className="tnum text-[13px] font-bold">{d.dateLabel}</span>
          </button>
        ))}
      </div>
      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {daySlots.map((s) => {
          const full = s.booked >= s.capacity
          const active = selected?.id === s.id
          return (
            <li key={s.id}>
              <button
                type="button"
                disabled={full}
                onClick={() => onSelect(s)}
                aria-pressed={active}
                className={cn(
                  'flex min-h-11 w-full items-center justify-between rounded-inner px-3 text-[13px] transition-colors duration-150',
                  active ? 'bg-leaf-100 font-bold text-leaf-900 shadow-[inset_0_0_0_1.5px_var(--color-leaf-700)]' : 'bg-paper ring-line hover:bg-paper-2',
                  full && 'cursor-not-allowed bg-paper-2/50 text-ink-3 line-through shadow-none',
                )}
              >
                <span className="tnum">{s.window}</span>
                <span className="text-[12px] font-medium">
                  {full ? 'Full' : active ? 'Selected' : `${s.capacity - s.booked} left`}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
      {selected && (
        <p className="mt-2 text-[12px] text-ink-3">
          Chosen: {selected.dayLabel}, {selected.dateLabel}, {selected.window}. Free reschedule before the window starts.
        </p>
      )}
      <Button className="mt-3" onClick={onContinue}>
        Continue to payment
      </Button>
    </div>
  )
}

function PaymentStep({
  method,
  setMethod,
  detail,
  setDetail,
  total,
  onContinue,
}: {
  method: 'upi' | 'card' | 'netbanking' | 'cod'
  setMethod: (m: 'upi' | 'card' | 'netbanking' | 'cod') => void
  detail: { label: string; detail?: string } | null
  setDetail: (d: { label: string; detail?: string } | null) => void
  total: number
  onContinue: (d: { label: string; detail?: string }) => void
}) {
  const METHODS = [
    { id: 'upi', label: 'UPI', note: 'Pay by UPI ID' },
    { id: 'card', label: 'Card', note: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', label: 'Netbanking', note: 'All major banks' },
    { id: 'cod', label: 'Cash on delivery', note: `₹${brand.codFeePaise / 100} fee · limit ${money(brand.codLimitPaise)}` },
  ] as const

  return (
    <div>
      <div className="grid gap-1.5 sm:grid-cols-2">
        {METHODS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMethod(m.id)
              setDetail(null)
            }}
            aria-pressed={method === m.id}
            className={cn(
              'press flex items-center justify-between gap-2 rounded-inner px-3 py-2.5 text-left transition-colors duration-150',
              method === m.id ? 'bg-ink text-paper' : 'bg-paper text-ink ring-line hover:bg-paper-2',
            )}
          >
            <span>
              <span className="block text-[13px] font-semibold">{m.label}</span>
              <span className={cn('block text-[12px]', method === m.id ? 'text-paper/70' : 'text-ink-3')}>{m.note}</span>
            </span>
            {method === m.id && <Check size={15} strokeWidth={2.4} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="mt-3">
        {method === 'upi' && <UpiForm total={total} onDone={(d) => { setDetail(d); onContinue(d) }} saved={detail} />}
        {method === 'card' && <CardForm total={total} onDone={(d) => { setDetail(d); onContinue(d) }} saved={detail} />}
        {method === 'netbanking' && <BankForm total={total} onDone={(d) => { setDetail(d); onContinue(d) }} saved={detail} />}
        {method === 'cod' && (
          <div className="rounded-inner bg-turmeric-200/50 p-3">
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink">
              <Banknote size={14} strokeWidth={1.8} aria-hidden="true" />
              Pay {money(total)} when the order arrives
            </p>
            <p className="mt-1 text-[12px] text-ink-2">
              A ₹{brand.codFeePaise / 100} fee applies. Cash orders are capped at {money(brand.codLimitPaise)}.
            </p>
            <Button
              className="mt-2"
              size="sm"
              onClick={() => {
                setDetail({ label: 'Cash on delivery' })
                onContinue({ label: 'Cash on delivery' })
              }}
            >
              Confirm cash on delivery
            </Button>
          </div>
        )}
      </div>

      {method !== 'cod' && detail && (
        <p className="mt-2 flex items-center gap-1.5 text-[12px] font-semibold text-leaf-700">
          <Check size={12} strokeWidth={2.6} aria-hidden="true" />
          {detail.label} confirmed for this demo order. Nothing was charged.
        </p>
      )}
    </div>
  )
}

function UpiForm({ total, onDone, saved }: { total: number; onDone: (d: { label: string; detail?: string }) => void; saved: { label: string } | null }) {
  const schema = z.object({ vpa: upiSchema.shape.vpa })
  type Values = z.infer<typeof schema>
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) })
  return (
    <form
      className="space-y-2"
      onSubmit={handleSubmit((v) => onDone({ label: `UPI · ${v.vpa}`, detail: v.vpa }))}
      noValidate
    >
      <Field label="UPI ID" htmlFor="upi-vpa" error={errors.vpa?.message} hint="Demo: any ID works, except one containing “fail”.">
        <Input id="upi-vpa" placeholder="ananya@okhdfcbank" autoComplete="off" {...register('vpa')} />
      </Field>
      <Button type="submit" size="sm">
        {saved ? 'Update UPI' : `Confirm UPI · ${money(total)}`}
      </Button>
    </form>
  )
}

function CardForm({ total, onDone, saved }: { total: number; onDone: (d: { label: string; detail?: string }) => void; saved: { label: string } | null }) {
  const { register, handleSubmit, setValue, formState: { errors } } = useForm<CardValues>({
    resolver: zodResolver(cardSchema),
  })
  return (
    <form
      className="space-y-2"
      onSubmit={handleSubmit((v) => onDone({ label: `Card ending ${v.cardNumber.replace(/\s/g, '').slice(-4)}`, detail: v.cardNumber }))}
      noValidate
    >
      <Field label="Card number" htmlFor="card-number" error={errors.cardNumber?.message} hint="Demo cards ending 0002 are declined.">
        <Input
          id="card-number"
          inputMode="numeric"
          autoComplete="cc-number"
          placeholder="4111 1111 1111 1111"
          {...register('cardNumber', {
            onChange: (e) => {
              const digits = e.target.value.replace(/\D/g, '').slice(0, 16)
              setValue('cardNumber', digits.replace(/(\d{4})(?=\d)/g, '$1 '))
            },
          })}
        />
      </Field>
      <div className="grid grid-cols-2 gap-2">
        <Field label="Expiry" htmlFor="card-expiry" error={errors.expiry?.message}>
          <Input id="card-expiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" {...register('expiry')} />
        </Field>
        <Field label="CVV" htmlFor="card-cvv" error={errors.cvv?.message}>
          <Input id="card-cvv" inputMode="numeric" autoComplete="cc-csc" placeholder="123" {...register('cvv')} />
        </Field>
      </div>
      <Field label="Name on card" htmlFor="card-name" error={errors.nameOnCard?.message}>
        <Input id="card-name" autoComplete="cc-name" placeholder="ANANYA RAO" {...register('nameOnCard')} />
      </Field>
      <Button type="submit" size="sm">
        {saved ? 'Update card' : `Confirm card · ${money(total)}`}
      </Button>
    </form>
  )
}

function BankForm({ total, onDone, saved }: { total: number; onDone: (d: { label: string; detail?: string }) => void; saved: { label: string } | null }) {
  const [bank, setBank] = useState('')
  return (
    <div className="space-y-2">
      <fieldset>
        <legend className="text-[12px] font-semibold text-ink">Choose your bank</legend>
        <div className="mt-1.5 grid gap-1 sm:grid-cols-2">
          {BANKS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBank(b)}
              aria-pressed={bank === b}
              className={cn(
                'min-h-10 rounded-lg px-2.5 text-left text-[12px]',
                bank === b ? 'bg-leaf-100 font-semibold text-leaf-900 shadow-[inset_0_0_0_1.5px_var(--color-leaf-700)]' : 'bg-paper ring-line',
              )}
            >
              {b}
            </button>
          ))}
        </div>
      </fieldset>
      <Button size="sm" disabled={!bank} onClick={() => onDone({ label: `Netbanking · ${bank}` })}>
        {saved ? 'Update bank' : `Continue with ${bank || 'bank'} · ${money(total)}`}
      </Button>
    </div>
  )
}

function ReviewStep({
  contact,
  address,
  slot,
  payment,
  substitution,
  onPlace,
  processing,
  failure,
  canSubmit,
  lines,
  totals,
}: {
  contact: ContactValues | null
  address?: Address
  slot: Slot | null
  payment: { label: string } | null
  substitution: string
  onPlace: () => void
  processing: boolean
  failure: string | null
  canSubmit: boolean
  lines: ReturnType<typeof useCartView>['lines']
  totals: ReturnType<typeof computeTotals>
}) {
  const SUB = { replace: 'Replace with a similar item', call: 'Call me first', refund: 'Refund that line' }
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-inner bg-paper-2/60 p-3">
          <p className="text-[12px] font-semibold text-ink-3">Contact</p>
          <p className="mt-0.5 text-[12px] font-semibold">{contact?.name}</p>
          <p className="tnum text-[12px] text-ink-2">{contact?.phone}{contact?.email ? ` · ${contact.email}` : ''}</p>
        </div>
        <div className="rounded-inner bg-paper-2/60 p-3">
          <p className="text-[12px] font-semibold text-ink-3">Deliver to</p>
          <p className="mt-0.5 text-[12px] font-semibold">{address?.label}</p>
          <p className="text-[12px] leading-snug text-ink-2">{address ? formatAddress(address) : ''}</p>
        </div>
        <div className="rounded-inner bg-paper-2/60 p-3">
          <p className="text-[12px] font-semibold text-ink-3">Slot</p>
          <p className="mt-0.5 text-[12px] font-semibold">{slot ? `${slot.dayLabel}, ${slot.dateLabel}` : '—'}</p>
          <p className="tnum text-[12px] text-ink-2">{slot?.window}</p>
        </div>
        <div className="rounded-inner bg-paper-2/60 p-3">
          <p className="text-[12px] font-semibold text-ink-3">Payment</p>
          <p className="mt-0.5 text-[12px] font-semibold">{payment?.label ?? '—'}</p>
          <p className="text-[12px] text-ink-2">{SUB[substitution as keyof typeof SUB]}</p>
        </div>
      </div>

      <ul className="space-y-1.5 border-t border-line pt-3">
        {lines.map((l) => (
          <li key={l.variantId} className="flex justify-between gap-2 text-[12px]">
            <span className="text-ink-2">
              {l.qty} × {l.name} <span className="text-ink-3">({l.variantLabel})</span>
            </span>
            <span className="tnum font-semibold">{money(l.pricePaise * l.qty)}</span>
          </li>
        ))}
      </ul>

      {failure && (
        <div className="rounded-inner bg-chilli-100 p-3" role="alert">
          <p className="text-[12px] font-bold text-chilli-600">Payment failed</p>
          <p className="mt-0.5 text-[12px] text-ink-2">{failure}</p>
          <div className="mt-2 flex gap-2">
            <Button size="sm" onClick={onPlace} disabled={processing}>
              Try again
            </Button>
          </div>
        </div>
      )}

      <Button block size="lg" onClick={onPlace} disabled={!canSubmit} className="min-h-12">
        {processing ? 'Placing order…' : `Place order · ${money(totals.totalPaise)}`}
      </Button>
      <p className="text-center text-[12px] text-ink-3">
        {brand.gstNote} Demo order: nothing is charged or delivered.
      </p>
    </div>
  )
}

function AddressDialog({
  open,
  onClose,
  onCreated,
  account,
}: {
  open: boolean
  onClose: () => void
  onCreated: (a: Address) => void
  account?: { name: string; phone: string }
}) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchemaForm),
    defaultValues: {
      label: 'Home',
      name: account?.name ?? '',
      phone: account?.phone ?? '',
      line1: '',
      line2: '',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '',
      isDefault: false,
    },
  })
  const { data: addresses = [] } = useQuery(addressesQuery())

  return (
    <Sheet open={open} onOpenChange={(o) => !o && onClose()} title="Add an address" description="It stays on this device for the demo.">
      <form
        className="space-y-3"
        onSubmit={handleSubmit(async (v) => {
          const a = await addressesRepository.create({
            ...v,
            isDefault: addresses.length === 0 || v.isDefault,
          })
          reset()
          onCreated(a)
          toast('Address saved')
        })}
        noValidate
      >
        <div className="grid grid-cols-2 gap-2">
          <Field label="Label" htmlFor="a-label" error={errors.label?.message}>
            <Input id="a-label" placeholder="Home" {...register('label')} />
          </Field>
          <Field label="Pincode" htmlFor="a-pin" error={errors.pincode?.message}>
            <Input id="a-pin" inputMode="numeric" placeholder="560038" maxLength={6} {...register('pincode')} />
          </Field>
        </div>
        <Field label="Address line 1" htmlFor="a-line1" error={errors.line1?.message}>
          <Input id="a-line1" placeholder="Flat, building, street" {...register('line1')} />
        </Field>
        <Field label="Address line 2" htmlFor="a-line2" optional>
          <Input id="a-line2" placeholder="Area, landmark" {...register('line2')} />
        </Field>
        <div className="grid grid-cols-2 gap-2">
          <Field label="City" htmlFor="a-city" error={errors.city?.message}>
            <Input id="a-city" {...register('city')} />
          </Field>
          <Field label="State" htmlFor="a-state" error={errors.state?.message}>
            <Input id="a-state" {...register('state')} />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Field label="Recipient" htmlFor="a-name" error={errors.name?.message}>
            <Input id="a-name" {...register('name')} />
          </Field>
          <Field label="Phone" htmlFor="a-phone" error={errors.phone?.message}>
            <Input id="a-phone" inputMode="numeric" {...register('phone')} />
          </Field>
        </div>
        <label className="flex items-center gap-2 text-[12px]">
          <input type="checkbox" {...register('isDefault')} className="size-4 accent-[var(--color-leaf-700)]" />
          Make this my default address
        </label>
        <Button block type="submit" size="lg">
          Save address
        </Button>
      </form>
    </Sheet>
  )
}

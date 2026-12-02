import { create } from 'zustand'

export type Substitution = 'replace' | 'call' | 'refund'

type CheckoutState = {
  step: number
  couponCode: string | null
  substitution: Substitution
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod'
  clientKey: string
  contact: { name: string; phone: string; email?: string } | null
  addressId: string | null
  slotId: string | null
  setStep: (step: number) => void
  next: () => void
  back: () => void
  setCoupon: (code: string | null) => void
  setSubstitution: (s: Substitution) => void
  setPaymentMethod: (m: CheckoutState['paymentMethod']) => void
  setContact: (c: CheckoutState['contact']) => void
  setAddressId: (id: string | null) => void
  setSlotId: (id: string | null) => void
  reset: () => void
}

const newKey = () =>
  typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `ck-${Date.now()}-${Math.random().toString(36).slice(2)}`

export const useCheckout = create<CheckoutState>((set, get) => ({
  step: 0,
  couponCode: null,
  substitution: 'replace',
  paymentMethod: 'upi',
  clientKey: newKey(),
  contact: null,
  addressId: null,
  slotId: null,
  setStep: (step) => set({ step: Math.max(0, Math.min(4, step)) }),
  next: () => set({ step: Math.min(4, get().step + 1) }),
  back: () => set({ step: Math.max(0, get().step - 1) }),
  setCoupon: (couponCode) => set({ couponCode }),
  setSubstitution: (substitution) => set({ substitution }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  setContact: (contact) => set({ contact }),
  setAddressId: (addressId) => set({ addressId }),
  setSlotId: (slotId) => set({ slotId }),
  reset: () =>
    set({
      step: 0,
      couponCode: null,
      substitution: 'replace',
      paymentMethod: 'upi',
      clientKey: newKey(),
      contact: null,
      addressId: null,
      slotId: null,
    }),
}))

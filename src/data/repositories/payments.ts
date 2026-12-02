import { delay } from '@/data/network'
import type { OrderDraft } from '@/data/schemas'

export type PaymentInput = {
  method: 'upi' | 'card' | 'netbanking' | 'cod'
  vpa?: string
  cardNumber?: string
  bank?: string
}

export type PaymentResult =
  | { ok: true; reference: string; label: string }
  | { ok: false; reason: 'declined' | 'network'; message: string }

/** Stub for the demo. Cashfree integration replaces this one file later. */
export const paymentsRepository = {
  async pay(input: PaymentInput, _draft: Pick<OrderDraft, 'totals'>): Promise<PaymentResult> {
    await delay(1200)
    if (input.method === 'cod') {
      return { ok: true, reference: `cod-${Date.now()}`, label: 'Cash on delivery' }
    }
    if (input.method === 'upi') {
      if (!input.vpa || !/^[\w.-]{2,}@[a-z]{2,}$/i.test(input.vpa)) {
        return { ok: false, reason: 'declined', message: 'That UPI ID does not look right. Check it and try again.' }
      }
      if (input.vpa.toLowerCase().includes('fail')) {
        return {
          ok: false,
          reason: 'declined',
          message: 'Your bank declined the collect request. Try another UPI ID or pay on delivery.',
        }
      }
      return {
        ok: true,
        reference: `upi-${Math.random().toString(36).slice(2, 10)}`,
        label: `UPI · ${input.vpa}`,
      }
    }
    if (input.method === 'card') {
      const digits = (input.cardNumber ?? '').replace(/\s/g, '')
      if (digits.endsWith('0002')) {
        return {
          ok: false,
          reason: 'declined',
          message: 'Your card was declined by the bank. Try another card or pay on delivery.',
        }
      }
      if (digits.length < 12) {
        return { ok: false, reason: 'declined', message: 'Check the card number and try again.' }
      }
      return {
        ok: true,
        reference: `card-${Math.random().toString(36).slice(2, 10)}`,
        label: `Card ending ${digits.slice(-4)}`,
      }
    }
    if (!input.bank) {
      return { ok: false, reason: 'declined', message: 'Pick your bank to continue.' }
    }
    return {
      ok: true,
      reference: `nb-${Math.random().toString(36).slice(2, 10)}`,
      label: `Netbanking · ${input.bank}`,
    }
  },
  async applyWallet(paise: number): Promise<number> {
    await delay(200)
    return paise
  },
}

import { describe, expect, it, beforeEach } from 'vitest'
import { ordersRepository } from './orders'
import type { OrderDraft } from '@/data/schemas'

const draft = (overrides: Partial<OrderDraft> = {}): OrderDraft => ({
  items: [{ productId: 'tomatoes', variantId: 'tomatoes-v1', qty: 2, pricePaise: 3200, mrpPaise: 4500 }],
  contact: { name: 'Test', phone: '9845012345' },
  address: {
    id: 'addr',
    label: 'Home',
    name: 'Test',
    phone: '9845012345',
    line1: '1 Test Lane',
    line2: '',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560038',
    isDefault: true,
  },
  slot: { date: '2026-01-01', dateLabel: '1 Jan', window: '4–6 pm' },
  payment: { method: 'upi', label: 'UPI' },
  substitution: 'replace',
  totals: {
    subtotalPaise: 6400,
    mrpTotalPaise: 9000,
    savingsPaise: 2600,
    couponDiscountPaise: 0,
    deliveryFeePaise: 3900,
    handlingFeePaise: 900,
    codFeePaise: 0,
    totalPaise: 11200,
  },
  ...overrides,
})

beforeEach(() => {
  localStorage.clear()
})

describe('ordersRepository.placeOrder', () => {
  it('writes the order and returns it', async () => {
    const order = await ordersRepository.placeOrder(draft(), 'key-1')
    expect(order.id).toMatch(/^HT/)
    expect(order.items).toHaveLength(1)
    expect(order.totals.totalPaise).toBe(11200)
  })

  it('is idempotent on the client key', async () => {
    const a = await ordersRepository.placeOrder(draft(), 'same-key')
    const b = await ordersRepository.placeOrder(draft(), 'same-key')
    expect(b.id).toBe(a.id)
    const all = await ordersRepository.list()
    expect(all).toHaveLength(1)
  })

  it('creates distinct orders for distinct keys', async () => {
    await ordersRepository.placeOrder(draft(), 'key-a')
    await ordersRepository.placeOrder(draft(), 'key-b')
    const all = await ordersRepository.list()
    expect(all).toHaveLength(2)
  })

  it('does not write when confirmation fails after write flag set', async () => {
    await expect(
      ordersRepository.placeOrder(draft(), 'fail-key', { failAfterWrite: true }),
    ).rejects.toThrow()
    const all = await ordersRepository.list()
    expect(all).toHaveLength(0)
  })

  it('rejects an empty basket', async () => {
    await expect(ordersRepository.placeOrder(draft({ items: [] }), 'empty-key')).rejects.toThrow(
      /empty/i,
    )
  })

  it('rejects an item that no longer exists', async () => {
    const bad = draft({
      items: [{ productId: 'ghost', variantId: 'ghost-v1', qty: 1, pricePaise: 100, mrpPaise: 100 }],
    })
    await expect(ordersRepository.placeOrder(bad, 'ghost-key')).rejects.toThrow(/no longer/)
  })

  it('marks the demo user as having ordered', async () => {
    await ordersRepository.placeOrder(draft(), 'first-order')
    const stored = JSON.parse(localStorage.getItem('haat-demo-db') ?? '{}')
    expect(stored.user.firstOrderDone).toBe(true)
  })
})

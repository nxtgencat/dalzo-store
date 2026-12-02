import { demoDb } from '@/data/seed'
import { delay, clone } from '@/data/network'
import { orderSchema } from '@/data/schemas'
import type { Order, OrderDraft } from '@/data/schemas'
import { productById } from '@/data/db/products'

const makeId = () =>
  `HT${new Date().getFullYear()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`

export const ordersRepository = {
  /**
   * Idempotent on `clientKey`: retrying with the same key returns the same
   * order instead of placing a second one.
   */
  async placeOrder(
    draft: OrderDraft,
    clientKey: string,
    options: { failAfterWrite?: boolean } = {},
  ): Promise<Order> {
    await delay(320)
    const db = demoDb.read()
    const existing = db.orders.find((o) => db.orderKeys[clientKey] === o.id)
    if (existing) return clone(existing)

    if (!draft.items.length) throw new Error('Your basket is empty.')
    if (!draft.address?.pincode) throw new Error('A delivery address is required.')

    const items = draft.items.map((line) => {
      const product = productById(line.productId)
      const variant = product?.variants.find((v) => v.id === line.variantId)
      if (!product || !variant) {
        throw new Error('An item in your basket is no longer available.')
      }
      return {
        productId: line.productId,
        variantId: line.variantId,
        name: product.name,
        variantLabel: variant.label,
        slug: product.slug,
        qty: line.qty,
        pricePaise: line.pricePaise,
        mrpPaise: line.mrpPaise,
        tint: product.tint,
        shape: product.shape,
      }
    })

    const now = new Date()
    const id = makeId()
    const order: Order = orderSchema.parse({
      id,
      number: id,
      createdAt: now.toISOString(),
      status: 'placed',
      items,
      totals: draft.totals,
      contact: {
        name: draft.contact.name,
        phone: draft.contact.phone,
        email: draft.contact.email,
      },
      address: draft.address,
      slot: draft.slot,
      payment: {
        method: draft.payment.method,
        label: draft.payment.label,
        reference: draft.payment.detail,
      },
      substitution: draft.substitution,
      userId: draft.userId,
    })

    if (options.failAfterWrite) throw new Error('Could not confirm the order.')

    db.orders = [order, ...db.orders]
    db.orderKeys[clientKey] = order.id
    db.user.firstOrderDone = true
    demoDb.write(db)
    return clone(order)
  },

  async list(status?: 'active' | 'delivered'): Promise<Order[]> {
    await delay(180)
    const orders = demoDb.read().orders
    if (!status) return clone(orders)
    if (status === 'active') {
      return clone(orders.filter((o) => ['placed', 'packed', 'out_for_delivery'].includes(o.status)))
    }
    return clone(orders.filter((o) => o.status === 'delivered'))
  },

  async get(id: string): Promise<Order | null> {
    await delay(140)
    const order = demoDb.read().orders.find((o) => o.id === id || o.number === id)
    return order ? clone(order) : null
  },

  async reorder(id: string): Promise<Order | null> {
    const order = await this.get(id)
    return order
  },
}

export const __test = { makeId }

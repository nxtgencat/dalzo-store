import { z } from 'zod'

export const tintSchema = z.enum([
  'veg',
  'fruit',
  'dairy',
  'bakery',
  'pantry',
  'spice',
  'frozen',
  'meat',
  'baby',
  'organic',
])

export const shapeSchema = z.enum([
  'leafy',
  'round',
  'bottle',
  'loaf',
  'jar',
  'packet',
  'grain',
  'root',
  'flower',
  'fish',
  'cube',
  'egg',
])

export type Tint = z.infer<typeof tintSchema>
export type Shape = z.infer<typeof shapeSchema>

export const variantSchema = z.object({
  id: z.string(),
  label: z.string(),
  pricePaise: z.number().int().positive(),
  mrpPaise: z.number().int().positive(),
  stock: z.number().int().nonnegative(),
  measure: z.number().positive(),
  measureUnit: z.enum(['g', 'ml', 'pc']),
})
export type Variant = z.infer<typeof variantSchema>

export const productSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  brandId: z.string(),
  categoryId: z.string(),
  description: z.string(),
  highlights: z.array(z.string()),
  origin: z.string(),
  shelfLife: z.string(),
  storage: z.string(),
  nutrition: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  tags: z.array(z.string()),
  rating: z.object({ value: z.number(), count: z.number() }),
  variants: z.array(variantSchema).min(1),
  tint: tintSchema,
  shape: shapeSchema,
  image: z.string().optional(),
})
export type Product = z.infer<typeof productSchema>

export const categorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  tagline: z.string(),
  description: z.string(),
  tint: tintSchema,
  shape: shapeSchema,
  image: z.string().optional(),
})
export type Category = z.infer<typeof categorySchema>

export const brandSchema = z.object({
  id: z.string(),
  name: z.string(),
  note: z.string().optional(),
})
export type Brand = z.infer<typeof brandSchema>

export const couponSchema = z.object({
  code: z.string(),
  label: z.string(),
  kind: z.enum(['percent', 'flat']),
  value: z.number().int().positive(),
  maxDiscountPaise: z.number().int().positive().optional(),
  minOrderPaise: z.number().int().nonnegative(),
  firstOrderOnly: z.boolean().optional(),
  expiresAt: z.string().optional(),
  active: z.boolean(),
})
export type Coupon = z.infer<typeof couponSchema>

export const addressSchema = z.object({
  id: z.string(),
  label: z.string(),
  name: z.string(),
  phone: z.string(),
  line1: z.string(),
  line2: z.string(),
  city: z.string(),
  state: z.string(),
  pincode: z.string(),
  isDefault: z.boolean(),
})
export type Address = z.infer<typeof addressSchema>

export const slotSchema = z.object({
  id: z.string(),
  date: z.string(),
  dayLabel: z.string(),
  dateLabel: z.string(),
  window: z.string(),
  capacity: z.number().int().positive(),
  booked: z.number().int().nonnegative(),
})
export type Slot = z.infer<typeof slotSchema>

export const orderItemSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  name: z.string(),
  variantLabel: z.string(),
  slug: z.string(),
  qty: z.number().int().positive(),
  pricePaise: z.number().int().positive(),
  mrpPaise: z.number().int().positive(),
  tint: tintSchema,
  shape: shapeSchema,
})
export type OrderItem = z.infer<typeof orderItemSchema>

export const orderSchema = z.object({
  id: z.string(),
  number: z.string(),
  createdAt: z.string(),
  status: z.enum(['placed', 'packed', 'out_for_delivery', 'delivered', 'cancelled']),
  items: z.array(orderItemSchema),
  totals: z.object({
    subtotalPaise: z.number().int(),
    mrpTotalPaise: z.number().int(),
    savingsPaise: z.number().int(),
    couponCode: z.string().optional(),
    couponDiscountPaise: z.number().int(),
    deliveryFeePaise: z.number().int(),
    handlingFeePaise: z.number().int(),
    codFeePaise: z.number().int(),
    totalPaise: z.number().int(),
  }),
  contact: z.object({ name: z.string(), phone: z.string(), email: z.string().optional() }),
  address: addressSchema,
  slot: z.object({ date: z.string(), dateLabel: z.string(), window: z.string() }),
  payment: z.object({
    method: z.enum(['upi', 'card', 'netbanking', 'cod']),
    label: z.string(),
    reference: z.string().optional(),
  }),
  substitution: z.enum(['replace', 'call', 'refund']),
  userId: z.string().optional(),
})
export type Order = z.infer<typeof orderSchema>

export const userSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
  email: z.string(),
  diet: z.array(z.string()),
  notifications: z.object({
    orderUpdates: z.boolean(),
    offers: z.boolean(),
    newArrivals: z.boolean(),
  }),
  walletPaise: z.number().int(),
  firstOrderDone: z.boolean(),
})
export type User = z.infer<typeof userSchema>

export const savedListSchema = z.object({
  id: z.string(),
  title: z.string(),
  items: z.array(z.object({ productId: z.string(), variantId: z.string(), qty: z.number() })),
})
export type SavedList = z.infer<typeof savedListSchema>

export const productRefSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  qty: z.number().int().positive(),
})
export type ProductRef = z.infer<typeof productRefSchema>

export const recipeSchema = z.object({
  id: z.string(),
  title: z.string(),
  blurb: z.string(),
  minutes: z.number().int(),
  serves: z.number().int(),
  tint: tintSchema,
  shape: shapeSchema,
  holds: z.string(),
  items: z.array(productRefSchema),
})
export type Recipe = z.infer<typeof recipeSchema>

export const bundleSchema = z.object({
  id: z.string(),
  title: z.string(),
  blurb: z.string(),
  tint: tintSchema,
  items: z.array(productRefSchema),
  savePaise: z.number().int(),
})
export type Bundle = z.infer<typeof bundleSchema>

export type SortKey = 'relevance' | 'price-asc' | 'price-desc' | 'discount' | 'rating'
export type CartLine = { productId: string; variantId: string; qty: number }
export type DraftLine = CartLine & { pricePaise: number; mrpPaise: number }

export type OrderDraft = {
  items: DraftLine[]
  contact: { name: string; phone: string; email?: string }
  address: Address
  slot: { date: string; dateLabel: string; window: string }
  payment: { method: 'upi' | 'card' | 'netbanking' | 'cod'; label: string; detail?: string }
  substitution: 'replace' | 'call' | 'refund'
  couponCode?: string
  totals: Order['totals']
  userId?: string
}

import type { Address, Order, SavedList, User } from '@/data/schemas'

const KEY = 'haat-demo-db'
const VERSION = 3

export type DemoDb = {
  version: number
  orders: Order[]
  addresses: Address[]
  user: User
  savedLists: SavedList[]
  wishlist: string[]
  recentSearches: string[]
  orderKeys: Record<string, string>
}

const demoUser: User = {
  id: 'user-demo',
  name: 'Ananya Rao',
  phone: '9845012345',
  email: 'ananya@example.com',
  diet: ['Vegetarian'],
  notifications: { orderUpdates: true, offers: false, newArrivals: true },
  walletPaise: 50000,
  firstOrderDone: false,
}

const demoAddress: Address = {
  id: 'addr-home',
  label: 'Home',
  name: 'Ananya Rao',
  phone: '9845012345',
  line1: 'Flat 402, Sunflower Residency',
  line2: '12th Main, Indiranagar',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560038',
  isDefault: true,
}

const demoAddress2: Address = {
  id: 'addr-work',
  label: 'Work',
  name: 'Ananya Rao',
  phone: '9845012345',
  line1: 'Fourth floor, Orion Business Park',
  line2: 'Outer Ring Road',
  city: 'Bengaluru',
  state: 'Karnataka',
  pincode: '560103',
  isDefault: false,
}

const demoList: SavedList = {
  id: 'list-weekly',
  title: 'My weekly basket',
  items: [
    { productId: 'amul-taaza-milk', variantId: 'amul-taaza-milk-v2', qty: 2 },
    { productId: 'farm-eggs', variantId: 'farm-eggs-v1', qty: 1 },
    { productId: 'whole-wheat-pav', variantId: 'whole-wheat-pav-v1', qty: 1 },
    { productId: 'spinach', variantId: 'spinach-v2', qty: 1 },
    { productId: 'bananas', variantId: 'bananas-v1', qty: 1 },
  ],
}

function freshDb(): DemoDb {
  return {
    version: VERSION,
    orders: [],
    addresses: [demoAddress, demoAddress2],
    user: demoUser,
    savedLists: [demoList],
    wishlist: ['alphonso-mangoes', 'sourdough-loaf', 'filter-coffee'],
    recentSearches: ['paneer', 'atta', 'bananas'],
    orderKeys: {},
  }
}

function read(): DemoDb {
  if (typeof localStorage === 'undefined') return freshDb()
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return freshDb()
    const parsed = JSON.parse(raw) as DemoDb
    if (parsed.version !== VERSION) return migrate(parsed)
    return parsed
  } catch {
    return freshDb()
  }
}

/** Migration drops anything it cannot reason about but keeps orders where possible. */
function migrate(old: Partial<DemoDb>): DemoDb {
  const base = freshDb()
  const next: DemoDb = {
    ...base,
    orders: Array.isArray(old.orders) ? old.orders : [],
    addresses: Array.isArray(old.addresses) && old.addresses.length ? old.addresses : base.addresses,
    user: old.user ? { ...base.user, ...old.user } : base.user,
    savedLists: Array.isArray(old.savedLists) ? old.savedLists : base.savedLists,
    wishlist: Array.isArray(old.wishlist) ? old.wishlist : base.wishlist,
    recentSearches: Array.isArray(old.recentSearches) ? old.recentSearches : base.recentSearches,
    orderKeys: old.orderKeys ?? {},
  }
  write(next)
  return next
}

function write(db: DemoDb) {
  if (typeof localStorage === 'undefined') return
  try {
    localStorage.setItem(KEY, JSON.stringify(db))
  } catch {
    /* storage full or blocked; the session still works in memory through repositories */
  }
}

export const demoDb = {
  read,
  write,
  reset() {
    if (typeof localStorage === 'undefined') return
    localStorage.removeItem(KEY)
  },
  snapshot: read,
}

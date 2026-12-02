import { demoDb } from '@/data/seed'
import { delay, clone } from '@/data/network'
import type { Address, SavedList, User } from '@/data/schemas'

export const usersRepository = {
  async getUser(): Promise<User> {
    await delay(80)
    return clone(demoDb.read().user)
  },
  async updateUser(patch: Partial<User>): Promise<User> {
    await delay(200)
    const db = demoDb.read()
    db.user = { ...db.user, ...patch }
    demoDb.write(db)
    return clone(db.user)
  },
  async wishlist(): Promise<string[]> {
    await delay(120)
    return clone(demoDb.read().wishlist)
  },
  async setWishlist(ids: string[]): Promise<string[]> {
    const db = demoDb.read()
    db.wishlist = ids
    demoDb.write(db)
    return clone(ids)
  },
  async savedLists(): Promise<SavedList[]> {
    await delay(120)
    return clone(demoDb.read().savedLists)
  },
  async addSavedList(title: string, items: SavedList['items']): Promise<SavedList> {
    await delay(200)
    const db = demoDb.read()
    const list: SavedList = { id: `list-${Date.now()}`, title, items }
    db.savedLists = [...db.savedLists, list]
    demoDb.write(db)
    return clone(list)
  },
  async removeSavedList(id: string): Promise<void> {
    await delay(120)
    const db = demoDb.read()
    db.savedLists = db.savedLists.filter((l) => l.id !== id)
    demoDb.write(db)
  },
  async recentSearches(): Promise<string[]> {
    return clone(demoDb.read().recentSearches)
  },
  async pushSearch(term: string): Promise<void> {
    const db = demoDb.read()
    const clean = term.trim()
    if (!clean) return
    db.recentSearches = [clean, ...db.recentSearches.filter((t) => t !== clean)].slice(0, 6)
    demoDb.write(db)
  },
  async clearSearches(): Promise<void> {
    const db = demoDb.read()
    db.recentSearches = []
    demoDb.write(db)
  },
}

export const addressesRepository = {
  async list(): Promise<Address[]> {
    await delay(120)
    return clone(demoDb.read().addresses)
  },
  async create(input: Omit<Address, 'id'>): Promise<Address> {
    await delay(220)
    const db = demoDb.read()
    const address: Address = { ...input, id: `addr-${Date.now()}` }
    if (address.isDefault) db.addresses = db.addresses.map((a) => ({ ...a, isDefault: false }))
    db.addresses = [...db.addresses, address]
    demoDb.write(db)
    return clone(address)
  },
  async update(id: string, patch: Partial<Address>): Promise<Address> {
    await delay(200)
    const db = demoDb.read()
    if (patch.isDefault) db.addresses = db.addresses.map((a) => ({ ...a, isDefault: false }))
    db.addresses = db.addresses.map((a) => (a.id === id ? { ...a, ...patch, id } : a))
    demoDb.write(db)
    return clone(db.addresses.find((a) => a.id === id)!)
  },
  async remove(id: string): Promise<void> {
    await delay(180)
    const db = demoDb.read()
    const removed = db.addresses.find((a) => a.id === id)
    db.addresses = db.addresses.filter((a) => a.id !== id)
    if (removed?.isDefault && db.addresses.length) db.addresses[0].isDefault = true
    demoDb.write(db)
  },
}

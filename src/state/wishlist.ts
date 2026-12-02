import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type WishlistState = {
  ids: string[]
  toggle: (id: string) => boolean
  remove: (id: string) => void
  has: (id: string) => boolean
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: ['alphonso-mangoes', 'sourdough-loaf', 'filter-coffee'],
      toggle: (id) => {
        const exists = get().ids.includes(id)
        set({ ids: exists ? get().ids.filter((x) => x !== id) : [id, ...get().ids] })
        return !exists
      },
      remove: (id) => set({ ids: get().ids.filter((x) => x !== id) }),
      has: (id) => get().ids.includes(id),
    }),
    { name: 'haat-wishlist', version: 1 },
  ),
)

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartLine } from '@/data/schemas'
import { brand } from '@/data/brand'

type CartState = {
  lines: CartLine[]
  lastRemoved: { line: CartLine; index: number } | null
  add: (productId: string, variantId: string, qty?: number) => void
  setQty: (variantId: string, qty: number) => void
  remove: (variantId: string) => void
  undoRemove: () => void
  clear: () => void
  clearLastRemoved: () => void
}

const cap = (qty: number) => Math.min(brand.maxQtyPerLine, Math.max(0, Math.round(qty)))

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      lastRemoved: null,

      add: (productId, variantId, qty = 1) => {
        const lines = [...get().lines]
        const i = lines.findIndex((l) => l.variantId === variantId)
        if (i >= 0) {
          lines[i] = { ...lines[i], qty: cap(lines[i].qty + qty) }
        } else {
          lines.push({ productId, variantId, qty: cap(qty) })
        }
        set({ lines })
      },

      setQty: (variantId, qty) => {
        const next = cap(qty)
        const lines = get()
          .lines.map((l) => (l.variantId === variantId ? { ...l, qty: next } : l))
          .filter((l) => l.qty > 0)
        set({ lines })
      },

      remove: (variantId) => {
        const lines = get().lines
        const index = lines.findIndex((l) => l.variantId === variantId)
        if (index < 0) return
        set({
          lines: lines.filter((l) => l.variantId !== variantId),
          lastRemoved: { line: lines[index], index },
        })
      },

      undoRemove: () => {
        const removed = get().lastRemoved
        if (!removed) return
        const lines = [...get().lines]
        const exists = lines.findIndex((l) => l.variantId === removed.line.variantId)
        if (exists >= 0) {
          lines[exists] = { ...lines[exists], qty: cap(lines[exists].qty + removed.line.qty) }
        } else {
          lines.splice(Math.min(removed.index, lines.length), 0, removed.line)
        }
        set({ lines, lastRemoved: null })
      },

      clear: () => set({ lines: [], lastRemoved: null }),
      clearLastRemoved: () => set({ lastRemoved: null }),
    }),
    {
      name: 'haat-cart',
      version: 1,
      partialize: (s) => ({ lines: s.lines }),
      migrate: (persisted, version) => {
        if (version < 1 && persisted && typeof persisted === 'object') {
          return { lines: [] }
        }
        return persisted as Pick<CartState, 'lines'>
      },
    },
  ),
)

export const cartCount = (lines: CartLine[]) => lines.reduce((sum, l) => sum + l.qty, 0)

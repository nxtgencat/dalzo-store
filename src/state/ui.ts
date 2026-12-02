import { create } from 'zustand'

type UiState = {
  cartOpen: boolean
  searchOpen: boolean
  filtersOpen: boolean
  locationOpen: boolean
  announcementHidden: boolean
  openCart: () => void
  closeCart: () => void
  openSearch: () => void
  closeSearch: () => void
  setFiltersOpen: (open: boolean) => void
  setLocationOpen: (open: boolean) => void
  hideAnnouncement: () => void
  closeAll: () => void
}

export const useUi = create<UiState>((set) => ({
  cartOpen: false,
  searchOpen: false,
  filtersOpen: false,
  locationOpen: false,
  announcementHidden: typeof localStorage !== 'undefined' && localStorage.getItem('haat-announce') === '1',
  openCart: () => set({ cartOpen: true, searchOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, cartOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  setFiltersOpen: (filtersOpen) => set({ filtersOpen }),
  setLocationOpen: (locationOpen) => set({ locationOpen }),
  hideAnnouncement: () => {
    if (typeof localStorage !== 'undefined') localStorage.setItem('haat-announce', '1')
    set({ announcementHidden: true })
  },
  closeAll: () => set({ cartOpen: false, searchOpen: false, filtersOpen: false, locationOpen: false }),
}))

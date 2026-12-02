import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
  user: { name: string; phone: string; email?: string } | null
  signIn: (phone: string, name?: string) => void
  signOut: () => void
}

export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      signIn: (phone, name = 'Ananya') => set({ user: { name, phone } }),
      signOut: () => set({ user: null }),
    }),
    { name: 'haat-auth', version: 1 },
  ),
)

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface AuthState { signedIn: boolean; login: () => void; logout: () => void }

/** demo session: starts signed in so the cabinet is visible without a backend */
export const useAuth = create<AuthState>()(persist((set) => ({
  signedIn: true,
  login: () => set({ signedIn: true }),
  logout: () => set({ signedIn: false }),
}), { name: 'stroy-seller-auth' }))

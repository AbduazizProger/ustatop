import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DistrictId } from '../../catalog/domain/entities'

export type NotificationChannel = 'push' | 'sms' | 'promo' | 'email'

interface Preferences {
  districtId: DistrictId
  favorites: number[]
  followedStores: number[]
  language: string
  /** desktop sidebar held open; otherwise it expands only on hover */
  sidebarPinned: boolean
  channels: Record<NotificationChannel, boolean>
  setDistrict: (id: DistrictId) => void
  toggleFavorite: (productId: number) => boolean
  toggleStore: (storeId: number) => boolean
  setLanguage: (language: string) => void
  toggleSidebarPin: () => void
  setChannel: (channel: NotificationChannel, on: boolean) => void
}

const toggle = (list: number[], id: number) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id])

export const usePreferences = create<Preferences>()(
  persist(
    (set, get) => ({
      districtId: 'chilonzor',
      favorites: [11, 24],
      followedStores: [],
      language: 'uz',
      sidebarPinned: false,
      channels: { push: true, sms: true, promo: false, email: false },
      setDistrict: (districtId) => set({ districtId }),
      toggleFavorite: (id) => { set({ favorites: toggle(get().favorites, id) }); return get().favorites.includes(id) },
      toggleStore: (id) => { set({ followedStores: toggle(get().followedStores, id) }); return get().followedStores.includes(id) },
      setLanguage: (language) => set({ language }),
      toggleSidebarPin: () => set((s) => ({ sidebarPinned: !s.sidebarPinned })),
      setChannel: (channel, on) => set((s) => ({ channels: { ...s.channels, [channel]: on } })),
    }),
    { name: 'stroy-preferences' },
  ),
)

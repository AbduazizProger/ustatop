import { create } from 'zustand'
import type { Campaign } from '../domain/entities'

interface AdState {
  balance: number
  campaigns: Campaign[]
  add: (campaign: Campaign) => void
  toggle: (id: number) => void
}

export const useAds = create<AdState>()((set) => ({
  balance: 0,
  campaigns: [],
  add: (campaign) => set((s) => ({ campaigns: [campaign, ...s.campaigns] })),
  toggle: (id) => set((s) => ({ campaigns: s.campaigns.map((c) => (c.id === id ? { ...c, status: c.status === 'on' ? 'finished' : 'on' } : c)) })),
}))

import { create } from 'zustand'
import type { Balance, Payout } from '../domain/entities'

export const useFinance = create<{ balance: Balance; payouts: Payout[] }>()(() => ({ balance: undefined as unknown as Balance, payouts: [] }))

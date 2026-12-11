import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order } from '../domain/entities'

interface OrderState {
  orders: Order[]
  /** numbers created by the latest checkout, for the confirmation page */
  lastPlaced: number[]
  add: (orders: Order[]) => void
  update: (no: number, patch: Partial<Order>) => void
  clear: () => void
}

export const useOrders = create<OrderState>()(persist((set) => ({
  orders: [],
  lastPlaced: [],
  add: (placed) => set((s) => ({ orders: [...[...placed].reverse(), ...s.orders], lastPlaced: placed.map((o) => o.no) })),
  update: (no, patch) => set((s) => ({ orders: s.orders.map((o) => (o.no === no ? { ...o, ...patch } : o)) })),
  clear: () => set({ orders: [], lastPlaced: [] }),
}), { name: 'stroy-orders' }))

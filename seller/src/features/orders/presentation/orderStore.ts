import { create } from 'zustand'
import { clock } from '../../../shared/lib/format'
import type { Order } from '../domain/entities'
import { handoverCode } from '../domain/rules'

export type OrderTab = 'new' | 'accepted' | 'warehouse' | 'archive'

interface OrderState {
  orders: Order[]
  tab: OrderTab
  setTab: (tab: OrderTab) => void
  accept: (no: number) => void
  reject: (no: number, reason: string) => void
  handOver: (no: number) => void
  setPartial: (no: number, index: number, qty: number) => void
}

export const useOrders = create<OrderState>()((set) => {
  const patch = (no: number, change: (o: Order) => Partial<Order>) =>
    set((s) => ({ orders: s.orders.map((o) => (o.no === no ? { ...o, ...change(o) } : o)) }))
  return {
    orders: [],
    tab: 'new',
    setTab: (tab) => set({ tab }),
    accept: (no) => patch(no, () => ({ status: 'accepted', due: 'Bugun, 17:00 gacha', code: handoverCode(no) })),
    reject: (no, rejectReason) => patch(no, () => ({ status: 'rejected', rejectReason })),
    handOver: (no) => patch(no, () => ({ status: 'warehouse', receivedAt: `Bugun, ${clock()}` })),
    setPartial: (no, index, qty) => patch(no, (o) => ({ partial: { ...o.partial, [index]: qty } })),
  }
})

export const useNewOrderCount = () => useOrders((s) => s.orders.filter((o) => o.status === 'new').length)

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultShip, type CartLine, type PaymentMethod, type ShipChoice } from '../domain/entities'
import type { BaseId } from '../../catalog/domain/entities'

interface CartState {
  lines: CartLine[]
  shipping: Record<BaseId, ShipChoice>
  promo: string | null
  payment: PaymentMethod
  add: (line: CartLine) => void
  setQty: (index: number, qty: number) => void
  setBase: (index: number, baseId: BaseId) => void
  remove: (index: number) => void
  setShip: (baseId: BaseId, patch: Partial<ShipChoice>) => void
  setPromo: (promo: string | null) => void
  setPayment: (payment: PaymentMethod) => void
  reset: () => void
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      shipping: {},
      promo: null,
      payment: 'click',
      add: (line) => set((s) => {
        const same = s.lines.findIndex((l) => l.productId === line.productId && l.baseId === line.baseId)
        return { lines: same < 0 ? [...s.lines, line] : s.lines.map((l, i) => (i === same ? { ...l, qty: l.qty + line.qty } : l)) }
      }),
      setQty: (index, qty) => set((s) => ({ lines: s.lines.map((l, i) => (i === index ? { ...l, qty } : l)) })),
      setBase: (index, baseId) => set((s) => ({ lines: s.lines.map((l, i) => (i === index ? { ...l, baseId } : l)) })),
      remove: (index) => set((s) => ({ lines: s.lines.filter((_, i) => i !== index) })),
      setShip: (baseId, patch) => set((s) => ({ shipping: { ...s.shipping, [baseId]: { ...defaultShip, ...s.shipping[baseId], ...patch } } })),
      setPromo: (promo) => set({ promo }),
      setPayment: (payment) => set({ payment }),
      reset: () => set({ lines: [], shipping: {}, promo: null }),
    }),
    { name: 'stroy-cart' },
  ),
)

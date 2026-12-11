import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AccountData, Address, Notification, PaymentCard, User } from '../domain/entities'

interface AccountState extends Omit<AccountData, 'estimates'> {
  user: User | null
  signIn: (user: User, data: AccountData) => void
  signOut: () => void
  updateUser: (patch: Partial<User>) => void
  saveAddress: (address: Omit<Address, 'id'> & { id?: number }) => number
  removeAddress: (id: number) => void
  addCard: (card: Omit<PaymentCard, 'id' | 'isDefault'>) => void
  makeDefaultCard: (id: number) => void
  removeCard: (id: number) => void
  readNotification: (id?: number) => void
  notify: (notification: Omit<Notification, 'id' | 'read'>) => void
}

const empty: Omit<AccountData, 'estimates'> = { addresses: [], cards: [], notifications: [] }

/** keeps exactly one default item in the list */
const withDefault = <T extends { id: number; isDefault: boolean }>(list: T[], preferred?: number) => {
  const id = preferred ?? (list.find((x) => x.isDefault) ?? list[0])?.id
  return list.map((x) => ({ ...x, isDefault: x.id === id }))
}

export const useAccount = create<AccountState>()(
  persist(
    (set) => ({
      user: null,
      ...empty,
      signIn: (user, { addresses, cards, notifications }) => set({ user, addresses, cards, notifications }),
      signOut: () => set({ user: null, ...empty }),
      updateUser: (patch) => set((s) => ({ user: s.user && { ...s.user, ...patch } })),
      saveAddress: (address) => {
        const id = address.id ?? Date.now()
        set((s) => {
          const next = { ...address, id }
          const list = s.addresses.some((a) => a.id === id) ? s.addresses.map((a) => (a.id === id ? next : a)) : [...s.addresses, next]
          return { addresses: withDefault(list, next.isDefault ? id : undefined) }
        })
        return id
      },
      removeAddress: (id) => set((s) => ({ addresses: withDefault(s.addresses.filter((a) => a.id !== id)) })),
      addCard: (card) => set((s) => ({ cards: withDefault([...s.cards, { ...card, id: Date.now(), isDefault: false }]) })),
      makeDefaultCard: (id) => set((s) => ({ cards: withDefault(s.cards, id) })),
      removeCard: (id) => set((s) => ({ cards: withDefault(s.cards.filter((c) => c.id !== id)) })),
      notify: (n) => set((s) => ({ notifications: [{ ...n, id: Date.now(), read: false }, ...s.notifications] })),
      readNotification: (id) => set((s) => ({ notifications: s.notifications.map((n) => (id === undefined || n.id === id ? { ...n, read: true } : n)) })),
    }),
    { name: 'stroy-account' },
  ),
)

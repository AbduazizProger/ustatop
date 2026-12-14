import { create } from 'zustand'
import type { Notification } from '../domain/entities'

interface NotificationState { items: Notification[]; markRead: (id: number) => void }

export const useNotifications = create<NotificationState>()((set) => ({
  items: [],
  markRead: (id) => set((s) => ({ items: s.items.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
}))

export const useUnread = () => useNotifications((s) => s.items.filter((n) => !n.read).length)

import type { Order } from './entities'

export const ACCEPT_WINDOW_MS = 15 * 60_000

export const itemsTotal = (o: Order) => o.items.reduce((sum, i) => sum + i.qty * i.price, 0)
/** what the seller is paid: warehouse shortages are subtracted */
export const orderSum = (o: Order) => itemsTotal(o) - (o.shortage?.sum ?? 0)
export const timeLeft = (o: Order, now: number) => Math.max(0, ACCEPT_WINDOW_MS - (now - (o.createdAt ?? 0)))
export const isArchived = (o: Order) => o.status === 'done' || o.status === 'rejected'
export const handoverCode = (no: number) => String(1000 + ((no * 37) % 9000))

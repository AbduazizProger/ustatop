import type { PaymentMethod, ShipMode } from '../../cart/domain/entities'
import type { BaseId } from '../../catalog/domain/entities'

export interface OrderItem { productId: number; qty: number; price: number }

/** -1 cancelled, 1 stores delivering, 2 collected, 3 on the way / ready, 4 done */
export type OrderStatus = -1 | 1 | 2 | 3 | 4

export interface Order {
  no: number
  date: string
  baseId: BaseId
  mode: ShipMode
  items: OrderItem[]
  shipping: number
  discount?: number
  status: OrderStatus
  fromEstimate?: boolean
  pickupCode?: string
  slot?: string
  address?: string
  payment: PaymentMethod
  returnRequested?: boolean
  reviewed?: boolean
}

export type NewOrder = Omit<Order, 'no' | 'date' | 'status' | 'pickupCode'>

export const itemsTotal = (o: Order) => o.items.reduce((a, i) => a + i.qty * i.price, 0)
export const orderTotal = (o: Order) => itemsTotal(o) + o.shipping - (o.discount ?? 0)
export const isActive = (o: Order) => o.status >= 0 && o.status < 4
export const canCancel = (o: Order) => o.status === 1

export const orderSteps = (mode: ShipMode) => [
  'Buyurtma qabul qilindi',
  'Do‘konlar tovarni skladga olib kelmoqda',
  'Skladda yig‘ildi',
  mode === 'delivery' ? 'Yo‘lda' : 'Olib ketishga tayyor',
  mode === 'delivery' ? 'Yetkazildi' : 'Olib ketildi',
]

export type OrderStatus = 'new' | 'accepted' | 'warehouse' | 'done' | 'rejected'

export interface OrderItem { productId: number; qty: number; price: number }

export interface Order {
  no: number
  time: string
  day: string
  status: OrderStatus
  items: OrderItem[]
  paid: boolean
  /** delivery or pickup, with the district */
  delivery: string
  createdAt?: number
  due?: string
  code?: string
  fromEstimate?: boolean
  receivedAt?: string
  shortage?: { sum: number; text: string }
  rejectReason?: string
  /** item index → quantity the seller actually has */
  partial?: Record<number, number>
}

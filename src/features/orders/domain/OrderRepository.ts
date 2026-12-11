import type { NewOrder, Order } from './entities'

export interface OrderRepository {
  /** history of the customer with this phone number */
  list(phone: string): Promise<Order[]>
  place(orders: NewOrder[], lastNo: number): Promise<Order[]>
}

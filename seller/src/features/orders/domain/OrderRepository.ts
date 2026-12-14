import type { Order } from './entities'

export interface OrderRepository { list(): Promise<Order[]> }

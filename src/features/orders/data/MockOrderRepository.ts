import { DEMO_PHONE } from '../../account/data/demo'
import type { NewOrder, Order } from '../domain/entities'
import type { OrderRepository } from '../domain/OrderRepository'

const seed: Order[] = [
  {
    no: 1052, date: '8-noyabr, 11:20', baseId: 'qoyliq', mode: 'delivery', status: 3, fromEstimate: true, shipping: 285000, payment: 'click',
    slot: 'Bugun, 14:00–17:00', address: 'Chilonzor, 9-kvartal, 14-uy, 32-xonadon',
    items: [{ productId: 1, qty: 40, price: 51500 }, { productId: 3, qty: 3, price: 183000 }],
  },
  {
    no: 1047, date: '2-noyabr, 16:05', baseId: 'sergeli', mode: 'pickup', status: 4, shipping: 0, payment: 'naqd', pickupCode: '4821',
    items: [{ productId: 24, qty: 2, price: 385000 }, { productId: 26, qty: 1, price: 115000 }],
  },
]

export class MockOrderRepository implements OrderRepository {
  async list(phone: string) {
    return phone === DEMO_PHONE ? seed : []
  }

  async place(orders: NewOrder[], lastNo: number) {
    const time = new Date().toTimeString().slice(0, 5)
    const last = Math.max(lastNo, ...seed.map((o) => o.no))
    return orders.map((o, i): Order => ({
      ...o,
      no: last + 1 + i,
      date: `Bugun, ${time}`,
      status: 1,
      pickupCode: o.mode === 'pickup' ? String(1000 + Math.floor(Math.random() * 9000)) : undefined,
    }))
  }
}

import type { Order } from '../domain/entities'
import type { OrderRepository } from '../domain/OrderRepository'

const items = (...list: [number, number, number][]) => list.map(([productId, qty, price]) => ({ productId, qty, price }))

export class MockOrderRepository implements OrderRepository {
  async list(): Promise<Order[]> {
    return [
      { no: 1061, time: '14:32', day: 'Bugun', status: 'new', createdAt: Date.now() - 5.4 * 60_000, items: items([1, 20, 48000], [2, 2, 170000]), fromEstimate: true, paid: true, delivery: 'Yetkazish · Chilonzor tumani', due: 'Bugun, 17:00 gacha' },
      { no: 1060, time: '12:10', day: 'Bugun', status: 'accepted', items: items([3, 30, 63000], [4, 10, 66000]), paid: true, delivery: 'Olib ketish', due: 'Bugun, 16:00 gacha', code: '7342' },
      { no: 1059, time: '11:02', day: 'Bugun', status: 'accepted', items: items([7, 24, 72000], [11, 6, 41000]), paid: false, delivery: 'Yetkazish · Yunusobod', due: 'Bugun, 18:00 gacha', code: '5190' },
      { no: 1057, time: '17:40', day: 'Kecha', status: 'warehouse', items: items([5, 12, 52000]), paid: true, delivery: 'Olib ketish', receivedAt: 'Kecha, 18:05' },
      { no: 1056, time: '15:15', day: 'Kecha', status: 'warehouse', items: items([1, 40, 48000]), paid: true, delivery: 'Yetkazish · Sergeli', receivedAt: 'Kecha, 16:20', shortage: { sum: 48000, text: 'Sklad 39 qop qabul qildi: 1 qop yirtilgan. Summa 48 000 so‘mga kamaydi.' } },
      { no: 1050, time: '10:05', day: '18-noyabr', status: 'done', items: items([3, 50, 63000], [6, 4, 106000]), paid: true, delivery: 'Yetkazish · Mirobod' },
      { no: 1046, time: '16:40', day: '16-noyabr', status: 'done', items: items([7, 40, 72000]), paid: true, delivery: 'Olib ketish' },
      { no: 1043, time: '09:12', day: '15-noyabr', status: 'rejected', items: items([8, 60, 26000]), paid: true, delivery: 'Yetkazish · Uchtepa', rejectReason: 'Omborda yo‘q' },
    ]
  }
}

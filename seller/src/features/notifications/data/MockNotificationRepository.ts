import type { Notification } from '../domain/entities'
import type { NotificationRepository } from '../domain/NotificationRepository'

export class MockNotificationRepository implements NotificationRepository {
  async list(): Promise<Notification[]> {
    return [
      { id: 1, icon: 'doc', title: 'Yangi buyurtma №1061', text: 'Sement va qum · 1 300 000 so‘m · 15 daqiqada javob bering', time: '5 daqiqa oldin', read: false, link: '/buyurtma/1061' },
      { id: 2, icon: 'wh', title: 'Sklad №1056 ni qabul qildi', text: '39 qop qabul qilindi, 1 qop shikastlangan', time: 'Kecha, 16:20', read: false, link: '/buyurtma/1056' },
      { id: 3, icon: 'box', title: 'Akril bo‘yoq moderatsiyada', text: 'Odatda 2 soat ichida tekshiriladi', time: 'Kecha', read: true, link: '/tovar/9' },
      { id: 4, icon: 'cash', title: '6 480 000 so‘m to‘landi', text: 'To‘lov topshiriqnomasi №0419', time: '17-noyabr', read: true, link: '/moliya' },
    ]
  }
}

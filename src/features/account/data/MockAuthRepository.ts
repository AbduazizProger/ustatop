import { savedSamples } from '../../estimate/domain/input'
import type { AuthRepository } from '../domain/AuthRepository'
import type { AccountData, User } from '../domain/entities'
import { DEMO_PHONE } from './demo'

const DEMO_USER: User = { name: 'Aziz Karimov', phone: DEMO_PHONE, type: 'shaxs', email: '' }

const demoData: AccountData = {
  estimates: savedSamples,
  addresses: [
    { id: 1, label: 'Uy', districtId: 'chilonzor', text: 'Chilonzor, 9-kvartal, 14-uy, 32-xonadon', note: '4-qavat, lift bor', isDefault: true },
    { id: 2, label: 'Obyekt', districtId: 'yangihayot', text: 'Yangihayot, Sputnik-2 mahallasi, 7-uy', note: 'Yuk mashinasi kira oladi', isDefault: false },
  ],
  cards: [{ id: 1, kind: 'Uzcard', masked: '8600 •••• •••• 4417', expires: '08/28', isDefault: true }],
  notifications: [
    { id: 1, icon: 'truck', title: 'Buyurtma №1052 yo‘lda', text: 'Isuzu, 5 t · haydovchi taxminan 40 daqiqada yetib boradi', time: '12 daqiqa oldin', read: false, to: '/buyurtmalar' },
    { id: 2, icon: 'tag', title: 'Smetangizdagi 2 ta mahsulot arzonladi', text: 'Akril bo‘yoq va laminat · 184 000 so‘m tejaysiz', time: 'Bugun, 09:10', read: false, to: '/smetalarim' },
    { id: 3, icon: 'mega', title: 'Hafta aksiyasi: kafel kleyi 50% arzon', text: 'Kafel House · Yangiobod skladi', time: 'Kecha', read: true, to: '/takliflar' },
    { id: 4, icon: 'check', title: 'Buyurtma №1047 olib ketildi', text: 'Sergeli skladi · sharh qoldirishingiz mumkin', time: '2-noyabr', read: true, to: '/buyurtmalar' },
  ],
}

const welcome: AccountData = {
  estimates: [],
  addresses: [],
  cards: [],
  notifications: [{ id: 1, icon: 'check', title: 'Xush kelibsiz!', text: 'Birinchi buyurtmaga yetkazish bepul (1 000 000 so‘mdan yuqori)', time: 'Hozir', read: false, to: '/takliflar' }],
}

export class MockAuthRepository implements AuthRepository {
  async requestCode() {}

  async verifyCode(phone: string) {
    return phone === DEMO_USER.phone ? DEMO_USER : null
  }

  async getAccount(user: User) {
    return user.phone === DEMO_USER.phone ? demoData : welcome
  }
}

import type { StoreRepository } from '../domain/StoreRepository'

export class MockStoreRepository implements StoreRepository {
  async get() {
    return {
      store: {
        name: 'Stroydom', base: 'qoyliq' as const, rasta: 'C-14', owner: 'Rustam Aliyev', stir: '305112448', rating: 4.8, reviewCount: 126,
        hours: 'Du–Sha 8:00–18:00', bank: 'Kapitalbank', mfo: '01088', account: '2020 8000 •••• •••• 4417',
      },
      settings: { sound: true, sms: true, call: true, report: false },
    }
  }
}

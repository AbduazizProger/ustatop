import type { AdRepository } from '../domain/AdRepository'
import type { Campaign } from '../domain/entities'

export class MockAdRepository implements AdRepository {
  async get() {
    const campaigns: Campaign[] = [
      { id: 1, name: 'Kuzgi ta’mir: gipsli shtukaturka', slot: 'catalog', productId: 3, status: 'on', budget: 500000, spent: 312000, views: 12400, clicks: 380, orders: 21 },
      { id: 2, name: 'Bosh sahifa banneri: gipsokarton', slot: 'banner', productId: 7, status: 'moderation', budget: 1500000, spent: 0, views: 0, clicks: 0, orders: 0 },
      { id: 3, name: 'Kafel kleyi: tovarlar lentasi', slot: 'feed', productId: 5, status: 'finished', budget: 300000, spent: 300000, views: 9800, clicks: 265, orders: 14 },
    ]
    return { balance: 1200000, campaigns }
  }
}

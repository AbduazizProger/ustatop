import { Catalog } from '../domain/Catalog'
import type { CatalogRepository } from '../domain/CatalogRepository'
import type { Offer, Product } from '../domain/entities'
import { alternativeGroups, bases, categories, districts, products, stores } from './catalog.mock'
import { banners, faq, promotions, reviews } from './content.mock'

/** exterior-works goods are not sold yet */
const HIDDEN_CATEGORIES = ['gisht', 'tom', 'metall', 'yogoch', 'izol']
const HIDDEN_PRODUCTS = [4, 8, 27]

/** deterministic sample offers, until the backend provides real ones */
function offersFor(p: Product): Offer[] {
  return bases.flatMap((base, i) => {
    if ((p.id * 31 + i * 17) % 7 === 0 && i > 0) return []
    const local = stores.filter((s) => s.baseId === base.id)
    const raw = p.price * (0.95 + ((p.id * 13 + i * 29) % 12) / 100)
    const step = p.price < 20000 ? 50 : 500
    return [{
      baseId: base.id,
      storeId: local[(p.id + i) % local.length].id,
      price: Math.round(raw / step) * step,
      prepHours: [2, 3, 4, 5, 8, 20][(p.id + i * 3) % 6],
      unconfirmed: !!p.unconfirmed || (p.id * 5 + i) % 13 === 0,
      inStock: (p.id * 7 + i) % 17 !== 0,
    }]
  })
}

export class MockCatalogRepository implements CatalogRepository {
  async getCatalog() {
    const visible = products.filter((p) => !HIDDEN_PRODUCTS.includes(p.id) && !HIDDEN_CATEGORIES.includes(p.categoryId))
    return new Catalog({
      bases,
      stores,
      districts,
      categories: categories.filter((c) => !HIDDEN_CATEGORIES.includes(c.id)),
      products: visible,
      offers: Object.fromEntries(visible.map((p) => [p.id, offersFor(p)])),
      alternativeGroups,
    })
  }

  async getContent() {
    return { banners, promotions, reviews, faq }
  }
}

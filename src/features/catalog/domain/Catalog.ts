import type { Base, BaseId, Category, District, DistrictId, Offer, Product, Store } from './entities'

interface CatalogData {
  bases: Base[]
  stores: Store[]
  districts: District[]
  categories: Category[]
  products: Product[]
  offers: Record<number, Offer[]>
  alternativeGroups: number[][]
}

const find = <T extends { id: unknown }>(list: T[], id: T['id']): T => {
  const item = list.find((x) => x.id === id)
  if (!item) throw new Error(`Unknown id: ${String(id)}`)
  return item
}

/** read model over the reference data, with the lookups and pricing rules the app needs */
export class Catalog {
  constructor(private readonly data: CatalogData) {}

  get bases() { return this.data.bases }
  get stores() { return this.data.stores }
  get districts() { return this.data.districts }
  get categories() { return this.data.categories }
  get products() { return this.data.products }

  product = (id: number) => find(this.data.products, id)
  findProduct = (id: number) => this.data.products.find((p) => p.id === id)
  base = (id: BaseId) => find(this.data.bases, id)
  store = (id: number) => find(this.data.stores, id)
  district = (id: DistrictId) => find(this.data.districts, id)
  category = (id: string) => find(this.data.categories, id)

  offers = (productId: number) => this.data.offers[productId] ?? []
  offerAt = (productId: number, baseId: BaseId) => this.offers(productId).find((o) => o.baseId === baseId)
  /** cheapest offer that is in stock */
  minOffer = (productId: number): Offer => {
    const all = this.offers(productId)
    return all.filter((o) => o.inStock).sort((a, b) => a.price - b.price)[0] ?? all[0]
  }
  maxPrice = (productId: number) => Math.max(...this.offers(productId).map((o) => o.price))
  alternatives = (productId: number) => this.data.alternativeGroups.find((g) => g.includes(productId)) ?? [productId]

  distanceKm = (districtId: DistrictId, baseId: BaseId) => {
    const d = this.district(districtId)
    const b = this.base(baseId)
    return Math.max(2, Math.round(Math.hypot(b.x - d.x, b.y - d.y) * 1.3))
  }
  nearestBase = (districtId: DistrictId) => [...this.bases].sort((a, b) => this.distanceKm(districtId, a.id) - this.distanceKm(districtId, b.id))[0]
}

export const minQty = (p: Product) => p.minQty ?? p.step
export const discountPercent = (p: Product) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0)

export function readyLabel(prepHours: number, now = new Date()) {
  if (prepHours >= 24) return 'Indinga 10:00 dan'
  const at = now.getHours() + prepHours
  return at <= 18 ? `Bugun ${at}:00 dan` : 'Ertaga 10:00 dan'
}

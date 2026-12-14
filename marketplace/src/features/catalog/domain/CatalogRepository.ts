import type { Catalog } from './Catalog'
import type { Banner, Faq, Promotion, Review } from './content'

export interface Content { banners: Banner[]; promotions: Promotion[]; reviews: Review[]; faq: Faq[] }

export interface CatalogRepository {
  getCatalog(): Promise<Catalog>
  getContent(): Promise<Content>
}

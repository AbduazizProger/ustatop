import { searchKey } from '../../../shared/lib/format'
import type { Catalog } from './Catalog'
import type { Product } from './entities'

export type SortId = 'pop' | 'cheap' | 'dear' | 'rate'
export interface CatalogFilter { query: string; categoryId: string; baseId: string; inStockOnly: boolean; sort: SortId; maxPrice: string }

export const emptyFilter: CatalogFilter = { query: '', categoryId: 'all', baseId: 'all', inStockOnly: false, sort: 'pop', maxPrice: '' }

export const activeFilterCount = (f: CatalogFilter) =>
  [f.baseId !== 'all', f.inStockOnly, f.maxPrice !== '', f.sort !== 'pop'].filter(Boolean).length

export function searchProducts(catalog: Catalog, f: CatalogFilter): Product[] {
  const query = searchKey(f.query)
  const price = (p: Product) => catalog.minOffer(p.id).price
  const sorters: Record<SortId, (a: Product, b: Product) => number> = {
    pop: (a, b) => b.weeklyOrders - a.weeklyOrders,
    cheap: (a, b) => price(a) - price(b),
    dear: (a, b) => price(b) - price(a),
    rate: (a, b) => b.rating - a.rating,
  }
  const matches = catalog.products.filter((p) => {
    const offers = catalog.offers(p.id)
    return (f.categoryId === 'all' || p.categoryId === f.categoryId)
      && (!query || searchKey(`${p.name} ${p.spec} ${catalog.category(p.categoryId).name}`).includes(query))
      && (f.baseId === 'all' || offers.some((o) => o.baseId === f.baseId && (!f.inStockOnly || o.inStock)))
      && (!f.inStockOnly || offers.some((o) => o.inStock))
      && (!f.maxPrice || price(p) <= Number(f.maxPrice))
  }).sort(sorters[f.sort])
  // sponsored products are listed first (and labelled as ads)
  return [...matches.filter((p) => p.sponsor), ...matches.filter((p) => !p.sponsor)]
}

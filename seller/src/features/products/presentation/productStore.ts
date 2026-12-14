import { create } from 'zustand'
import type { Product, ProductStatus } from '../domain/entities'

export type ProductFilter = 'all' | ProductStatus | 'noNorm'
export const matches = (filter: ProductFilter) => (p: Product) =>
  filter === 'all' || (filter === 'noNorm' ? p.hasNorm === false : p.status === filter)

interface ProductState {
  products: Product[]
  filter: ProductFilter
  query: string
  setFilter: (filter: ProductFilter) => void
  setQuery: (query: string) => void
  add: (product: Product) => void
  update: (id: number, patch: Partial<Product>) => void
}

export const useProducts = create<ProductState>()((set) => ({
  products: [],
  filter: 'all',
  query: '',
  setFilter: (filter) => set({ filter }),
  setQuery: (query) => set({ query }),
  add: (product) => set((s) => ({ products: [product, ...s.products] })),
  update: (id, patch) => set((s) => ({ products: s.products.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
}))

import { create } from 'zustand'
import { emptyFilter, type CatalogFilter } from '../domain/search'

interface CatalogState {
  filter: CatalogFilter
  patch: (patch: Partial<CatalogFilter>) => void
  reset: () => void
}

export const useCatalogFilter = create<CatalogState>((set) => ({
  filter: emptyFilter,
  patch: (patch) => set((s) => ({ filter: { ...s.filter, ...patch } })),
  reset: () => set({ filter: emptyFilter }),
}))

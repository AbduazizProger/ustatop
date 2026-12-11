import { create } from 'zustand'

export type ViewId = 'iso' | 'top' | 'inside'

interface UiState {
  selectedId: string | null
  dragging: boolean
  view: ViewId
  viewNonce: number
  select: (id: string | null) => void
  setDragging: (v: boolean) => void
  setView: (v: ViewId) => void
}

export const useUi = create<UiState>((set, get) => ({
  selectedId: null,
  dragging: false,
  view: 'iso',
  viewNonce: 0,
  select: (selectedId) => set({ selectedId }),
  setDragging: (dragging) => set({ dragging }),
  setView: (view) => set({ view, viewNonce: get().viewNonce + 1 }),
}))

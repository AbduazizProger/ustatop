import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultInput, type EstimateInput, type LineOverride, type SavedEstimate } from '../domain/input'

interface EstimateState {
  input: EstimateInput
  overrides: Record<string, LineOverride>
  saved: SavedEstimate[]
  /** set when the job post form should be prefilled from the estimate */
  attachToPost: boolean
  set: (patch: Partial<EstimateInput>) => void
  override: (key: string, patch: LineOverride) => void
  save: (title: string) => void
  open: (id: number) => void
  remove: (id: number) => void
  setAttachToPost: (on: boolean) => void
}

export const useEstimate = create<EstimateState>()(
  persist(
    (set) => ({
      input: defaultInput,
      overrides: {},
      saved: [],
      attachToPost: false,
      set: (patch) => set((s) => ({ input: { ...s.input, ...patch } })),
      override: (key, patch) => set((s) => ({ overrides: { ...s.overrides, [key]: { ...s.overrides[key], ...patch } } })),
      save: (title) => set((s) => ({ saved: [{ id: Date.now(), title, date: 'Bugun', input: s.input, overrides: s.overrides }, ...s.saved] })),
      open: (id) => set((s) => {
        const found = s.saved.find((x) => x.id === id)
        return found ? { input: found.input, overrides: found.overrides } : s
      }),
      remove: (id) => set((s) => ({ saved: s.saved.filter((x) => x.id !== id) })),
      setAttachToPost: (attachToPost) => set({ attachToPost }),
    }),
    { name: 'stroy-estimate', partialize: (s) => ({ input: s.input, overrides: s.overrides, saved: s.saved }) },
  ),
)

import { create } from 'zustand'
import { BASES, type SettingKey, type Settings, type Store } from '../domain/entities'

interface StoreState {
  store: Store
  settings: Settings
  open: boolean
  setOpen: (open: boolean) => void
  update: (patch: Partial<Store>) => void
  setSetting: (key: SettingKey, value: boolean) => void
}

/** filled from StoreRepository before the first render */
export const useStore = create<StoreState>()((set) => ({
  store: undefined as unknown as Store,
  settings: undefined as unknown as Settings,
  open: true,
  setOpen: (open) => set({ open }),
  update: (patch) => set((s) => ({ store: { ...s.store, ...patch } })),
  setSetting: (key, value) => set((s) => ({ settings: { ...s.settings, [key]: value } })),
}))

export const useBase = () => BASES[useStore((s) => s.store.base)]
export const useStoreLine = () => {
  const name = useStore((s) => s.store.name)
  return `${name} · ${useBase().short}`
}

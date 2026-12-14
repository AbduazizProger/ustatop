import type { Settings, Store } from './entities'

export interface StoreRepository {
  get(): Promise<{ store: Store; settings: Settings }>
}

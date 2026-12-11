import { createContext, useContext } from 'react'
import type { AuthRepository } from '../features/account/domain/AuthRepository'
import type { Catalog } from '../features/catalog/domain/Catalog'
import type { CatalogRepository, Content } from '../features/catalog/domain/CatalogRepository'
import type { MasterDirectory, MasterRepository } from '../features/masters/domain/MasterRepository'
import type { OrderRepository } from '../features/orders/domain/OrderRepository'

export interface Repositories { catalog: CatalogRepository; masters: MasterRepository; orders: OrderRepository; auth: AuthRepository }

/** everything the UI can reach: repository contracts plus the reference data loaded at start-up */
export interface Services { repositories: Repositories; catalog: Catalog; content: Content; directory: MasterDirectory }

export const ServicesContext = createContext<Services | null>(null)

export function useServices() {
  const services = useContext(ServicesContext)
  if (!services) throw new Error('ServicesContext is missing')
  return services
}
export const useCatalog = () => useServices().catalog

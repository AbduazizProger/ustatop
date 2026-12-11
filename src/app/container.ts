// composition root: the only place that knows which data implementations are used
import { MockAuthRepository } from '../features/account/data/MockAuthRepository'
import { MockCatalogRepository } from '../features/catalog/data/MockCatalogRepository'
import { MockMasterRepository } from '../features/masters/data/MockMasterRepository'
import { MockOrderRepository } from '../features/orders/data/MockOrderRepository'
import type { Repositories, Services } from './services'

const repositories: Repositories = {
  catalog: new MockCatalogRepository(),
  masters: new MockMasterRepository(),
  orders: new MockOrderRepository(),
  auth: new MockAuthRepository(),
}

export async function loadServices(): Promise<Services> {
  const [catalog, content, directory] = await Promise.all([
    repositories.catalog.getCatalog(),
    repositories.catalog.getContent(),
    repositories.masters.getDirectory(),
  ])
  return { repositories, catalog, content, directory }
}

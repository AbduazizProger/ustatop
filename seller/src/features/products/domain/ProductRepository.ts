import type { Product } from './entities'

export interface ProductRepository { list(): Promise<Product[]> }

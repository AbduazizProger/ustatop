import type { Review } from './entities'

export interface ReviewRepository { list(): Promise<Review[]> }

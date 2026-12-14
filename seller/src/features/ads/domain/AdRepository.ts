import type { Campaign } from './entities'

export interface AdRepository { get(): Promise<{ balance: number; campaigns: Campaign[] }> }

import type { Balance, Payout } from './entities'

export interface FinanceRepository { get(): Promise<{ balance: Balance; payouts: Payout[] }> }

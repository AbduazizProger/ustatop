import type { Master, SpecId } from './entities'

export interface MasterDirectory { masters: Master[]; specialties: Record<SpecId, string> }
export interface MasterRepository { getDirectory(): Promise<MasterDirectory> }

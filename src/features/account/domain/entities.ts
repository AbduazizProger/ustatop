import type { DistrictId } from '../../catalog/domain/entities'
import type { SavedEstimate } from '../../estimate/domain/input'

export type AccountType = 'shaxs' | 'kompaniya' | 'usta'
export const ACCOUNT_TYPE_LABEL: Record<AccountType, string> = { shaxs: 'Jismoniy shaxs', kompaniya: 'Kompaniya · B2B', usta: 'Usta' }

export interface Company {
  name: string
  stir: string
  director?: string
  address?: string
  bank?: string
  mfo?: string
  account?: string
  vat: boolean
  status: 'Tekshiruvda' | 'Tasdiqlangan'
}

export interface User { name: string; phone: string; type: AccountType; email: string; company?: Company }
export interface Address { id: number; label: string; districtId: DistrictId; text: string; note: string; isDefault: boolean }
export interface PaymentCard { id: number; kind: 'Uzcard' | 'Humo'; masked: string; expires: string; isDefault: boolean }
export interface Notification { id: number; icon: 'truck' | 'tag' | 'mega' | 'check'; title: string; text: string; time: string; read: boolean; to: string }

export interface AccountData { addresses: Address[]; cards: PaymentCard[]; notifications: Notification[]; estimates: SavedEstimate[] }

export const defaultOf = <T extends { isDefault: boolean }>(list: T[]): T | undefined => list.find((x) => x.isDefault) ?? list[0]

export function cardKind(number: string): PaymentCard['kind'] | null {
  return number.startsWith('8600') ? 'Uzcard' : number.startsWith('9860') ? 'Humo' : null
}

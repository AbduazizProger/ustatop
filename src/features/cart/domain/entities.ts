import type { BaseId } from '../../catalog/domain/entities'

export interface CartLine { productId: number; baseId: BaseId; qty: number; fromEstimate?: boolean }
export type ShipMode = 'pickup' | 'delivery'
export interface ShipChoice { mode: ShipMode; slot: number; unload: boolean }
export type PaymentMethod = 'click' | 'payme' | 'karta' | 'naqd'

export const DELIVERY_SLOTS = ['Bugun, 16:00–19:00', 'Ertaga, 9:00–12:00', 'Ertaga, 14:00–18:00', 'Indinga, 9:00–12:00']
export const PAYMENT_LABEL: Record<PaymentMethod, string> = { click: 'Click', payme: 'Payme', karta: 'Uzcard / Humo karta', naqd: 'Naqd yoki terminal' }
export const defaultShip: ShipChoice = { mode: 'pickup', slot: 0, unload: false }

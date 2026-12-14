export type BaseId = string
export type DistrictId = string

/** a construction market with a STROY warehouse inside */
export interface Base { id: BaseId; name: string; short: string; address: string; hours: string; x: number; y: number; storeCount: number }
export interface Store { id: number; name: string; baseId: BaseId; rating: number; reviewCount: number; since: number }
export interface District { id: DistrictId; name: string; x: number; y: number }
export interface Category { id: string; name: string; short: string; art: string }

export interface Product {
  id: number
  categoryId: string
  name: string
  spec: string
  price: number
  oldPrice?: number
  unit: string
  /** kg per unit */
  weight: number
  art: string
  weeklyOrders: number
  rating: number
  reviewCount: number
  step: number
  minQty?: number
  sponsor?: string
  isNew?: boolean
  isHit?: boolean
  unconfirmed?: boolean
}

/** product × base: what one store sells it for */
export interface Offer {
  baseId: BaseId
  storeId: number
  price: number
  /** hours until the goods reach the warehouse */
  prepHours: number
  unconfirmed: boolean
  inStock: boolean
}

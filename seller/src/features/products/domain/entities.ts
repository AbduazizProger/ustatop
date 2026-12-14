import type { Art } from '../../../shared/ui/Illustration'

export type CategoryId = 'sement' | 'boyoq' | 'kafel' | 'gkl' | 'oboi' | 'asbob'
export const CATEGORIES: Record<CategoryId, string> = {
  sement: 'Sement va aralashmalar', boyoq: 'Bo‘yoq va grunt', kafel: 'Kafel va pol', gkl: 'Gipsokarton va profil', oboi: 'Oboi va plintus', asbob: 'Asbob-uskunalar',
}

export const UNITS = ['dona', 'qop', 'list', 'm²', 'm³', 'pog. m', 'tonna', 'rulon', 'chelak', 'kanistr'] as const
export type Unit = (typeof UNITS)[number]

export type NormType = 'kgm2' | 'pcm2' | 'lm2' | 'm2m2'
export const NORM_TYPES: Record<NormType, string> = { kgm2: 'kg / m²', pcm2: 'dona / m²', lm2: 'L / m²', m2m2: 'm² / m²' }

/** consumption rate used by the buyers' repair estimate */
export interface Norm { type: NormType; value: string; note: string }

export type ProductStatus = 'sale' | 'stop' | 'moderation' | 'rejected'

export interface Product {
  id: number
  category: CategoryId
  name: string
  price: number
  unit: Unit
  stock: number
  minOrder: number
  /** kg per unit */
  weight: number
  status: ProductStatus
  norm?: Norm
  /** null: the category needs no consumption rate */
  hasNorm: boolean | null
  rejectReason?: string
  art: Art
}

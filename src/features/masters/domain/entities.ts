export type SpecId = 'elektrik' | 'santexnik' | 'kafel' | 'suvoqchi' | 'boyoqchi' | 'brigada' | 'gkl'

export interface Master {
  id: number
  name: string
  spec: SpecId
  rating: number
  reviewCount: number
  years: number
  jobs: number
  district: string
  priceFrom: string
  initials: string
  verified: boolean
  about: string
  services: { name: string; price: string }[]
}

/** a job request ("e'lon") published by a customer */
export interface JobPost { id: number; title: string; spec: SpecId; volume: string; district: string; budget: number; hasEstimate: boolean }

export const SPEC_BY_CATEGORY: Partial<Record<string, SpecId>> = {
  kafel: 'kafel', santex: 'santexnik', elektr: 'elektrik', boyoq: 'boyoqchi', sement: 'suvoqchi', gkl: 'gkl', oboi: 'boyoqchi',
}

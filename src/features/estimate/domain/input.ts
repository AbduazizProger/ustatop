export interface EstimateInput {
  area: number
  height: number
  rooms: number
  baths: number
  doorCount: number
  level: 'gips' | 'sement' | 'none'
  wallFinish: 'boyoq' | 'oboi'
  ceiling: 'boyoq' | 'gkl'
  floor: 'laminat' | 'kafel' | 'none'
  screed: boolean
  bath: boolean
  apron: boolean
  doors: boolean
  works: boolean
  electrics: boolean
  plumbing: boolean
}

export const defaultInput: EstimateInput = {
  area: 65, height: 2.7, rooms: 4, baths: 1, doorCount: 4,
  level: 'gips', wallFinish: 'boyoq', ceiling: 'boyoq', floor: 'laminat',
  screed: true, bath: true, apron: true, doors: true, works: true, electrics: false, plumbing: false,
}

/** the user's choice for one estimate line: another product, another base, or excluded */
export interface LineOverride { productId?: number; baseId?: string; included?: boolean }

export interface SavedEstimate { id: number; title: string; date: string; input: EstimateInput; overrides: Record<string, LineOverride> }

export const savedSamples: SavedEstimate[] = [
  { id: 1, title: 'Kvartira ta’miri, 65 m²', date: '5-noyabr', input: defaultInput, overrides: {} },
  { id: 2, title: 'Hammom va oshxona', date: '28-oktyabr', input: { ...defaultInput, area: 12, rooms: 2, level: 'sement', screed: false, floor: 'none', doors: false }, overrides: {} },
]

/** wall surface, with 15% taken out for doors and windows */
export function wallArea({ area, rooms, height }: EstimateInput) {
  const n = Math.max(1, rooms || 1)
  return n * 4.2 * Math.sqrt((area || 0) / n) * (height || 2.7) * 0.85
}

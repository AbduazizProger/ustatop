export type BaseId = 'qoyliq' | 'yangiobod' | 'sergeli' | 'farhod'

/** a construction market with a STROY warehouse */
export interface Base { name: string; short: string; dock: string; hours: string }

export const BASES: Record<BaseId, Base> = {
  qoyliq: { name: 'Qo‘yliq qurilish bozori', short: 'Qo‘yliq', dock: '3-darvoza, C-blok qabul oynasi', hours: 'Har kuni 8:00–19:00' },
  yangiobod: { name: 'Yangiobod bozori', short: 'Yangiobod', dock: 'B-blok, 2-qabul oynasi', hours: 'Du–Sha 8:00–18:00' },
  sergeli: { name: 'Sergeli qurilish bozori', short: 'Sergeli', dock: 'Asosiy kirish, qabul punkti', hours: 'Har kuni 8:00–19:00' },
  farhod: { name: 'Farhod bozori', short: 'Farhod', dock: 'Qurilish rastasi oxiri', hours: 'Du–Sha 9:00–19:00' },
}

export interface Store {
  name: string
  base: BaseId
  rasta: string
  owner: string
  stir: string
  rating: number
  reviewCount: number
  hours: string
  bank: string
  mfo: string
  account: string
}

export type SettingKey = 'sound' | 'sms' | 'call' | 'report'
export type Settings = Record<SettingKey, boolean>

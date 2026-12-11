// Consumption norms are simplified from common building norms and manufacturer data.
// Every material line carries a note showing how its quantity was derived.
import { quantity } from '../../../shared/lib/format'
import type { Catalog } from '../../catalog/domain/Catalog'
import type { Product } from '../../catalog/domain/entities'
import { wallArea, type EstimateInput, type LineOverride } from './input'

/** labour rates, so'm per unit */
const RATE = { gips: 45000, sement: 52000, prep: 25000, paint: 42000, oboi: 30000, gkl: 120000, screed: 38000, lam: 32000, plinth: 10000, floorTile: 95000, wallTile: 95000, apron: 110000, door: 250000 }

export interface MaterialLine {
  /** stable id of the line inside the estimate */
  key: string
  /** product the norm asks for */
  originalId: number
  /** product actually priced (may be a chosen alternative) */
  product: Product
  qty: number
  note: string
  included: boolean
  baseId: string
  price: number
  unconfirmed: boolean
  total: number
}
export interface WorkLine { name: string; qty: number; unit: string; rate: number }
export interface Section { id: string; title: string; materials: MaterialLine[]; work: WorkLine[]; extra: WorkLine[]; total: number }
export interface Estimate { sections: Section[]; materials: number; work: number; extra: number; reserve: number; total: number; area: number; unconfirmed: number; selected: number }

interface Draft { id: string; title: string; materials: Map<number, { raw: number; note: string }>; work: WorkLine[]; extra: WorkLine[] }

function drafts(input: EstimateInput): Draft[] {
  const sections: Draft[] = []
  const section = (id: string, title: string) => {
    const draft: Draft = { id, title, materials: new Map(), work: [], extra: [] }
    sections.push(draft)
    return draft
  }
  const add = (s: Draft, productId: number, raw: number, note: string) => {
    if (raw <= 0) return
    const line = s.materials.get(productId)
    s.materials.set(productId, line ? { raw: line.raw + raw, note: `${line.note} + ${note}` } : { raw, note })
  }
  const work = (s: Draft, name: string, qty: number, unit: string, rate: number) => { if (qty > 0) s.work.push({ name, qty, unit, rate }) }
  const q = quantity

  const S = input.area || 0
  const H = input.height || 2.7
  const rooms = Math.max(1, input.rooms || 1)
  const baths = input.bath ? Math.max(0, input.baths || 0) : 0
  const perimeter = rooms * 4.2 * Math.sqrt(S / rooms)
  const walls = wallArea(input)
  const wetWalls = baths * 8.4 * H * 0.9 // bathroom 2.0 × 2.2 m
  const wetFloor = baths * 4.4
  const apron = input.apron ? 3 : 0
  const dryWalls = Math.max(0, walls - wetWalls - apron)

  const w = section('walls', 'Devorlar')
  if (input.level === 'gips') {
    add(w, 5, ((walls * 9) / 30) * 1.05, `${q(walls)} m² × 9 kg (1 sm qatlam) ÷ 30 kg +5%`)
    work(w, 'Gipsli shtukaturka, mayaklar bo‘yicha', walls, 'm²', RATE.gips)
  }
  if (input.level === 'sement') {
    add(w, 9, ((walls * 16.8) / 25) * 1.05, `${q(walls)} m² × 1,4 kg/mm × 12 mm ÷ 25 kg`)
    work(w, 'Sement shtukaturka, mayaklar bo‘yicha', walls, 'm²', RATE.sement)
  }
  add(w, 26, (dryWalls * 0.15) / 10, `${q(dryWalls)} m² × 0,15 L ÷ 10 L`)
  if (input.wallFinish === 'boyoq') {
    add(w, 6, (dryWalls * 1.1) / 20, `${q(dryWalls)} m² × 1,1 kg ÷ 20 kg`)
    add(w, 24, (dryWalls * 0.25) / 10, '2 qatlam × 0,125 L/m² ÷ 10 L')
    work(w, 'Shpaklyovka va bo‘yash, 2 qatlam', dryWalls, 'm²', RATE.paint)
  } else {
    add(w, 6, (dryWalls * 0.6) / 20, `tekislash: ${q(dryWalls)} m² × 0,6 kg ÷ 20 kg`)
    add(w, 40, (dryWalls * 1.15) / 10.6, `${q(dryWalls)} m² × 1,15 (naqsh moslash) ÷ 10,6 m²`)
    add(w, 41, dryWalls / 35, `${q(dryWalls)} m² ÷ 35 m²`)
    work(w, 'Devorni tayyorlash (shpaklyovka)', dryWalls, 'm²', RATE.prep)
    work(w, 'Oboi yopishtirish', dryWalls, 'm²', RATE.oboi)
  }

  const c = section('ceil', 'Shift')
  if (input.ceiling === 'gkl') {
    add(c, 38, (S / 3) * 1.1, `${q(S)} m² ÷ 3 m² (list) +10%`)
    add(c, 39, (S * 3.3) / 3, `karkas: ${q(S)} m² × 3,3 m ÷ 3 m`)
    work(c, 'Gipsokarton shift (karkas, montaj, choklar)', S, 'm²', RATE.gkl)
  } else if (input.level !== 'none') {
    add(c, 5, (S * 5) / 30, `tekislash: ${q(S)} m² × 5 kg ÷ 30 kg`)
    work(c, 'Shiftni tekislash', S, 'm²', RATE.gips)
  }
  add(c, 6, (S * 1.1) / 20, `${q(S)} m² × 1,1 kg ÷ 20 kg`)
  add(c, 26, (S * 0.15) / 10, `${q(S)} m² × 0,15 L ÷ 10 L`)
  add(c, 24, (S * 0.25) / 10, '2 qatlam × 0,125 L/m² ÷ 10 L')
  work(c, 'Shiftni shpaklyovka qilish va bo‘yash', S, 'm²', RATE.paint)

  const p = section('floor', 'Pol')
  if (input.screed) {
    add(p, 1, S * 0.4, `styajka 5 sm: ${q(S)} m² × 0,4 qop`)
    add(p, 3, S * 0.06, `${q(S)} m² × 0,06 m³`)
    work(p, 'Styajka quyish, 5 sm', S, 'm²', RATE.screed)
  }
  const dry = Math.max(0, S - wetFloor)
  if (input.floor === 'laminat') {
    add(p, 30, dry * 1.07, `${q(dry)} m² × 1,07 kesish`)
    add(p, 42, (dry * 1.05) / 10, `${q(dry)} m² × 1,05 ÷ 10 m²`)
    work(p, 'Laminat yotqizish', dry, 'm²', RATE.lam)
  }
  if (input.floor === 'kafel') {
    add(p, 28, dry * 1.1, `${q(dry)} m² × 1,1`)
    add(p, 7, (dry * 1.1 * 5) / 25, '5 kg/m² ÷ 25 kg')
    work(p, 'Keramogranit yotqizish', dry, 'm²', RATE.floorTile)
  }
  if (input.floor !== 'none') {
    const plinth = Math.max(0, perimeter - (input.doorCount || 0) * 0.9 - baths * 8.4)
    add(p, 43, (plinth * 1.05) / 2.5, `perimetr ${q(plinth)} m × 1,05 ÷ 2,5 m`)
    work(p, 'Plintus o‘rnatish', plinth, 'm', RATE.plinth)
  }

  if (baths > 0 || apron) {
    const h = section('wet', 'Hammom va oshxona')
    if (baths > 0) {
      add(h, 29, wetWalls * 1.1, `devor: ${baths} × 8,4 m × ${q(H)} m × 0,9 × 1,1`)
      add(h, 28, wetFloor * 1.1, `pol: ${baths} × 4,4 m² × 1,1`)
      add(h, 7, ((wetWalls + wetFloor) * 1.1 * 4.7) / 25, `${q((wetWalls + wetFloor) * 1.1)} m² × 4,7 kg ÷ 25 kg`)
      work(h, 'Hammom devori kafeli', wetWalls, 'm²', RATE.wallTile)
      work(h, 'Hammom poli kafeli', wetFloor, 'm²', RATE.floorTile)
    }
    if (apron) {
      add(h, 29, apron * 1.1, 'oshxona fartugi 3 m² × 1,1')
      add(h, 7, (apron * 1.1 * 4.7) / 25, '3,3 m² × 4,7 kg ÷ 25 kg')
      work(h, 'Oshxona fartugi', apron, 'm²', RATE.apron)
    }
  }

  if (input.doors && input.doorCount > 0) {
    const d = section('open', 'Ichki eshiklar')
    add(d, 34, input.doorCount, 'tanlangan soni')
    work(d, 'Ichki eshik o‘rnatish', input.doorCount, 'dona', RATE.door)
  }

  // not sold in the catalog: indicative lump sums only
  if (input.electrics || input.plumbing) {
    const e = section('eng', 'Elektr va santexnika')
    if (input.electrics) e.extra.push({ name: 'Elektr montaji (kabel, rozetkalar, ish)', qty: S, unit: 'm²', rate: 95000 })
    if (input.plumbing) e.extra.push({ name: 'Santexnika (quvurlar, o‘rnatish)', qty: baths + 1, unit: 'nuqta guruhi', rate: 5200000 })
  }
  return sections
}

const amount = (lines: WorkLine[]) => lines.reduce((a, l) => a + l.qty * l.rate, 0)

export function calculateEstimate(catalog: Catalog, input: EstimateInput, overrides: Record<string, LineOverride> = {}): Estimate {
  let unconfirmed = 0
  const sections = drafts(input).map((draft) => {
    const materials = [...draft.materials].map(([originalId, { raw, note }]): MaterialLine => {
      const unit = catalog.product(originalId).unit
      const qty = unit === 'm³' ? Math.ceil(raw * 10) / 10 : Math.ceil(raw - 1e-9)
      const key = `${draft.id}:${originalId}`
      const choice = overrides[key] ?? {}
      const product = catalog.product(choice.productId ?? originalId)
      // cheapest confirmed offer unless the user picked a base
      const offer = (choice.baseId && catalog.offerAt(product.id, choice.baseId))
        || catalog.offers(product.id).filter((o) => o.inStock && !o.unconfirmed).sort((a, b) => a.price - b.price)[0]
        || catalog.offers(product.id)[0]
      const total = qty * offer.price
      if (offer.unconfirmed) unconfirmed += total
      return { key, originalId, product, qty, note, included: choice.included ?? !product.unconfirmed, baseId: offer.baseId, price: offer.price, unconfirmed: offer.unconfirmed, total }
    })
    const work = input.works ? draft.work : []
    const total = materials.reduce((a, m) => a + (m.included ? m.total : 0), 0) + amount(work) + amount(draft.extra)
    return { id: draft.id, title: draft.title, materials, work, extra: draft.extra, total }
  })
  const lines = sections.flatMap((s) => s.materials).filter((m) => m.included)
  const materials = lines.reduce((a, m) => a + m.total, 0)
  const work = sections.reduce((a, s) => a + amount(s.work), 0)
  const extra = sections.reduce((a, s) => a + amount(s.extra), 0)
  const reserve = Math.round((materials + work + extra) * 0.05)
  return { sections, materials, work, extra, reserve, total: materials + work + extra + reserve, area: input.area || 0, unconfirmed, selected: lines.length }
}

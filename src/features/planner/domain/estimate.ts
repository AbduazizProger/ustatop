import { uzType as tr } from '../../../shared/lib/format'
import { catalog } from './catalog'
import type { FloorType, PlacedItem, RoomSpec } from './types'

export interface EstimateLine { label: string; qty: string; total: number; group: 'material' | 'work' | 'furniture' }
export interface Estimate {
  floorArea: number
  wallArea: number
  perimeter: number
  lines: EstimateLine[]
  materials: number
  work: number
  furniture: number
  total: number
}

const FLOOR_PRICE: Record<FloorType, { m2: number; work: number; name: string }> = {
  parquet: { m2: 260000, work: 55000, name: 'Parket' },
  laminate: { m2: 130000, work: 32000, name: 'Laminat' },
  tile: { m2: 150000, work: 65000, name: 'Plitka (pol)' },
  concrete: { m2: 90000, work: 70000, name: 'Dekorativ beton / styajka' },
}

/** rough renovation + furniture estimate (so'm). Prices are indicative only. */
export function estimate(room: RoomSpec, items: PlacedItem[], floor: FloorType): Estimate {
  const floorArea = room.w * room.d
  const perimeter = 2 * (room.w + room.d)
  const openingsArea = room.openings.reduce((s, o) => s + o.width * o.height, 0)
  const wallArea = Math.max(0, perimeter * room.h - openingsArea)
  const fp = FLOOR_PRICE[floor]
  const lines: EstimateLine[] = []
  const paintL = Math.ceil((wallArea * 2 + floorArea) / 8 * 1.1)
  lines.push({ label: tr("Bo'yoq (2 qavat, devor + shift)"), qty: `${paintL} ${tr('l')}`, total: paintL * 62000, group: 'material' })
  lines.push({ label: tr('Shpaklyovka va grunt'), qty: `${Math.ceil(wallArea + floorArea)} ${tr('m²')}`, total: Math.ceil(wallArea + floorArea) * 9000, group: 'material' })
  lines.push({ label: `${tr(fp.name)} (+10% ${tr("zaxira")})`, qty: `${(floorArea * 1.1).toFixed(1)} ${tr('m²')}`, total: floorArea * 1.1 * fp.m2, group: 'material' })
  lines.push({ label: tr('Plintus'), qty: `${perimeter.toFixed(1)} ${tr('m')}`, total: perimeter * 22000, group: 'material' })
  lines.push({ label: tr("Devor tayyorlash + bo'yash (usta)"), qty: `${wallArea.toFixed(0)} ${tr('m²')}`, total: wallArea * 38000, group: 'work' })
  lines.push({ label: tr('Pol yotqizish (usta)'), qty: `${floorArea.toFixed(1)} ${tr('m²')}`, total: floorArea * fp.work, group: 'work' })
  const points = Math.max(4, Math.round(floorArea / 3) + room.openings.filter((o) => o.type === 'window').length)
  lines.push({ label: tr('Elektr nuqtalari (usta)'), qty: `${points} ${tr('dona')}`, total: points * 85000, group: 'work' })
  const counts: Record<string, number> = {}
  for (const it of items) counts[it.kind] = (counts[it.kind] ?? 0) + 1
  for (const [k, n] of Object.entries(counts)) lines.push({ label: tr(catalog[k].label), qty: `${n} ${tr('dona')}`, total: catalog[k].price * n, group: 'furniture' })
  const sum = (g: EstimateLine['group']) => lines.filter((l) => l.group === g).reduce((s, l) => s + l.total, 0)
  const materials = sum('material'), work = sum('work'), furniture = sum('furniture')
  return { floorArea, wallArea, perimeter, lines, materials, work, furniture, total: materials + work + furniture }
}

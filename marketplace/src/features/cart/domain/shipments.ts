import type { Catalog } from '../../catalog/domain/Catalog'
import type { BaseId, DistrictId, Offer, Product } from '../../catalog/domain/entities'
import { defaultShip, type CartLine, type ShipChoice } from './entities'

export interface Vehicle { name: string; basePrice: number; perKm: number; trips: number }

export function vehicleFor(kg: number): Vehicle {
  if (kg <= 400) return { name: 'Labo / Damas, 0,5 t', basePrice: 90000, perKm: 4000, trips: 1 }
  if (kg <= 1500) return { name: 'Porter, 1,5 t', basePrice: 150000, perKm: 5500, trips: 1 }
  if (kg <= 5000) return { name: 'Isuzu, 5 t', basePrice: 280000, perKm: 8000, trips: 1 }
  return { name: 'Kamaz, 10 t', basePrice: 450000, perKm: 12000, trips: Math.ceil(kg / 10000) }
}

export interface ShipmentLine extends CartLine { product: Product; offer: Offer }

/** all cart lines that leave from the same warehouse */
export interface Shipment {
  baseId: BaseId
  lines: ShipmentLine[]
  weight: number
  subtotal: number
  prepHours: number
  distanceKm: number
  vehicle: Vehicle
  deliveryCost: number
  unloadCost: number
  ship: ShipChoice
  /** what the chosen shipping option adds to the total */
  shippingCost: number
}

export function buildShipments(catalog: Catalog, lines: CartLine[], districtId: DistrictId, choices: Record<BaseId, ShipChoice>): Shipment[] {
  const resolved = lines.flatMap((line) => {
    const product = catalog.findProduct(line.productId)
    const offer = catalog.offerAt(line.productId, line.baseId)
    return product && offer ? [{ ...line, product, offer }] : []
  })
  return [...new Set(resolved.map((l) => l.baseId))].map((baseId) => {
    const own = resolved.filter((l) => l.baseId === baseId)
    const weight = own.reduce((a, l) => a + l.product.weight * l.qty, 0)
    const distanceKm = catalog.distanceKm(districtId, baseId)
    const vehicle = vehicleFor(weight)
    const deliveryCost = Math.round(((vehicle.basePrice + vehicle.perKm * distanceKm) * vehicle.trips) / 1000) * 1000
    const unloadCost = Math.max(60000, Math.round((weight / 1000) * 60) * 1000)
    const ship = choices[baseId] ?? defaultShip
    return {
      baseId,
      lines: own,
      weight,
      subtotal: own.reduce((a, l) => a + l.offer.price * l.qty, 0),
      prepHours: Math.max(...own.map((l) => l.offer.prepHours)),
      distanceKm,
      vehicle,
      deliveryCost,
      unloadCost,
      ship,
      shippingCost: ship.mode === 'delivery' ? deliveryCost + (ship.unload ? unloadCost : 0) : 0,
    }
  })
}

export interface PromoCode { title: string; discount: (subtotal: number, shipping: number) => number }
export const PROMO_CODES: Record<string, PromoCode> = {
  STROY10: { title: 'Mahsulotlarga 10% (100 000 so‘mgacha)', discount: (sub) => Math.min(100000, Math.round((sub * 0.1) / 1000) * 1000) },
  BEPUL: { title: 'Yetkazish bepul', discount: (_, shipping) => shipping },
}

export function totals(shipments: Shipment[], promo: string | null) {
  const subtotal = shipments.reduce((a, s) => a + s.subtotal, 0)
  const shipping = shipments.reduce((a, s) => a + s.shippingCost, 0)
  const discount = promo ? PROMO_CODES[promo]?.discount(subtotal, shipping) ?? 0 : 0
  return { subtotal, shipping, discount, total: subtotal + shipping - discount }
}

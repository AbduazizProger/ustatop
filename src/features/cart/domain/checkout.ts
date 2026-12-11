import type { NewOrder } from '../../orders/domain/entities'
import { DELIVERY_SLOTS, type PaymentMethod } from './entities'
import { totals, type Shipment } from './shipments'

/** one order per warehouse; the promo discount is spread over them in turn */
export function buildOrders(shipments: Shipment[], promo: string | null, payment: PaymentMethod, address: string): NewOrder[] {
  let discount = totals(shipments, promo).discount
  return shipments.map((s) => {
    const share = Math.min(discount, s.subtotal + s.shippingCost)
    discount -= share
    const delivery = s.ship.mode === 'delivery'
    return {
      baseId: s.baseId,
      mode: s.ship.mode,
      items: s.lines.map((l) => ({ productId: l.productId, qty: l.qty, price: l.offer.price })),
      shipping: s.shippingCost,
      discount: share,
      fromEstimate: s.lines.some((l) => l.fromEstimate),
      slot: delivery ? DELIVERY_SLOTS[s.ship.slot] : undefined,
      address: delivery ? address : undefined,
      payment,
    }
  })
}

import { useCatalog } from '../../../app/services'
import { usePreferences } from '../../account/presentation/preferencesStore'
import { buildShipments, totals } from '../domain/shipments'
import { useCart } from './cartStore'

export function useShipments() {
  const catalog = useCatalog()
  const districtId = usePreferences((s) => s.districtId)
  const { lines, shipping, promo } = useCart()
  const shipments = buildShipments(catalog, lines, districtId, shipping)
  return { shipments, ...totals(shipments, promo) }
}

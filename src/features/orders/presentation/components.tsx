import { Link, useNavigate } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { Icon } from '../../../shared/ui/Icon'
import { toast } from '../../../shared/ui/toast'
import { useCart } from '../../cart/presentation/cartStore'
import { readyLabel } from '../../catalog/domain/Catalog'
import { soon } from '../../account/presentation/menu'
import { orderSteps, type Order } from '../domain/entities'

export function StatusTag({ order }: { order: Order }) {
  if (order.status < 0) return <span className="tg gray">Bekor qilingan</span>
  return order.status >= 4 ? <span className="tg ok">Yakunlandi</span> : <span className="tg y">Jarayonda</span>
}

export function Timeline({ order: o }: { order: Order }) {
  const base = useCatalog().base(o.baseId)
  const detail = (step: number) => {
    if (step === 1 && o.status === 1) return `${o.items.length} ta pozitsiya · taxminan ${readyLabel(6)}`
    if (step === 3 && o.mode === 'pickup' && o.status >= 3) return base.address
    if (step === 3 && o.mode === 'delivery' && o.status === 3) return 'Haydovchi: Bahodir · Isuzu 01 A 123 BC · taxminan 40 daqiqa'
    return null
  }
  return (
    <ol className="tl">
      {orderSteps(o.mode).map((title, i) => (
        <li key={title} className={i < o.status ? 'done' : i === o.status ? 'cur' : ''}><span>{title}{detail(i) && <small>{detail(i)}</small>}</span></li>
      ))}
    </ol>
  )
}

/** puts everything from a past order back into the cart */
export function useReorder() {
  const add = useCart((s) => s.add)
  const navigate = useNavigate()
  return (o: Order) => {
    o.items.forEach((i) => add({ productId: i.productId, baseId: o.baseId, qty: i.qty }))
    navigate('/savat')
    toast(`№${o.no} tarkibi savatga qo‘shildi`)
  }
}

export function OrderActions({ order: o, onReview }: { order: Order; onReview: () => void }) {
  const reorder = useReorder()
  return (
    <div className="ordacts">
      <Link className="btn navy sm" to={`/buyurtma/${o.no}`}>Batafsil</Link>
      {o.status >= 0 && o.status < 4 && <button type="button" className="btn sec sm" onClick={soon}><Icon name="phone" size={16} /> Sklad bilan bog‘lanish</button>}
      {o.status === 4 && (
        <>
          <button type="button" className="btn sec sm" onClick={() => reorder(o)}><Icon name="redo" size={16} /> Qayta buyurtma</button>
          {o.reviewed ? <span className="tg ok">Sharh qoldirildi</span> : <button type="button" className="btn line sm" onClick={onReview}><Icon name="star" size={16} /> Sharh qoldirish</button>}
        </>
      )}
    </div>
  )
}

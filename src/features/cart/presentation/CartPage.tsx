import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { money, quantity } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Sheet } from '../../../shared/ui/Sheet'
import { PageHeader, Stepper, SummaryRow, sum } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { minQty, readyLabel } from '../../catalog/domain/Catalog'
import type { BaseId } from '../../catalog/domain/entities'
import { BaseOptions } from '../../catalog/presentation/components'
import type { Shipment, ShipmentLine } from '../domain/shipments'
import { useCart } from './cartStore'
import { useShipments } from './useShipments'

function CartRow({ line, index }: { line: ShipmentLine; index: number }) {
  const catalog = useCatalog()
  const { setQty, setBase, remove } = useCart()
  const [changing, setChanging] = useState(false)
  const { product: p, offer } = line
  const changeBase = (baseId: BaseId) => {
    setBase(index, baseId)
    setChanging(false)
    toast(`Baza o‘zgartirildi: ${catalog.base(baseId).short}`)
  }
  return (
    <div className="ci">
      <Link className="im" to={`/mahsulot/${p.id}`}><Illustration art={p.art} /></Link>
      <div>
        <div className="n">{p.name}</div>
        <div className="s">
          <Link className="link" to={`/dokon/${offer.storeId}`}>{catalog.store(offer.storeId).name}</Link> · {money(offer.price)} so‘m/{p.unit}
          {line.fromEstimate && <> · <span className="tg info">Smetadan</span></>}
          {offer.unconfirmed && <> · <span className="tg warn">Narx tasdiqlanmagan</span></>}
        </div>
        <div className="r"><Stepper value={line.qty} onChange={(qty) => setQty(index, qty)} min={minQty(p)} step={p.step} /><b className="num">{sum(offer.price * line.qty)}</b></div>
        <div style={{ display: 'flex', gap: 14, marginTop: 6 }}>
          <button type="button" className="rm" onClick={() => setChanging(true)}>Bazani o‘zgartirish</button>
          <button type="button" className="rm" onClick={() => { remove(index); toast('Savatdan olib tashlandi') }}>O‘chirish</button>
        </div>
      </div>
      {changing && (
        <Sheet title={p.name} subtitle={`${p.spec} · bazani tanlang`} onClose={() => setChanging(false)}>
          <BaseOptions productId={p.id} selected={line.baseId} onSelect={changeBase} />
        </Sheet>
      )}
    </div>
  )
}

function ShipmentCard({ shipment: s }: { shipment: Shipment }) {
  const catalog = useCatalog()
  const lines = useCart((st) => st.lines)
  const indexOf = (l: ShipmentLine) => lines.findIndex((x) => x.productId === l.productId && x.baseId === l.baseId)
  return (
    <div className="cg">
      <div className="cg-h"><i><Icon name="wh" size={18} /></i><div><b>{catalog.base(s.baseId).name} skladi</b><small>{readyLabel(s.prepHours)} tayyor · {quantity(s.weight)} kg · sizdan {s.distanceKm} km</small></div></div>
      {s.lines.map((l) => <CartRow key={`${l.productId}-${l.baseId}`} line={l} index={indexOf(l)} />)}
    </div>
  )
}

export default function CartPage() {
  const { shipments, subtotal } = useShipments()
  if (!shipments.length) {
    return (
      <>
        <PageHeader title="Savat" />
        <div className="empty"><b>Savat bo‘sh</b>Katalogdan tanlang yoki smeta hisoblab, materiallarni bir bosishda qo‘shing.<br /><Link className="btn pri" to="/katalog">Katalogga o‘tish</Link> <Link className="btn sec" to="/smeta">Smeta hisoblash</Link></div>
      </>
    )
  }
  const count = shipments.reduce((a, s) => a + s.lines.length, 0)
  return (
    <>
      <PageHeader title="Savat" subtitle={`${count} ta mahsulot · ${shipments.length} ta baza`} />
      <div className="cols">
        <div>
          {shipments.length > 1 && <div className="note" style={{ marginBottom: 12 }}><Icon name="info" size={18} /><span>Mahsulotlar {shipments.length} ta bazadan. Har bir baza alohida jo‘natma bo‘ladi: olib ketish yoki yetkazishni har biri uchun tanlaysiz.</span></div>}
          {shipments.map((s) => <ShipmentCard key={s.baseId} shipment={s} />)}
        </div>
        <aside className="card">
          <div className="sum">
            <SummaryRow label="Mahsulotlar" value={sum(subtotal)} />
            <div><span>Jo‘natmalar</span><span>{shipments.length} ta baza</span></div>
            <div className="muted small"><span>Yetkazish keyingi qadamda hisoblanadi</span></div>
            <SummaryRow total label="Jami" value={sum(subtotal)} />
          </div>
          <Link className="btn pri full" to="/rasmiylashtirish" style={{ marginTop: 14 }}>Rasmiylashtirish <Icon name="arrow" size={18} /></Link>
          <p className="small muted" style={{ margin: '10px 0 0' }}>Narxlarga platforma xizmati kiritilgan. Qo‘shimcha to‘lov yo‘q.</p>
        </aside>
      </div>
    </>
  )
}

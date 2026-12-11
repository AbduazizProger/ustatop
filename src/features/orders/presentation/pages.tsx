import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { money, quantity } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Empty, PageHeader, SummaryRow, sum } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useAccount } from '../../account/presentation/accountStore'
import { MenuButton, MenuLink, soon } from '../../account/presentation/menu'
import { PAYMENT_LABEL } from '../../cart/domain/entities'
import { vehicleFor } from '../../cart/domain/shipments'
import { readyLabel } from '../../catalog/domain/Catalog'
import { canCancel, isActive, itemsTotal, orderTotal, type Order } from '../domain/entities'
import { OrderActions, StatusTag, Timeline, useReorder } from './components'
import { useOrders } from './orderStore'
import { PickupQr } from './PickupQr'
import { ReceiptSheet, ReturnSheet, ReviewSheet } from './sheets'

export function OrdersPage() {
  const catalog = useCatalog()
  const orders = useOrders((s) => s.orders)
  const [reviewing, setReviewing] = useState<number | null>(null)
  if (!orders.length) {
    return (
      <>
        <PageHeader title="Buyurtmalarim" />
        <Empty title="Hali buyurtma yo‘q">Katalogdan tanlang yoki smetadagi materiallarni savatga qo‘shing.<br /><Link className="btn pri" to="/katalog">Katalogga o‘tish</Link></Empty>
      </>
    )
  }
  return (
    <>
      <PageHeader title="Buyurtmalarim" subtitle="Har bir jo‘natma o‘z bazasidan" />
      <div className="bgrid">
        {orders.map((o) => (
          <div key={o.no} className="ord" style={{ margin: 0 }}>
            <Link to={`/buyurtma/${o.no}`} className="ord-h"><div><b>№{o.no}</b><small>{o.date} · {catalog.base(o.baseId).short} skladi · {o.mode === 'delivery' ? 'yetkazish' : 'olib ketish'}</small></div><StatusTag order={o} /></Link>
            <div className="small muted" style={{ marginTop: 8 }}>{o.items.map((i) => `${catalog.product(i.productId).name} × ${quantity(i.qty)}`).join(' · ')}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
              {o.fromEstimate && <span className="tg info">Smetadan</span>}
              <span className="tg gray">{sum(orderTotal(o))}</span>
              {o.slot && <span className="tg gray">{o.slot}</span>}
              {o.returnRequested && <span className="tg info">Qaytarish so‘rovi</span>}
            </div>
            {o.status >= 0 && <Timeline order={o} />}
            {o.pickupCode && isActive(o) && <div className="code"><span>Skladda ko‘rsatiladigan kod</span><b>{o.pickupCode}</b></div>}
            <OrderActions order={o} onReview={() => setReviewing(o.no)} />
          </div>
        ))}
      </div>
      {reviewing && <ReviewSheet title={`Buyurtma №${reviewing}`} orderNo={reviewing} onClose={() => setReviewing(null)} />}
    </>
  )
}

function OrderItems({ order: o, weight }: { order: Order; weight: number }) {
  const catalog = useCatalog()
  return (
    <div className="cg" style={{ margin: 0 }}>
      <div className="cg-h"><i><Icon name="box" size={18} /></i><div><b>Tarkibi · {o.items.length} ta pozitsiya</b><small>{quantity(weight)} kg</small></div></div>
      {o.items.map((i) => {
        const p = catalog.product(i.productId)
        const offer = catalog.offerAt(i.productId, o.baseId)
        return (
          <div key={i.productId} className="ci">
            <Link className="im" to={`/mahsulot/${p.id}`}><Illustration art={p.art} /></Link>
            <div>
              <div className="n">{p.name}</div>
              <div className="s">{offer && <><Link className="link" to={`/dokon/${offer.storeId}`}>{catalog.store(offer.storeId).name}</Link> · </>}{quantity(i.qty)} {p.unit} × {sum(i.price)}</div>
              <div className="r"><span /><b className="num">{sum(i.qty * i.price)}</b></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CancelOrder({ order: o }: { order: Order }) {
  const update = useOrders((s) => s.update)
  const [confirming, setConfirming] = useState(false)
  if (!confirming) return <button type="button" className="btn line" style={{ color: 'var(--red)' }} onClick={() => setConfirming(true)}>Buyurtmani bekor qilish</button>
  return (
    <div className="danger-box">
      <b>Buyurtmani bekor qilasizmi?</b>
      <span className="small muted">Do‘kon hali tovarni skladga jo‘natmagan.{o.payment !== 'naqd' && ' Pul 1–3 ish kunida qaytadi.'}</span>
      <div className="g2">
        <button type="button" className="btn sec" onClick={() => setConfirming(false)}>Yo‘q</button>
        <button type="button" className="btn red" onClick={() => { update(o.no, { status: -1 }); toast(`№${o.no} bekor qilindi`) }}>Bekor qilish</button>
      </div>
    </div>
  )
}

export function OrderPage() {
  const catalog = useCatalog()
  const no = Number(useParams().no)
  const order = useOrders((s) => s.orders.find((o) => o.no === no))
  const company = useAccount((s) => s.user?.company)
  const reorder = useReorder()
  const [sheet, setSheet] = useState<'receipt' | 'return' | null>(null)
  if (!order) {
    return (
      <>
        <PageHeader title="Buyurtma" />
        <Empty title="Buyurtma topilmadi"><Link className="btn sec" to="/buyurtmalar">Buyurtmalarim</Link></Empty>
      </>
    )
  }
  const o = order
  const base = catalog.base(o.baseId)
  const paid = o.payment !== 'naqd'
  const weight = o.items.reduce((a, i) => a + catalog.product(i.productId).weight * i.qty, 0)
  const delivery = o.mode === 'delivery'
  const facts = delivery
    ? [['Manzil', o.address ?? '—'], ['Vaqt', o.slot ?? '—'], ['Mashina', vehicleFor(weight).name], ['Yuk og‘irligi', `${quantity(weight)} kg`]]
    : [['Sklad', base.name], ['Manzil', base.address], ['Ish vaqti', base.hours], ['Yuk og‘irligi', `${quantity(weight)} kg`]]

  return (
    <>
      <PageHeader title={`Buyurtma №${o.no}`} subtitle={`${o.date} · ${base.short} skladi`} />
      <div className="cols">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card">
            <div className="ord-h"><b style={{ fontSize: 16 }}>Holati</b><StatusTag order={o} /></div>
            {o.status < 0 ? <p className="small muted" style={{ margin: '8px 0 0' }}>Buyurtma bekor qilindi.{paid && ' Pul 1–3 ish kunida kartaga qaytadi.'}</p> : <Timeline order={o} />}
          </div>
          {o.pickupCode && isActive(o) && (
            <div className="card" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ padding: 8, border: '1px solid var(--line)', borderRadius: 14, background: '#fff' }}><PickupQr code={o.pickupCode} /></div>
              <div style={{ flex: 1, minWidth: 180 }}>
                <small className="muted">Olib ketish kodi</small><div className="num" style={{ fontSize: 34, fontWeight: 800, letterSpacing: '.14em' }}>{o.pickupCode}</div>
                <p className="small muted" style={{ margin: '6px 0 0' }}>Skladda QR yoki kodni ko‘rsating. {o.status >= 3 ? 'Tovar tayyor, 3 kun saqlanadi.' : 'Tovar tayyor bo‘lganda SMS keladi.'}</p>
              </div>
            </div>
          )}
          <div className="card">
            <h3 style={{ fontSize: 16, marginBottom: 10 }}>{delivery ? 'Yetkazib berish' : 'Olib ketish'}</h3>
            <div className="specs">{facts.flatMap(([k, v]) => [<span key={k}>{k}</span>, <span key={`${k}-value`}>{v}</span>])}</div>
          </div>
          <OrderItems order={o} weight={weight} />
        </div>
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="card">
            <div className="sum">
              <SummaryRow label="Mahsulotlar" value={sum(itemsTotal(o))} />
              <SummaryRow label="Yetkazish" value={o.shipping ? sum(o.shipping) : 'Bepul'} />
              {!!o.discount && <div><span>Promokod</span><b className="num" style={{ color: 'var(--ok)' }}>−{money(o.discount)} so‘m</b></div>}
              <SummaryRow total label="Jami" value={sum(orderTotal(o))} />
            </div>
            <p className="small muted" style={{ margin: '10px 0 0' }}>{PAYMENT_LABEL[o.payment]} · {o.status < 0 ? (paid ? 'qaytariladi' : 'to‘lanmagan') : paid ? 'to‘langan, pul topshirilguncha ushlab turiladi' : 'olishda to‘lanadi'}</p>
          </div>
          <div className="menu">
            <MenuButton onClick={() => setSheet('receipt')} icon="doc" title="Elektron chek" hint="Fiskal chek va QQS" />
            {company && <MenuButton onClick={soon} icon="building" title="Hisob-faktura" hint="Elektron hisob-faktura tizimi orqali" />}
            <MenuLink to="/yordam" icon="help" title="Yordam kerakmi?" hint="Qo‘ng‘iroq yoki Telegram" />
          </div>
          {canCancel(o) && <CancelOrder key={o.no} order={o} />}
          {o.status === 4 && (
            <div className="g2">
              <button type="button" className="btn sec" onClick={() => reorder(o)}><Icon name="redo" size={16} /> Qayta buyurtma</button>
              {o.returnRequested
                ? <span className="tg info" style={{ justifyContent: 'center' }}>Qaytarish ko‘rib chiqilmoqda</span>
                : <button type="button" className="btn line" onClick={() => setSheet('return')}>Qaytarish</button>}
            </div>
          )}
        </aside>
      </div>
      {sheet === 'receipt' && <ReceiptSheet order={o} onClose={() => setSheet(null)} />}
      {sheet === 'return' && <ReturnSheet order={o} onClose={() => setSheet(null)} />}
    </>
  )
}

export function SuccessPage() {
  const catalog = useCatalog()
  const { orders, lastPlaced } = useOrders()
  const placed = orders.filter((o) => lastPlaced.includes(o.no))
  if (!placed.length) return <Navigate to="/buyurtmalar" replace />
  const pickup = placed.some((o) => o.mode === 'pickup')
  const delivery = placed.some((o) => o.mode === 'delivery')
  const arrivals = placed.map((o) => `${catalog.base(o.baseId).short}: ${readyLabel(Math.max(...o.items.map((i) => catalog.offerAt(i.productId, o.baseId)?.prepHours ?? 4)))}`).join(' · ')
  const steps = [
    ['Do‘kon tasdiqlaydi', '15 daqiqa ichida, SMS keladi'],
    ['Tovar skladga keladi', arrivals],
    [pickup && delivery ? 'Olib ketasiz va yetkazamiz' : pickup ? 'Kod bilan olib ketasiz' : 'Obyektga yetkazamiz', [pickup && 'Olib ketish kodi buyurtma sahifasida.', delivery && 'Haydovchi yo‘lga chiqqanda qo‘ng‘iroq qiladi.'].filter(Boolean).join(' ')],
  ]
  return (
    <div className="au" style={{ maxWidth: 520, textAlign: 'center', alignItems: 'center' }}>
      <span style={{ width: 76, height: 76, borderRadius: 24, background: 'var(--okbg)', color: 'var(--ok)', display: 'grid', placeItems: 'center' }}><Icon name="check" size={40} stroke={2.6} /></span>
      <div><h1>Buyurtma qabul qilindi</h1><p className="muted" style={{ margin: '6px 0 0' }}>{placed.map((o) => `№${o.no}`).join(', ')} · {placed.length} ta jo‘natma · {PAYMENT_LABEL[placed[0].payment]}</p></div>
      <div className="steps4" style={{ textAlign: 'left', width: '100%', gridTemplateColumns: 'minmax(0,1fr)' }}>{steps.map(([title, text]) => <div key={title}><span><b>{title}</b><small>{text}</small></span></div>)}</div>
      <div className="g2" style={{ width: '100%' }}><Link className="btn pri" to={`/buyurtma/${placed[0].no}`}>Kuzatish</Link><Link className="btn sec" to="/">Bosh sahifa</Link></div>
    </div>
  )
}

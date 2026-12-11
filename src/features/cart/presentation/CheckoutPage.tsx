import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { money, quantity } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Chip, Field, Option, PageHeader, SummaryRow, sum } from '../../../shared/ui/primitives'
import { useAccount } from '../../account/presentation/accountStore'
import { AddressSheet } from '../../account/presentation/AddressSheet'
import { useRequireAuth } from '../../account/presentation/auth'
import { usePreferences } from '../../account/presentation/preferencesStore'
import { defaultOf, type PaymentCard } from '../../account/domain/entities'
import { readyLabel } from '../../catalog/domain/Catalog'
import { useOrders } from '../../orders/presentation/orderStore'
import { buildOrders } from '../domain/checkout'
import { DELIVERY_SLOTS, PAYMENT_LABEL, type PaymentMethod } from '../domain/entities'
import { PROMO_CODES, type Shipment } from '../domain/shipments'
import { useCart } from './cartStore'
import { useShipments } from './useShipments'

function ShippingChoice({ shipment: s, number }: { shipment: Shipment; number: number }) {
  const { catalog } = useServices()
  const districtId = usePreferences((p) => p.districtId)
  const setShip = useCart((c) => c.setShip)
  const base = catalog.base(s.baseId)
  return (
    <div className="cg">
      <div className="cg-h"><i><Icon name="wh" size={18} /></i><div><b>{number}-jo‘natma · {base.short} skladi</b><small>{s.lines.length} ta mahsulot · {quantity(s.weight)} kg · {readyLabel(s.prepHours)} tayyor</small></div></div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div className="opts">
          <Option selected={s.ship.mode === 'pickup'} onSelect={() => setShip(s.baseId, { mode: 'pickup' })} title="Skladdan olib ketish" hint={`${base.address} · ${base.hours} · 3 kun saqlanadi`} aside="Bepul" />
          <Option selected={s.ship.mode === 'delivery'} onSelect={() => setShip(s.baseId, { mode: 'delivery' })} title="Yetkazib berish"
            hint={`${s.vehicle.name}${s.vehicle.trips > 1 ? ` × ${s.vehicle.trips} reys` : ''} · ${s.distanceKm} km · ${catalog.district(districtId).name} tumani`} aside={<span className="num">{sum(s.deliveryCost)}</span>} />
        </div>
        {s.ship.mode === 'delivery' && (
          <>
            <div className="field"><span>Vaqt</span><div className="chips" style={{ margin: 0, padding: 0 }}>{DELIVERY_SLOTS.map((slot, i) => <Chip key={slot} on={s.ship.slot === i} onClick={() => setShip(s.baseId, { slot: i })}>{slot}</Chip>)}</div></div>
            <label className="chk"><input type="checkbox" checked={s.ship.unload} onChange={(e) => setShip(s.baseId, { unload: e.target.checked })} /> Yuk tushirish kerak (+{sum(s.unloadCost)})</label>
          </>
        )}
      </div>
    </div>
  )
}

function PromoBox() {
  const { promo, setPromo } = useCart()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  if (promo && PROMO_CODES[promo]) {
    return (
      <div className="code" style={{ marginTop: 0, background: 'var(--okbg)' }}>
        <span><b style={{ fontSize: 14, letterSpacing: 0 }}>{promo}</b><br /><small>{PROMO_CODES[promo].title}</small></span>
        <button type="button" className="lnk" onClick={() => setPromo(null)}>Olib tashlash</button>
      </div>
    )
  }
  const apply = () => {
    const value = code.trim().toUpperCase()
    if (PROMO_CODES[value]) setPromo(value)
    else setError('Promokod topilmadi yoki muddati o‘tgan')
  }
  return (
    <div className="field">
      <span>Promokod</span>
      <div style={{ display: 'flex', gap: 8 }}>
        <input className="inp" aria-label="Promokod" placeholder="Masalan: STROY10" autoComplete="off" style={{ textTransform: 'uppercase' }} value={code} onChange={(e) => { setCode(e.target.value); setError('') }} />
        <button type="button" className="btn sec" onClick={apply}>Qo‘llash</button>
      </div>
      {error && <p className="err">{error}</p>}
    </div>
  )
}

function PaymentSheet({ method, total, card, onPay, onClose }: { method: PaymentMethod; total: number; card?: PaymentCard; onPay: () => void; onClose: () => void }) {
  const byCard = method === 'karta'
  return (
    <Sheet title={byCard ? 'Karta orqali to‘lov' : `${PAYMENT_LABEL[method]} orqali to‘lov`} subtitle="Namoyish rejimi: haqiqiy to‘lov amalga oshmaydi" onClose={onClose}>
      <div className="card" style={{ textAlign: 'center' }}>
        <small className="muted">To‘lov summasi</small><div className="num" style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-.02em' }}>{sum(total)}</div><small className="muted">Pul tovar topshirilguncha STROY’da ushlab turiladi</small>
      </div>
      {byCard ? (card
        ? <div className="opt on" style={{ marginTop: 12 }}><span className="rd" /><span><b>{card.kind} •••• {card.masked.slice(-4)}</b><small>Amal qiladi: {card.expires} · tasdiqlash uchun SMS keladi</small></span><span /></div>
        : <div className="note warn" style={{ marginTop: 12 }}><Icon name="alert" size={18} /><span>Saqlangan karta yo‘q. <Link className="lnk" to="/kartalar">Karta qo‘shing</Link> yoki boshqa usulni tanlang.</span></div>
      ) : <p className="small muted" style={{ margin: '12px 0 0' }}>{PAYMENT_LABEL[method]} ilovasi ochiladi va u yerda to‘lovni tasdiqlaysiz.</p>}
      <button type="button" className="btn pri full" style={{ marginTop: 14 }} disabled={byCard && !card} onClick={onPay}>{byCard ? 'To‘lash' : `${PAYMENT_LABEL[method]}da tasdiqlash`} · {sum(total)}</button>
    </Sheet>
  )
}

function AddressBlock({ addressId, onPick, manual, onManual }: { addressId?: number; onPick: (id: number) => void; manual: string; onManual: (v: string) => void }) {
  const { catalog } = useServices()
  const { districtId, setDistrict } = usePreferences()
  const { user, addresses } = useAccount()
  const [adding, setAdding] = useState(false)
  const choose = (id: number) => {
    const address = useAccount.getState().addresses.find((a) => a.id === id)
    if (address) setDistrict(address.districtId)
    onPick(id)
  }
  if (user && addresses.length) {
    return (
      <div className="card" style={{ marginBottom: 12 }}>
        <h3 style={{ fontSize: 16, marginBottom: 10 }}>Yetkazish manzili</h3>
        <div className="opts">
          {addresses.map((a) => <Option key={a.id} selected={a.id === addressId} onSelect={() => choose(a.id)} title={`${a.label} · ${catalog.district(a.districtId).name} tumani`} hint={`${a.text}${a.note ? ` · ${a.note}` : ''}`} />)}
        </div>
        <button type="button" className="lnk" style={{ marginTop: 12 }} onClick={() => setAdding(true)}>+ Yangi manzil</button>
        {adding && <AddressSheet onClose={() => setAdding(false)} onSaved={choose} />}
      </div>
    )
  }
  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <Field label="Obyekt manzili" placeholder={`${catalog.district(districtId).name} tumani, ko‘cha, uy`} value={manual} onChange={(e) => onManual(e.target.value)} />
    </div>
  )
}

export default function CheckoutPage() {
  const { catalog, repositories } = useServices()
  const navigate = useNavigate()
  const requireAuth = useRequireAuth()
  const { shipments, subtotal, shipping, discount, total } = useShipments()
  const { promo, payment, setPayment } = useCart()
  const districtId = usePreferences((s) => s.districtId)
  const { user, addresses, cards } = useAccount()
  const [addressId, setAddressId] = useState(() => defaultOf(addresses)?.id)
  const [manual, setManual] = useState('')
  const [recipient, setRecipient] = useState({ name: user?.name ?? '', phone: user ? `+998 ${user.phone}` : '' })
  const [paying, setPaying] = useState(false)
  const [placing, setPlacing] = useState(false)
  if (!shipments.length && !placing) return <Navigate to="/savat" replace />

  const card = defaultOf(cards)
  const address = addresses.find((a) => a.id === addressId) ?? defaultOf(addresses)
  const methods: [PaymentMethod, string, string][] = [
    ['click', 'Click', 'ilovada tasdiqlash'], ['payme', 'Payme', 'ilovada tasdiqlash'],
    ['karta', 'Uzcard / Humo', user && card ? `${card.kind} •••• ${card.masked.slice(-4)}` : 'karta raqami bilan'],
    ['naqd', 'Naqd yoki terminal', 'olishda to‘lash'],
  ]
  const label = `${payment === 'naqd' ? 'Buyurtma berish' : 'To‘lash'} · ${sum(total)}`

  const placeOrder = async () => {
    setPlacing(true)
    const place = address ? `${address.text}, ${catalog.district(address.districtId).name} tumani` : manual || `${catalog.district(districtId).name} tumani`
    const lastNo = Math.max(0, ...useOrders.getState().orders.map((o) => o.no))
    const orders = await repositories.orders.place(buildOrders(shipments, promo, payment, place), lastNo)
    useOrders.getState().add(orders)
    useAccount.getState().notify({ icon: 'check', title: `Buyurtma №${orders[0].no} qabul qilindi`, text: 'Do‘kon 15 daqiqa ichida tasdiqlaydi', time: 'Hozir', to: `/buyurtma/${orders[0].no}` })
    navigate('/tayyor', { replace: true })
    useCart.getState().reset()
  }

  return (
    <>
      <PageHeader title="Rasmiylashtirish" />
      <div className="cols">
        <div>
          {shipments.map((s, i) => <ShippingChoice key={s.baseId} shipment={s} number={i + 1} />)}
          {shipments.some((s) => s.ship.mode === 'delivery') && <AddressBlock addressId={address?.id} onPick={setAddressId} manual={manual} onManual={setManual} />}
          <div className="card" style={{ marginBottom: 12 }}>
            <div className="g2">
              <Field label="Qabul qiluvchi" placeholder="Ism" value={recipient.name} onChange={(e) => setRecipient({ ...recipient, name: e.target.value })} />
              <Field label="Telefon" type="tel" value={recipient.phone} onChange={(e) => setRecipient({ ...recipient, phone: e.target.value })} />
            </div>
          </div>
          <div className="card">
            <h3 style={{ fontSize: 16, marginBottom: 10 }}>To‘lov usuli</h3>
            <div className="pays">{methods.map(([id, name, hint]) => <button type="button" key={id} className="pay" aria-pressed={payment === id} onClick={() => setPayment(id)}><b>{name}</b><small>{hint}</small></button>)}</div>
            <p className="small muted" style={{ margin: '10px 0 0' }}>Onlayn to‘lovda pul tovar topshirilgandan keyin do‘konga o‘tadi.</p>
          </div>
        </div>
        <aside className="card">
          <PromoBox />
          <div className="sum" style={{ marginTop: 14 }}>
            <SummaryRow label="Mahsulotlar" value={sum(subtotal)} />
            <SummaryRow label="Yetkazish va tushirish" value={shipping ? sum(shipping) : 'Bepul'} />
            {discount > 0 && <div><span>Promokod {promo}</span><b className="num" style={{ color: 'var(--ok)' }}>−{money(discount)} so‘m</b></div>}
            <SummaryRow total label="Jami" value={sum(total)} />
          </div>
          <button type="button" className="btn pri full" style={{ marginTop: 14 }} disabled={placing}
            onClick={() => { if (requireAuth('/rasmiylashtirish')) return; if (payment === 'naqd') void placeOrder(); else setPaying(true) }}>{label}</button>
          <p className="small muted" style={{ margin: '10px 0 0' }}>Do‘konlar buyurtmani 15 daqiqa ichida tasdiqlaydi, keyin tovarni skladga olib keladi.</p>
        </aside>
      </div>
      {paying && <PaymentSheet method={payment} total={total} card={card} onClose={() => setPaying(false)} onPay={() => { setPaying(false); void placeOrder() }} />}
    </>
  )
}

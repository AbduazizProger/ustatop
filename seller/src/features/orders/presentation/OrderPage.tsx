import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { cx, digits, fmt, som } from '../../../shared/lib/format'
import { Note, Option, PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import type { Product } from '../../products/domain/entities'
import { useProducts } from '../../products/presentation/productStore'
import { useBase } from '../../store/presentation/storeStore'
import type { Order, OrderStatus } from '../domain/entities'
import { itemsTotal, orderSum } from '../domain/rules'
import { mmss, StatusBadge, useTimeLeft } from './components'
import { useOrders } from './orderStore'
import { PickupQr } from './PickupQr'

const steps = ['Yangi', 'Qabul', 'Skladda', 'Topshirildi']
const stepOf: Record<OrderStatus, number> = { new: 0, accepted: 1, warehouse: 2, done: 3, rejected: -1 }
const reasons = ['Omborda yo‘q', 'Narx o‘zgargan', 'Skladga o‘z vaqtida olib bora olmayman', 'Boshqa sabab']

export default function OrderPage() {
  const { no } = useParams()
  const order = useOrders((s) => s.orders.find((o) => o.no === Number(no)))
  if (!order) return <PageHead title="Buyurtma topilmadi" back />
  return <OrderDetails key={order.no} order={order} />
}

function AcceptTimer({ order }: { order: Order }) {
  const left = useTimeLeft(order)
  return (
    <div className={cx('timer', !left && 'late')}>
      <span>{left ? 'Qabul qiling yoki rad eting' : 'Vaqt tugadi: operator qo‘ng‘iroq qiladi'}</span>
      <b>{mmss(left)}</b>
    </div>
  )
}

function RejectSheet({ order, onClose }: { order: Order; onClose: () => void }) {
  const [reason, setReason] = useState(reasons[0])
  const reject = useOrders((s) => s.reject)
  return (
    <Sheet title={`№${order.no} ni rad etish`} subtitle="Sababini tanlang: operator mijozga boshqa do‘kon taklif qiladi" onClose={onClose}>
      <div className="slots">{reasons.map((r) => <Option key={r} on={r === reason} title={r} onSelect={() => setReason(r)} />)}</div>
      <Note icon="alert" tone="warn" className="mt14">Ko‘p rad etish reytingni pasaytiradi. Faqat bir qismi yo‘q bo‘lsa, «Yo‘qmi yoki kam?» tugmasidan foydalaning.</Note>
      <button type="button" className="btn red full mt14" onClick={() => { reject(order.no, reason); onClose(); toast(`№${order.no} rad etildi`) }}>Rad etish</button>
    </Sheet>
  )
}

function ShortageSheet({ order, index, product, onClose }: { order: Order; index: number; product: Product; onClose: () => void }) {
  const [qty, setQty] = useState('0')
  const setPartial = useOrders((s) => s.setPartial)
  const send = () => {
    setPartial(order.no, index, Math.min(Number(qty), order.items[index].qty))
    onClose()
    toast('Mijozga taklif yuborildi')
  }
  return (
    <Sheet title={product.name} subtitle={`Buyurtmada: ${fmt(order.items[index].qty)} ${product.unit}`} onClose={onClose}>
      <label className="field"><span>Qancha bor?</span><input className="inp big num" inputMode="numeric" value={qty} onChange={(e) => setQty(digits(e.target.value))} /></label>
      <p className="small muted mt8">Mijozga qolganini olish yoki bekor qilish taklif qilinadi. Javobni 10 daqiqa kutamiz, taymer to‘xtaydi.</p>
      <button type="button" className="btn pri full mt14" onClick={send}>Mijozga yuborish</button>
    </Sheet>
  )
}

function OrderDetails({ order }: { order: Order }) {
  const products = useProducts((s) => s.products)
  const { accept, handOver } = useOrders()
  const base = useBase()
  const [rejecting, setRejecting] = useState(false)
  const [missing, setMissing] = useState<number | null>(null)

  const product = (id: number) => products.find((p) => p.id === id)!
  const step = stepOf[order.status]
  const sum = orderSum(order)
  const weight = order.items.reduce((total, i) => total + product(i.productId).weight * i.qty, 0)
  const acceptOrder = () => { accept(order.no); toast(`№${order.no} qabul qilindi · ${base.short} skladiga 17:00 gacha olib boring`) }

  return (
    <>
      <PageHead small={`${order.day}, ${order.time} · ${base.short}`} title={`Buyurtma №${order.no}`} right={<StatusBadge status={order.status} />} back />
      <div className="od">
        <div className="stack">
          {order.status === 'rejected'
            ? <Note icon="alert" tone="warn">Rad etilgan: {order.rejectReason}. Ko‘p rad etish reytingni pasaytiradi.</Note>
            : <div className="card"><div className="steps">{steps.map((label, i) => <div key={label} className={cx(i < step && 'done', i === step && 'cur')}>{label}</div>)}</div></div>}
          {order.status === 'new' && <AcceptTimer order={order} />}
          <div className="tags">
            {order.fromEstimate && <span className="tg info">Smeta kalkulyatoridan</span>}
            <span className="tg gray">{order.delivery}</span>
            <span className={cx('tg', order.paid ? 'ok' : 'gray')}>{order.paid ? 'Onlayn to‘langan' : 'Olishda to‘lanadi'}</span>
          </div>
          {order.status === 'accepted' && (
            <div className="card">
              <h3 className="card-title">Skladga topshirish</h3>
              <div className="hand">
                <div className="qr"><PickupQr seed={`${order.no}${order.code}`} /></div>
                <div className="hand-text">
                  <small className="muted">Topshirish kodi</small>
                  <div className="code num">{order.code}</div>
                  <p className="small muted mt6">Sklad xodimi QR ni skanerlaydi va tovarni sanaydi. Kamomad bo‘lsa, summa qayta hisoblanadi.</p>
                </div>
              </div>
              <div className="kv mt14">
                <div><small>Qayerga</small><b>{base.short} skladi</b><br /><span className="small muted">{base.dock}</span></div>
                <div><small>Qachongacha</small><b>{order.due}</b></div>
                <div><small>Yuk og‘irligi</small><b className="num">{fmt(weight)} kg</b></div>
                <div><small>Ish vaqti</small><b>{base.hours}</b></div>
              </div>
            </div>
          )}
          {(order.status === 'warehouse' || order.status === 'done') && (
            <div className="card">
              <h3 className="card-title">{order.status === 'warehouse' ? 'Sklad qabul qildi' : 'Mijozga topshirildi'}</h3>
              <p className="muted small">{order.status === 'warehouse' ? `${order.receivedAt} · ${base.short} skladi. Mijozga topshirilgach, summa to‘lovga qo‘shiladi.` : 'Summa haftalik to‘lovga qo‘shildi.'}</p>
              {order.shortage && <Note icon="alert" tone="warn" className="mt10">{order.shortage.text}</Note>}
            </div>
          )}
          <div className="card">
            <h3>Tarkibi · {order.items.length} pozitsiya</h3>
            {order.items.map((item, i) => {
              const p = product(item.productId)
              return (
                <div className="it" key={item.productId}>
                  <span className="im"><Illustration art={p.art} /></span>
                  <div>
                    <b>{p.name}</b><small>{fmt(item.qty)} {p.unit} × {som(item.price)}</small>
                    {order.status === 'new' && <><br /><button type="button" className="miss" onClick={() => setMissing(i)}>Yo‘qmi yoki kam?</button></>}
                    {order.partial?.[i] !== undefined && <><br /><span className="tg warn mt6">Mavjud: {order.partial[i]} {p.unit} · mijozga taklif yuborildi</span></>}
                  </div>
                  <span className="tt num">{fmt(item.qty * item.price)}</span>
                </div>
              )
            })}
          </div>
        </div>
        <aside className="stack">
          <div className="card paybox">
            <div className="r"><span className="muted">Sizning narxlaringiz bo‘yicha</span><b className="num">{som(itemsTotal(order))}</b></div>
            {order.shortage && <div className="r"><span className="muted">Kamomad</span><b className="num minus">−{som(order.shortage.sum)}</b></div>}
            <div className="r big"><span>{order.status === 'done' ? 'To‘landi' : 'Topshirilgach olasiz'}</span><b className="num">{som(sum)}</b></div>
            <p className="small muted mt8">Xaridor platforma ustamasi qo‘shilgan narxni to‘laydi. Ustama sizning summangizdan ayirilmaydi.</p>
          </div>
          <div className="card">
            <h3 className="card-title">Xaridor</h3>
            <div className="kv"><div><small>Olish turi</small><b>{order.delivery.split(' · ')[0]}</b></div><div><small>Kontakt</small><b>Operator orqali</b></div></div>
            <p className="small muted mt10">Xaridor bilan STROY operatori bog‘lanadi. Telefon raqami sotuvchiga ko‘rsatilmaydi.</p>
          </div>
          {order.status === 'accepted' && (
            <button type="button" className="btn navy full" onClick={() => { handOver(order.no); toast(`Sklad №${order.no} ni qabul qildi`) }}>
              <Icon name="wh" size={18} /> Skladga olib keldim
            </button>
          )}
          {order.status === 'new' && (
            <div className="actbar">
              <button type="button" className="btn line" onClick={() => setRejecting(true)}>Rad etish</button>
              <button type="button" className="btn pri" onClick={acceptOrder}>Qabul qilish</button>
            </div>
          )}
        </aside>
      </div>
      {rejecting && <RejectSheet order={order} onClose={() => setRejecting(false)} />}
      {missing !== null && <ShortageSheet order={order} index={missing} product={product(order.items[missing].productId)} onClose={() => setMissing(null)} />}
    </>
  )
}

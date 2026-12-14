import { Link, useNavigate } from 'react-router-dom'
import { cx, decimal, digits, fmt, som } from '../../../shared/lib/format'
import { PageHead, Toggle } from '../../../shared/ui/controls'
import { Icon, Stars } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import { useState, type FormEvent } from 'react'
import { useFinance } from '../../finance/presentation/financeStore'
import { useNotifications, useUnread } from '../../notifications/presentation/notificationStore'
import type { Order } from '../../orders/domain/entities'
import { orderSum } from '../../orders/domain/rules'
import { mmss, useItemsLine, useTimeLeft } from '../../orders/presentation/components'
import { useOrders } from '../../orders/presentation/orderStore'
import type { Product } from '../../products/domain/entities'
import { LOW_STOCK } from '../../products/domain/pricing'
import { useProducts } from '../../products/presentation/productStore'
import { useBase, useStore, useStoreLine } from '../../store/presentation/storeStore'

function NewOrderBanner({ order }: { order: Order }) {
  const line = useItemsLine()
  const left = useTimeLeft(order)
  return (
    <Link className="newo w3" to={`/buyurtma/${order.no}`}>
      <i><Icon name="doc" size={26} /></i>
      <span><b>Yangi buyurtma №{order.no}</b><small>{line(order)} · {som(orderSum(order))}</small></span>
      <span className="tm"><small>javob bering</small><br /><b>{mmss(left)}</b></span>
    </Link>
  )
}

function StockSheet({ products, onClose }: { products: Product[]; onClose: () => void }) {
  const update = useProducts((s) => s.update)
  const [values, setValues] = useState(() => Object.fromEntries(products.map((p) => [p.id, String(p.stock)])))
  // the list is fixed when the sheet opens, so rows do not vanish while typing
  const [rows] = useState(products)
  const save = (e: FormEvent) => {
    e.preventDefault()
    rows.forEach((p) => update(p.id, { stock: Number(values[p.id]) || 0 }))
    onClose()
    toast('Qoldiq yangilandi')
  }
  return (
    <Sheet title="Qoldiqni yangilash" subtitle="Tugayotgan tovarlar" onClose={onClose}>
      <form className="stack" onSubmit={save} noValidate>
        {rows.map((p) => (
          <label className="field" key={p.id}><span>{p.name}</span>
            <input className="inp num" inputMode="numeric" value={values[p.id]} onChange={(e) => setValues({ ...values, [p.id]: digits(e.target.value) })} />
          </label>
        ))}
        <button type="submit" className="btn pri full">Saqlash</button>
      </form>
    </Sheet>
  )
}

export default function DashboardPage() {
  const { orders, setTab } = useOrders()
  const { products, setFilter } = useProducts()
  const { store, open, setOpen } = useStore()
  const base = useBase()
  const line = useStoreLine()
  const itemsLine = useItemsLine()
  const balance = useFinance((s) => s.balance)
  const notificationCount = useNotifications((s) => s.items.length)
  const unread = useUnread()
  const navigate = useNavigate()
  const [restocking, setRestocking] = useState(false)

  const today = orders.filter((o) => o.day === 'Bugun')
  const sales = today.filter((o) => o.status !== 'rejected').reduce((sum, o) => sum + orderSum(o), 0)
  const fresh = orders.filter((o) => o.status === 'new')
  const toWarehouse = orders.filter((o) => o.status === 'accepted')
  const low = products.filter((p) => p.status === 'sale' && p.stock <= LOW_STOCK)
  const noNorm = products.filter((p) => p.hasNorm === false).length

  const toggleOpen = (value: boolean) => {
    setOpen(value)
    toast(value ? 'Do‘kon ochildi' : 'Do‘kon yopildi: tovarlar vaqtincha ko‘rinmaydi')
  }

  return (
    <>
      <PageHead small={line} title="Bosh sahifa" right={
        <Link className="ib" to="/bildirishnomalar" aria-label={`Bildirishnomalar (${notificationCount})`}><Icon name="bell" />{unread > 0 && <span className="dot" />}</Link>
      } />
      <div className="dash">
        <div className="card open-card w3">
          <div className="grow">
            <b>{open ? 'Do‘kon ochiq' : 'Do‘kon yopiq'}</b>
            <p className="muted">{open ? 'Xaridorlar tovarlaringizni ko‘radi va buyurtma bera oladi' : 'Tovarlar katalogda ko‘rinmaydi, yangi buyurtma kelmaydi'}</p>
          </div>
          <Toggle checked={open} onChange={toggleOpen} label="Do‘kon ochiq" />
        </div>
        {fresh.map((o) => <NewOrderBanner key={o.no} order={o} />)}
        <div className="card stat w2"><small>Bugungi savdo, sizning narxlaringizda</small><div className="big num">{som(sales)}</div></div>
        <div className="card stat"><small>Bugun buyurtmalar</small><div className="mid num">{today.length}</div><Link to="/buyurtmalar" onClick={() => setTab('new')}>{fresh.length} tasi javob kutmoqda</Link></div>
        <div className="card stat"><small>To‘lovga</small><div className="mid num">{fmt(balance.payable)}</div><Link to="/moliya">{balance.payDate}</Link></div>
        <div className="card stat"><small>Skladga olib borish</small><div className="mid num">{toWarehouse.length}</div>
          <Link to="/buyurtmalar" onClick={() => setTab('accepted')}>{toWarehouse.length ? `eng yaqini: ${toWarehouse[0].due}` : 'hammasi topshirilgan'}</Link>
        </div>
        <div className="card stat"><small>Reyting</small><div className="mid">{decimal(store.rating)} <Stars value={Math.round(store.rating)} size={18} /></div><Link to="/sharhlar">{store.reviewCount} sharh · 0 rad, 1 kechikish</Link></div>
        <div className="card feat w2">
          <i><Icon name="calc" size={26} /></i>
          <div>
            <b>Tovarlaringiz bu hafta 14 ta smetada</b>
            <p>Smetani xaridorlar ta’mir kalkulyatorida tuzadi. {noNorm ? `${noNorm} ta tovarda sarf me’yori to‘ldirilmagan, ular smetaga tushmaydi.` : 'Barcha tovarlarda sarf me’yori bor.'}</p>
            {noNorm > 0 && <button type="button" className="lnk mt8" onClick={() => { setFilter('noNorm'); navigate('/tovarlar') }}>Sarfni to‘ldirish</button>}
          </div>
        </div>
        <div className="card">
          <div className="lst-h"><b>Tugayapti</b>{low.length > 0 && <button type="button" className="lnk" onClick={() => setRestocking(true)}>Qoldiqni yangilash</button>}</div>
          {low.length
            ? low.map((p) => <div className="lrow" key={p.id}><Link to={`/tovar/${p.id}`}>{p.name.split(',')[0]}</Link><span className={cx('pill', p.stock <= 6 ? 'red' : 'warn')}>{p.stock} {p.unit}</span></div>)
            : <p className="muted small mt10">Hammasi yetarli</p>}
        </div>
        {toWarehouse.length > 0 && (
          <div className="card w2">
            <div className="lst-h"><b>Skladga olib boring</b><span className="small muted">{base.name}</span></div>
            {toWarehouse.map((o) => <Link className="lrow" key={o.no} to={`/buyurtma/${o.no}`}><span><b>№{o.no}</b> · {itemsLine(o)}</span><span className="pill warn">{o.due}</span></Link>)}
          </div>
        )}
      </div>
      {restocking && <StockSheet products={low} onClose={() => setRestocking(false)} />}
    </>
  )
}

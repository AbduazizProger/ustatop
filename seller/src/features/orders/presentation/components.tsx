import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { cx, fmt, som } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { useProducts } from '../../products/presentation/productStore'
import type { Order, OrderStatus } from '../domain/entities'
import { orderSum, timeLeft } from '../domain/rules'

const badges: Record<OrderStatus, [string, string]> = {
  new: ['Yangi', 'red'], accepted: ['Qabul qilingan', 'y'], warehouse: ['Skladda', 'info'], done: ['Yakunlandi', 'ok'], rejected: ['Rad etilgan', 'gray'],
}
export const StatusBadge = ({ status }: { status: OrderStatus }) => <span className={`tg ${badges[status][1]}`}>{badges[status][0]}</span>

/** milliseconds left to answer a new order, ticking every second */
export function useTimeLeft(order: Order) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return timeLeft(order, now)
}
export const mmss = (ms: number) => `${Math.floor(ms / 60_000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`

/** "Sement × 20 · Qum × 2" */
export function useItemsLine() {
  const products = useProducts((s) => s.products)
  return (o: Order) => o.items.map((i) => `${products.find((p) => p.id === i.productId)?.name.split(',')[0]} × ${fmt(i.qty)}`).join(' · ')
}

export function OrderCard({ order }: { order: Order }) {
  const line = useItemsLine()
  const left = useTimeLeft(order)
  const to = `/buyurtma/${order.no}`
  return (
    <div className={cx('oc', order.status === 'new' && 'new')}>
      <div className="oc-h">
        <span><b>№{order.no}</b> <span className="t">· {order.day === 'Bugun' ? '' : `${order.day} `}{order.time}</span></span>
        <StatusBadge status={order.status} />
      </div>
      <div className="items">{line(order)}</div>
      <div className="tags">
        {order.status === 'accepted' && <span className="tg warn"><Icon name="wh" size={14} stroke={2} /> Skladga: {order.due}</span>}
        {order.fromEstimate && <span className="tg info">Smetadan</span>}
        <span className="tg gray">{order.delivery}</span>
        {order.shortage && <span className="tg warn">Kamomad</span>}
      </div>
      <div className="sum"><span>{order.status === 'rejected' ? 'Rad etilgan' : 'Sizga to‘lanadi'}</span><b className="num">{som(orderSum(order))}</b></div>
      {order.status === 'new'
        ? <Link className="btn pri full" to={to}>Ochish va qabul qilish · {Math.ceil(left / 60_000)} daq</Link>
        : <Link className="btn sec full" to={to}>Ochish</Link>}
    </div>
  )
}

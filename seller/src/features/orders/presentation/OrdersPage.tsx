import { PageHead } from '../../../shared/ui/controls'
import { useBase, useStore } from '../../store/presentation/storeStore'
import { isArchived } from '../domain/rules'
import type { Order } from '../domain/entities'
import { OrderCard } from './components'
import { useOrders, type OrderTab } from './orderStore'

const tabs: [OrderTab, string][] = [['new', 'Yangi'], ['accepted', 'Ishda'], ['warehouse', 'Skladda'], ['archive', 'Arxiv']]
const inTab = (tab: OrderTab) => (o: Order) => (tab === 'archive' ? isArchived(o) : o.status === tab)

export default function OrdersPage() {
  const { orders, tab, setTab } = useOrders()
  const name = useStore((s) => s.store.name)
  const base = useBase()
  const list = orders.filter(inTab(tab))
  return (
    <>
      <PageHead small={`${name} · barcha buyurtmalar`} title="Buyurtmalar" right={<span className="small muted head-date">bugun, 21-noyabr</span>} />
      <div className="seg mb16">
        {tabs.map(([key, label]) => {
          const count = orders.filter(inTab(key)).length
          return <button type="button" key={key} aria-pressed={tab === key} onClick={() => setTab(key)}>{label}{count > 0 && ` · ${count}`}</button>
        })}
      </div>
      {list.length
        ? <div className="olist">{list.map((o) => <OrderCard key={o.no} order={o} />)}</div>
        : <div className="empty"><b>Bu yerda hozircha bo‘sh</b>{tab === 'new' && 'Yangi buyurtma kelganda ovozli signal va SMS keladi.'}</div>}
      {tab === 'new' && <p className="rule">Yangi buyurtmani ish vaqtida 15 daqiqa ichida qabul qiling yoki rad eting. Keyin operator qo‘ng‘iroq qiladi, so‘ng buyurtma avtomatik rad etiladi.</p>}
      {tab === 'accepted' && <p className="rule">Qabul qilingan tovarni muddatida {base.short} skladiga olib boring.</p>}
    </>
  )
}

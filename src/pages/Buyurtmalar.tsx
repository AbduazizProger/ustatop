import { useT } from '../i18n'
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { OrderCard } from '../components/OrderCard'
import { categories } from '../data/categories'
import { orders } from '../data/orders'
import { regions } from '../data/regions'

export default function Buyurtmalar() {
  const t = useT()
  const [cat, setCat] = useState('')
  const [region, setRegion] = useState('')
  const list = useMemo(() => orders.filter((o) => (!cat || o.category === cat) && (!region || o.region === region)), [cat, region])
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-3xl font-extrabold">{t("Buyurtmalar")}</h1><p className="mt-1 text-ink-500">{t("Ustalar uchun ochiq ishlar — taklif bering va mijoz toping")}</p></div>
        <Link to="/buyurtma/yangi" className="btn-primary"><Plus size={16} />{t("Buyurtma berish")}</Link>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)} aria-label={t("Kasb")}><option value="">{t("Barcha kasblar")}</option>{categories.map((c) => <option key={c.id} value={c.id}>{t(c.name)}</option>)}</select>
        <select className="input" value={region} onChange={(e) => setRegion(e.target.value)} aria-label={t("Hudud")}><option value="">{t("Barcha hududlar")}</option>{regions.map((r) => <option key={r} value={r}>{t(r)}</option>)}</select>
      </div>
      <div className="mt-6 space-y-4">
        {list.map((o) => <OrderCard key={o.id} o={o} />)}
        {!list.length && <div className="card p-12 text-center text-ink-500">{t("Bu filtr bo'yicha buyurtma yo'q.")}</div>}
      </div>
    </div>
  )
}

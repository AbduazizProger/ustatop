import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cx, som } from '../../../shared/lib/format'
import { PageHead, Toggle } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import { useStore } from '../../store/presentation/storeStore'
import type { Product } from '../domain/entities'
import { LOW_STOCK } from '../domain/pricing'
import { matches, useProducts, type ProductFilter } from './productStore'

const filters: [ProductFilter, string][] = [['all', 'Hammasi'], ['sale', 'Sotuvda'], ['stop', 'Stop-list'], ['moderation', 'Moderatsiya'], ['rejected', 'Rad etilgan'], ['noNorm', 'Sarfsiz']]
const excelSteps = ['STROY shablonini oling (narx, birlik, qoldiq, sarf me’yori ustunlari bor)', 'Shablonni to‘ldiring yoki 1C’dan eksport qiling', 'Faylni shu yerga yuklang: xatolar qatorma-qator ko‘rsatiladi']

function ProductRow({ product: p }: { product: Product }) {
  const update = useProducts((s) => s.update)
  const to = `/tovar/${p.id}`
  const toggle = (onSale: boolean) => {
    update(p.id, { status: onSale ? 'sale' : 'stop' })
    toast(onSale ? 'Sotuvga qaytarildi' : 'Stop-listga olindi')
  }
  return (
    <div className="pr">
      <Link className="im" to={to} aria-hidden="true" tabIndex={-1}><Illustration art={p.art} /></Link>
      <div className="grow">
        <Link className="nm" to={to}>{p.name}</Link>
        <div className="pz num">{som(p.price)} / {p.unit}</div>
        {p.stock === 0 ? <div className="stk none">Qoldiq: 0 · tugagan</div>
          : p.stock <= LOW_STOCK ? <div className="stk low">Qoldiq: {p.stock} {p.unit} · tugayapti</div>
            : <div className="stk ok">Qoldiq: {p.stock} {p.unit}</div>}
        <div className="flags">
          {p.hasNorm === false && <span className="tg warn">Sarf me’yori yo‘q</span>}
          {p.status === 'rejected' && <span className="tg red wrapping">{p.rejectReason}</span>}
        </div>
      </div>
      {p.status === 'moderation' ? <span className="tg info">Moderatsiyada</span>
        : p.status === 'rejected' ? <span className="tg red">Rad etilgan</span>
          : <div className="sw"><Toggle checked={p.status === 'sale'} onChange={toggle} label={`${p.name}: sotuvda`} />{p.status === 'sale' ? 'sotuvda' : 'stop-list'}</div>}
    </div>
  )
}

function ExcelSheet({ onClose }: { onClose: () => void }) {
  const [file, setFile] = useState('')
  return (
    <Sheet title="Excel’dan yuklash" subtitle="Bir vaqtda 500 tagacha tovar" onClose={onClose}>
      <div className="offer">{excelSteps.map((step, i) => <div key={step}><b className="step-no">{i + 1}.</b><span>{step}</span></div>)}</div>
      <label className={cx('upl mt14', file && 'has')}>
        <Icon name="xls" />
        <span>{file || 'Faylni tanlang'}<small>{file ? 'tayyor' : '.xlsx yoki .csv'}</small></span>
        <input type="file" accept=".xlsx,.csv" onChange={(e) => setFile(e.target.files?.[0]?.name ?? '')} />
      </label>
      {/* file processing arrives with the backend */}
      <button type="button" className="btn pri full mt14" onClick={() => { onClose(); toast('Excel yuklash hali ishga tushmagan') }}>Yuklash va tekshirish</button>
    </Sheet>
  )
}

export default function ProductsPage() {
  const { products, filter, query, setFilter, setQuery } = useProducts()
  const name = useStore((s) => s.store.name)
  const [excel, setExcel] = useState(false)
  const q = query.trim().toLowerCase()
  const list = products.filter(matches(filter)).filter((p) => p.name.toLowerCase().includes(q))

  return (
    <>
      <PageHead small={`${name} · ${products.length} pozitsiya`} title="Tovarlar"
        right={<Link className="ib y" to="/tovar/yangi" aria-label="Yangi tovar"><Icon name="plus" size={24} stroke={2.4} /></Link>} />
      <div className="stack">
        <label className="srch">
          <Icon name="search" size={20} />
          <input type="search" placeholder="Qidirish: sement, kley, profil…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Tovar qidirish" />
        </label>
        <div className="chips">
          {filters.map(([key, label]) => {
            const count = products.filter(matches(key)).length
            if (!count && key !== 'all') return null
            return <button type="button" key={key} className={cx('chip', filter === key && 'on')} aria-pressed={filter === key} onClick={() => setFilter(key)}>{label} · {count}</button>
          })}
        </div>
        <button type="button" className="xls" onClick={() => setExcel(true)}>
          <i><Icon name="xls" size={20} /></i><span>Ko‘p tovarni Excel’dan yuklash</span><small>qanday ishlaydi</small>
        </button>
        <div className="plist">
          {list.length ? list.map((p) => <ProductRow key={p.id} product={p} />) : <div className="empty"><b>Topilmadi</b>Boshqa so‘z bilan qidiring.</div>}
        </div>
      </div>
      {excel && <ExcelSheet onClose={() => setExcel(false)} />}
    </>
  )
}

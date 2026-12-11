import { useState } from 'react'
import { useCatalog } from '../../../app/services'
import { money, quantity } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Chip, Option, sum } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { PAYMENT_LABEL } from '../../cart/domain/entities'
import { orderTotal, type Order } from '../domain/entities'
import { useOrders } from './orderStore'

const REVIEW_TAGS = ['Sifat yaxshi', 'Tez tayyor bo‘ldi', 'Narxi arzon', 'Sklad xodimlari yordam berdi', 'Qadoq butun']
const RETURN_REASONS = ['Ortiqcha qoldi', 'Nuqsonli', 'Boshqa mahsulot keldi', 'Fikrimni o‘zgartirdim']

export function ReviewSheet({ title, orderNo, onClose }: { title: string; orderNo?: number; onClose: () => void }) {
  const update = useOrders((s) => s.update)
  const [stars, setStars] = useState(5)
  const [tags, setTags] = useState<string[]>([])
  const send = () => {
    if (orderNo) update(orderNo, { reviewed: true })
    onClose()
    toast('Rahmat! Sharhingiz moderatsiyadan keyin chiqadi')
  }
  return (
    <Sheet title="Sharh qoldirish" subtitle={title} onClose={onClose}>
      <div className="stars" role="group" aria-label="Baho">
        {[1, 2, 3, 4, 5].map((i) => <button type="button" key={i} className={i <= stars ? 'on' : ''} aria-label={`${i} yulduz`} aria-pressed={i <= stars} onClick={() => setStars(i)}><Star size={34} /></button>)}
      </div>
      <div className="chips" style={{ margin: '14px 0 0', padding: 0, flexWrap: 'wrap' }}>
        {REVIEW_TAGS.map((t) => <Chip key={t} on={tags.includes(t)} onClick={() => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t])}>{t}</Chip>)}
      </div>
      <label className="field" style={{ marginTop: 14 }}><span>Izoh</span><textarea className="inp" placeholder="Nima yoqdi, nima yoqmadi?" /></label>
      <button type="button" className="btn pri full" style={{ marginTop: 14 }} onClick={send}>Yuborish</button>
    </Sheet>
  )
}

export function ReturnSheet({ order: o, onClose }: { order: Order; onClose: () => void }) {
  const catalog = useCatalog()
  const update = useOrders((s) => s.update)
  const [productId, setProductId] = useState(o.items[0].productId)
  const [reason, setReason] = useState<string | null>(null)
  const [error, setError] = useState('')
  const send = () => {
    if (!reason) return setError('Sababini tanlang')
    update(o.no, { returnRequested: true })
    onClose()
    toast('So‘rov yuborildi · sklad 1 ish kunida javob beradi')
  }
  return (
    <Sheet title="Qaytarish so‘rovi" subtitle={`Buyurtma №${o.no} · 14 kun ichida, ochilmagan qadoq`} onClose={onClose}>
      <h4 style={{ fontSize: 14, marginBottom: 8 }}>Qaysi mahsulot?</h4>
      <div className="opts">
        {o.items.map((i) => {
          const p = catalog.product(i.productId)
          return <Option key={i.productId} selected={productId === i.productId} onSelect={() => setProductId(i.productId)} title={p.name} hint={`${quantity(i.qty)} ${p.unit} × ${sum(i.price)}`} />
        })}
      </div>
      <h4 style={{ fontSize: 14, margin: '14px 0 8px' }}>Sababi</h4>
      <div className="chips" style={{ margin: 0, padding: 0, flexWrap: 'wrap' }}>{RETURN_REASONS.map((r) => <Chip key={r} on={reason === r} onClick={() => { setReason(r); setError('') }}>{r}</Chip>)}</div>
      <label className="upl" style={{ marginTop: 14 }}><Icon name="photo" size={22} /><span>Qadoq rasmini qo‘shing</span><input type="file" accept="image/*" /></label>
      {error && <p className="err">{error}</p>}
      <button type="button" className="btn pri full" style={{ marginTop: 14 }} onClick={send}>So‘rov yuborish</button>
      <p className="small muted" style={{ margin: '10px 0 0' }}>Tovarni {catalog.base(o.baseId).short} skladiga olib kelasiz. Pul tekshiruvdan keyin 3 ish kunida qaytadi.</p>
    </Sheet>
  )
}

const Line = ({ label, value }: { label: React.ReactNode; value: React.ReactNode }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}><span>{label}</span><span className="num">{value}</span></div>
)

export function ReceiptSheet({ order: o, onClose }: { order: Order; onClose: () => void }) {
  const catalog = useCatalog()
  const total = orderTotal(o)
  return (
    <Sheet title="Elektron chek" subtitle={`Buyurtma №${o.no} · namuna`} onClose={onClose}>
      <div className="receipt">
        <div style={{ textAlign: 'center' }}><b>STROY</b><br />Toshkent sh. · rekvizitlar namunaviy</div>
        {o.items.map((i) => <Line key={i.productId} label={`${catalog.product(i.productId).name} × ${money(i.qty)}`} value={money(i.qty * i.price)} />)}
        {o.shipping > 0 && <Line label="Yetkazish xizmati" value={money(o.shipping)} />}
        {!!o.discount && <Line label="Chegirma" value={`−${money(o.discount)}`} />}
        <div style={{ borderTop: '1px dashed #C4CBD8', paddingTop: 6 }}><Line label={<b>JAMI</b>} value={<b>{money(total)}</b>} /></div>
        <Line label="shu jumladan QQS 12%" value={money((total * 12) / 112)} />
        <Line label="To‘lov" value={PAYMENT_LABEL[o.payment]} />
        <div style={{ textAlign: 'center', marginTop: 6 }}>Fiskal belgi: {String(o.no * 7919).padStart(12, '0')}</div>
      </div>
      <p className="small muted" style={{ margin: '10px 0 0' }}>Haqiqiy ilovada chek soliq tizimidagi virtual kassa orqali beriladi.</p>
    </Sheet>
  )
}

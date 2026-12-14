import { useState } from 'react'
import { cx, decimal, digits, fmt, som } from '../../../shared/lib/format'
import { Note, Option, PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import { useProducts } from '../../products/presentation/productStore'
import { useStoreLine } from '../../store/presentation/storeStore'
import type { CampaignStatus, Slot } from '../domain/entities'
import { useAds } from './adStore'

const slots: Record<Slot, { title: string; text: string; price: string; short: string }> = {
  catalog: { title: 'Katalog boshida', text: 'tanlangan kategoriyada 1–3 o‘rin', price: '≈ 900 so‘m / bosish', short: 'katalog' },
  feed: { title: 'Tovarlar lentasi', text: 'bosh sahifa va qidiruvda', price: '≈ 650 so‘m / bosish', short: 'lenta' },
  banner: { title: 'Bosh sahifa banneri', text: 'karusel, moderatsiyadan o‘tadi', price: 'kuniga 250 000 so‘m', short: 'banner' },
}
const statuses: Record<CampaignStatus, [string, string]> = { on: ['Faol', 'ok'], moderation: ['Moderatsiyada', 'info'], finished: ['Tugagan', 'gray'] }

function NewCampaignSheet({ onClose }: { onClose: () => void }) {
  const products = useProducts((s) => s.products).filter((p) => p.status === 'sale')
  const add = useAds((s) => s.add)
  const [slot, setSlot] = useState<Slot>('catalog')
  const [productId, setProductId] = useState(products[0]?.id)
  const [daily, setDaily] = useState('50000')
  const [days, setDays] = useState(7)

  const send = () => {
    const product = products.find((p) => p.id === productId)
    if (!product) return toast('Sotuvda tovar yo‘q')
    if (!Number(daily)) return toast('Kunlik byudjetni kiriting')
    add({ id: Date.now(), name: `${product.name.split(',')[0]}: ${slots[slot].short}`, slot, productId: product.id, status: 'moderation', budget: Number(daily) * days, spent: 0, views: 0, clicks: 0, orders: 0 })
    onClose()
    toast('Kampaniya moderatsiyaga yuborildi')
  }

  return (
    <Sheet title="Yangi kampaniya" subtitle="Qayerda ko‘rsatamiz?" onClose={onClose}>
      <div className="slots">
        {(Object.keys(slots) as Slot[]).map((key) => <Option key={key} on={slot === key} title={slots[key].title} text={slots[key].text} extra={slots[key].price} onSelect={() => setSlot(key)} />)}
      </div>
      <label className="field mt14"><span>Tovar</span>
        <select className="inp" value={productId} onChange={(e) => setProductId(Number(e.target.value))}>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </label>
      <div className="grid2 mt14">
        <label className="field"><span>Kunlik byudjet, so‘m</span><input className="inp num" inputMode="numeric" value={daily} onChange={(e) => setDaily(digits(e.target.value))} /></label>
        <label className="field"><span>Muddat</span>
          <select className="inp" value={days} onChange={(e) => setDays(Number(e.target.value))}>{[7, 14, 30].map((d) => <option key={d} value={d}>{d} kun</option>)}</select>
        </label>
      </div>
      <button type="button" className="btn pri full mt14" onClick={send}>Moderatsiyaga yuborish</button>
    </Sheet>
  )
}

export default function AdsPage() {
  const { balance, campaigns, toggle } = useAds()
  const products = useProducts((s) => s.products)
  const line = useStoreLine()
  const [creating, setCreating] = useState(false)

  return (
    <>
      <PageHead small={line} title="Reklama" right={<button type="button" className="ib y" onClick={() => setCreating(true)} aria-label="Yangi kampaniya"><Icon name="plus" size={24} stroke={2.4} /></button>} />
      <div className="stack">
        <div className="card row wrap">
          <div className="grow"><small className="muted">Reklama hisobi</small><div className="num ad-balance">{som(balance)}</div></div>
          <button type="button" className="btn navy sm" onClick={() => toast('Click yoki Payme orqali to‘ldirish hali ishga tushmagan')}>Hisobni to‘ldirish</button>
        </div>
        <Note icon="info">Reklama xaridorga doim «Reklama» belgisi bilan ko‘rinadi. To‘lov faqat bosish uchun olinadi, kunlik byudjetdan oshmaydi.</Note>
        <div className="olist">
          {campaigns.map((c) => (
            <div className="camp" key={c.id}>
              <div className="camp-h">
                <div><b>{c.name}</b><small>{slots[c.slot].title} · {products.find((p) => p.id === c.productId)?.name.split(',')[0]}</small></div>
                <span className={`tg ${statuses[c.status][1]}`}>{statuses[c.status][0]}</span>
              </div>
              <div className="mets">
                <div><b className="num">{fmt(c.views)}</b><small>ko‘rish</small></div>
                <div><b className="num">{fmt(c.clicks)}</b><small>bosish</small></div>
                <div><b className="num">{c.orders}</b><small>buyurtma</small></div>
                <div><b className="num">{c.views ? decimal(Number(((c.clicks / c.views) * 100).toFixed(1))) : 0}%</b><small>CTR</small></div>
              </div>
              <div>
                <div className="row between small mb6"><span className="muted">Sarflandi</span><b className="num">{fmt(c.spent)} / {som(c.budget)}</b></div>
                <div className="budget"><i style={{ width: `${Math.min(100, (c.spent / c.budget) * 100)}%` }} /></div>
              </div>
              {c.status !== 'moderation' && (
                <button type="button" className={cx('btn sm start', c.status === 'on' ? 'line' : 'sec')} onClick={() => { toggle(c.id); toast(c.status === 'on' ? 'Kampaniya to‘xtatildi' : 'Kampaniya ishga tushdi') }}>
                  {c.status === 'on' ? 'To‘xtatish' : 'Qayta ishga tushirish'}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
      {creating && <NewCampaignSheet onClose={() => setCreating(false)} />}
    </>
  )
}

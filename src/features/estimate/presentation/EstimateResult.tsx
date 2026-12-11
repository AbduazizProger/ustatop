import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { cx, millions, money, quantity, rating } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Field, Option, SummaryRow, sum } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useRequireAuth } from '../../account/presentation/auth'
import { useCart } from '../../cart/presentation/cartStore'
import { BaseOptions } from '../../catalog/presentation/components'
import type { Estimate, MaterialLine, Section, WorkLine } from '../domain/calculate'
import { useEstimate } from './estimateStore'

function VariantSheet({ line, onClose }: { line: MaterialLine; onClose: () => void }) {
  const catalog = useCatalog()
  const override = useEstimate((s) => s.override)
  const alternatives = catalog.alternatives(line.originalId)
  return (
    <Sheet title="Variantlarni solishtirish" subtitle={`${quantity(line.qty)} ${line.product.unit} kerak · smetadagi miqdor saqlanadi`} onClose={onClose}>
      {alternatives.length > 1 && (
        <>
          <h4 style={{ fontSize: 14, marginBottom: 8 }}>Mahsulot</h4>
          <div className="opts" style={{ marginBottom: 14 }}>
            {alternatives.map((id) => {
              const p = catalog.product(id)
              const price = catalog.minOffer(id).price
              return (
                <Option key={id} selected={line.product.id === id} onSelect={() => override(line.key, { productId: id, baseId: undefined, included: true })}
                  title={p.name} hint={<>{p.spec} · <Star size={11} /> {rating(p.rating)}</>}
                  aside={<span className="num">{money(price)}<br /><small style={{ fontWeight: 500 }}>jami {millions(price * line.qty)}</small></span>} />
              )
            })}
          </div>
        </>
      )}
      <h4 style={{ fontSize: 14, marginBottom: 8 }}>Baza va do‘kon</h4>
      <BaseOptions productId={line.product.id} selected={line.baseId} onSelect={(baseId) => override(line.key, { productId: line.product.id, baseId, included: true })} />
      <button type="button" className="btn pri full" style={{ marginTop: 14 }} onClick={onClose}>Tayyor</button>
    </Sheet>
  )
}

function Material({ line, onCompare }: { line: MaterialLine; onCompare: () => void }) {
  const catalog = useCatalog()
  const override = useEstimate((s) => s.override)
  const p = line.product
  return (
    <div className={cx('sr', !line.included && 'off')}>
      <input type="checkbox" checked={line.included} aria-label="Savatga qo‘shish" onChange={(e) => override(line.key, { included: e.target.checked })} />
      <div>
        <div className="n">{p.name}</div>
        <div className="q num">{quantity(line.qty)} {p.unit} × {sum(line.price)} · {catalog.base(line.baseId).short}</div>
        <div className="nt">{line.note}</div>
        <div className="tags">
          {line.unconfirmed && <span className="tg warn">Narx tasdiqlanmagan</span>}
          {catalog.alternatives(line.originalId).length > 1 && <span className="tg gray">Variantlar bor</span>}
        </div>
        <button type="button" className="vb" onClick={onCompare}>Narx va variantlarni solishtirish <Icon name="right" size={13} stroke={2.2} /></button>
      </div>
      <div className="tt num">{money(line.total)}</div>
    </div>
  )
}

function Labour({ line, note }: { line: WorkLine; note?: string }) {
  return (
    <div className="sr wk">
      <span />
      <div>
        <div className="n">{line.name}</div>
        <div className="q num">{quantity(line.qty)} {line.unit} × {sum(line.rate)}</div>
        {note && <div className="tags"><span className="tg warn">{note}</span></div>}
      </div>
      <div className="tt num">{money(line.qty * line.rate)}</div>
    </div>
  )
}

function SectionCard({ section, onCompare }: { section: Section; onCompare: (key: string) => void }) {
  return (
    <div className="sm-sec">
      <div className="sm-sec-h"><b>{section.title}</b><span className="num">{sum(section.total)}</span></div>
      {section.materials.map((m) => <Material key={m.key} line={m} onCompare={() => onCompare(m.key)} />)}
      {section.extra.map((l) => <Labour key={l.name} line={l} note="Katalogda yo‘q · taxminiy narx" />)}
      {section.work.length > 0 && <><div className="wk-h">Ishlar</div>{section.work.map((w) => <Labour key={w.name} line={w} />)}</>}
    </div>
  )
}

const METHOD = [
  'Devor yuzasi pol maydoni va xonalar sonidan: har bir xona perimetri × shift balandligi, eshik va derazalar uchun 15% ayirilgan.',
  'Sarf me’yorlari: umumiy qurilish me’yorlari (ShNQ/KMK) va ishlab chiqaruvchilar ko‘rsatkichlari. Har bir qatorda formula ko‘rsatilgan.',
  'Hammom 2,0×2,2 m deb olingan. Laminat va kafelga kesish uchun 7–10%, oboiga naqsh moslash uchun 15% zaxira qo‘shilgan.',
  'Narxlar: har bir material uchun eng arzon tasdiqlangan baza. Bazani yoki variantni qatorda o‘zgartirishingiz mumkin.',
  'Ish haqi Toshkentdagi o‘rtacha usta narxlari bo‘yicha. Natija taxminiy (±10–15%); yakuniy hajmni usta o‘lchovdan keyin tasdiqlaydi.',
]

export function EstimateResult({ estimate: e }: { estimate: Estimate }) {
  const navigate = useNavigate()
  const requireAuth = useRequireAuth()
  const add = useCart((s) => s.add)
  const { save, setAttachToPost } = useEstimate()
  const [comparing, setComparing] = useState<string | null>(null)
  const [title, setTitle] = useState<string | null>(null)
  const compared = e.sections.flatMap((s) => s.materials).find((m) => m.key === comparing)

  const addToCart = () => {
    const chosen = e.sections.flatMap((s) => s.materials).filter((m) => m.included)
    chosen.forEach((m) => add({ productId: m.product.id, baseId: m.baseId, qty: m.qty, fromEstimate: true }))
    toast(`${chosen.length} ta material savatga qo‘shildi`)
  }

  return (
    <div className="sm-res">
      <div className="sm-sum">
        <small>Umumiy taxminiy smeta · {quantity(e.area)} m²</small>
        <div className="big num">{sum(e.total)}</div>
        <div className="rows">
          <SummaryRow label="Materiallar (katalog narxlari)" value={money(e.materials)} />
          {e.work > 0 && <SummaryRow label="Ishlar" value={money(e.work)} />}
          {e.extra > 0 && <SummaryRow label="Muhandislik (taxminiy)" value={money(e.extra)} />}
          <SummaryRow label="Kutilmagan xarajatlar, 5%" value={money(e.reserve)} />
          <SummaryRow label="1 m² uchun" value={money(e.area ? e.total / e.area : 0)} />
        </div>
        <div className="acts">
          <button type="button" className="btn pri" onClick={addToCart}><Icon name="cart" size={18} /> Tanlanganlarni savatga · {e.selected} ta</button>
          <button type="button" className="btn line" onClick={() => { if (!requireAuth('/smeta')) setTitle(`Xonadon ta’miri, ${quantity(e.area)} m²`) }}><Icon name="save" size={18} /> Smetani saqlash</button>
          <Link className="btn line" to="/elon" onClick={() => setAttachToPost(true)}><Icon name="mega" size={18} /> Shu smeta bilan usta topish</Link>
        </div>
      </div>
      {e.unconfirmed > 0 && <div className="note warn" style={{ marginTop: 12 }}><Icon name="alert" size={18} /><span>Ba’zi pozitsiyalarning narxi do‘konlar tomonidan tasdiqlanmagan (≈ {millions(e.unconfirmed)} so‘m). Ular sariq belgilangan va savatga avtomatik qo‘shilmaydi.</span></div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
        {e.sections.map((s) => <SectionCard key={s.id} section={s} onCompare={setComparing} />)}
      </div>
      <details className="how2" style={{ marginTop: 12 }}><summary>Qanday hisoblandi?</summary><ul>{METHOD.map((m) => <li key={m}>{m}</li>)}</ul></details>
      <div className="sm-bar"><div><small>Taxminiy smeta</small><b className="num">{millions(e.total)} so‘m</b></div><button type="button" className="btn pri sm" onClick={addToCart}>Savatga</button></div>

      {compared && <VariantSheet line={compared} onClose={() => setComparing(null)} />}
      {title !== null && (
        <Sheet title="Smetani saqlash" subtitle="Profil → Saqlangan smetalar bo‘limida turadi" onClose={() => setTitle(null)}>
          <form onSubmit={(ev) => { ev.preventDefault(); save(title.trim() || 'Smeta'); setTitle(null); toast('Smeta saqlandi'); navigate('/smeta', { replace: true }) }}>
            <Field label="Nomi" value={title} onChange={(ev) => setTitle(ev.target.value)} />
            <button type="submit" className="btn pri full" style={{ marginTop: 14 }}>Saqlash</button>
          </form>
        </Sheet>
      )}
    </div>
  )
}

import { useState, type FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { cx, digits, som } from '../../../shared/lib/format'
import { FormError, Note, PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { toast } from '../../../shared/ui/toast'
import { useBase } from '../../store/presentation/storeStore'
import { CATEGORIES, NORM_TYPES, UNITS, type CategoryId, type NormType, type Product, type Unit } from '../domain/entities'
import { buyerPrice, MARKUP } from '../domain/pricing'
import { useProducts } from './productStore'

const photoSlots = ['Asosiy rasm', 'Qadoq', 'Yana rasm']

export default function ProductFormPage() {
  const { id } = useParams()
  const product = useProducts((s) => s.products.find((p) => p.id === Number(id)))
  if (id !== 'yangi' && !product) return <PageHead title="Tovar topilmadi" back />
  return <ProductForm key={id} product={product} />
}

const initial = (p?: Product) => ({
  category: (p?.category ?? 'sement') as CategoryId,
  name: p?.name ?? '',
  unit: (p?.unit ?? 'qop') as Unit,
  stock: p ? String(p.stock) : '',
  minOrder: String(p?.minOrder ?? 1),
  weight: p ? String(p.weight) : '',
  size: '',
  price: p ? String(p.price) : '',
  normType: (p?.norm?.type ?? 'kgm2') as NormType,
  normValue: p?.norm?.value ?? '',
  normNote: p?.norm?.note ?? '',
})

function ProductForm({ product }: { product?: Product }) {
  const { add, update } = useProducts()
  const base = useBase()
  const navigate = useNavigate()
  const [form, setForm] = useState(() => initial(product))
  const [photos, setPhotos] = useState<boolean[]>(() => [!!product, !!product, false])
  const [error, setError] = useState('')

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }))
  const input = (key: 'name' | 'stock' | 'minOrder' | 'weight' | 'size' | 'normValue' | 'normNote') =>
    ({ value: form[key], onChange: (e: { target: { value: string } }) => set(key, e.target.value) })
  const price = Number(form.price) || 0
  const rejected = product?.status === 'rejected'
  const state = !product ? 'Yuborilgandan keyin moderatsiya' : product.status === 'moderation' ? 'Moderatsiyada' : rejected ? 'Rad etilgan' : 'Sotuvda'

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (form.name.trim().length < 3) return setError('Tovar nomini kiriting')
    if (!price) return setError('Narxni kiriting')
    if (!/^\d+$/.test(form.stock.trim())) return setError('Qoldiqni kiriting')
    const value = form.normValue.trim()
    const fields = {
      category: form.category, name: form.name.trim(), unit: form.unit, price,
      stock: Number(form.stock), minOrder: parseInt(form.minOrder, 10) || 1, weight: parseFloat(form.weight.replace(',', '.')) || 0,
      hasNorm: value ? true : form.category === 'asbob' ? null : false,
      norm: { type: form.normType, value, note: form.normNote.trim() },
    }
    if (!product) {
      add({ ...fields, id: Date.now(), status: 'moderation', art: { kind: 'bag' } })
      toast('Moderatsiyaga yuborildi · odatda 2 soat')
    } else {
      update(product.id, rejected ? { ...fields, status: 'moderation', rejectReason: undefined } : fields)
      toast(rejected ? 'Qayta moderatsiyaga yuborildi' : 'Saqlandi')
    }
    navigate('/tovarlar')
  }

  return (
    <>
      <PageHead small={state} title={product ? 'Tovarni tahrirlash' : 'Yangi tovar'} back />
      {rejected && <Note icon="alert" tone="warn" className="mb14"><b>Moderator izohi:</b> {product.rejectReason}. Tuzatib qayta yuboring.</Note>}
      <form className="pf" onSubmit={submit} noValidate>
        <div className="fsec">
          <div className="field">
            <span>Rasm · tovar va qadoq</span>
            <div className="photos">
              {photoSlots.map((label, i) => (
                <label key={label} className={cx('photo', photos[i] && 'has')}>
                  <Icon name="photo" size={24} />{photos[i] ? 'Qo‘shildi' : label}
                  <input type="file" accept="image/*" aria-label={label} onChange={(e) => { if (e.target.files?.length) setPhotos((p) => p.map((v, j) => v || i === j)) }} />
                </label>
              ))}
            </div>
          </div>
          <label className="field"><span>Kategoriya</span>
            <select className="inp" value={form.category} onChange={(e) => set('category', e.target.value as CategoryId)}>
              {Object.entries(CATEGORIES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
            </select>
          </label>
          <label className="field"><span>Nomi</span>
            <input className="inp" placeholder="Masalan: Sement M500, 50 kg" {...input('name')} />
            <span className="hint">Turi, markasi va qadog‘i: xaridor tovarni qidiruvda shunday topadi</span>
          </label>
          <div className="field">
            <span>Sotish birligi</span>
            <div className="units">{UNITS.map((u) => <button type="button" key={u} aria-pressed={form.unit === u} onClick={() => set('unit', u)}>{u}</button>)}</div>
          </div>
          <div className="grid2">
            <label className="field"><span>Qoldiq</span><input className="inp num" inputMode="numeric" placeholder="0" {...input('stock')} /></label>
            <label className="field"><span>Minimal buyurtma</span><input className="inp num" inputMode="numeric" {...input('minOrder')} /></label>
          </div>
          <div className="grid2">
            <label className="field"><span>Birlik og‘irligi, kg</span><input className="inp num" inputMode="decimal" {...input('weight')} /></label>
            <label className="field"><span>O‘lchami, sm</span><input className="inp" placeholder="Uzunlik × eni × balandlik" {...input('size')} /></label>
          </div>
          <div className="card fsec">
            <h3 className="row"><Icon name="calc" size={20} /> Smeta uchun sarf me’yori</h3>
            <p className="small muted">Me’yor kiritilgan tovarlar xaridorlarning ta’mir smetasiga avtomatik tushadi va ko‘proq sotiladi.</p>
            <div className="grid2">
              <label className="field"><span>Sarf</span><input className="inp num" inputMode="decimal" placeholder="masalan 9" {...input('normValue')} /></label>
              <label className="field"><span>Birligi</span>
                <select className="inp" value={form.normType} onChange={(e) => set('normType', e.target.value as NormType)}>
                  {Object.entries(NORM_TYPES).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
            </div>
            <label className="field"><span>Izoh (qatlam, sharoit)</span><input className="inp" placeholder="1 sm qatlam uchun" {...input('normNote')} /></label>
          </div>
        </div>
        <aside className="stack">
          <div className="calc">
            <label htmlFor="price" className="calc-label">Sizning narxingiz, {form.unit} uchun</label>
            <input id="price" className="inp big num" inputMode="numeric" placeholder="0" value={form.price} onChange={(e) => set('price', digits(e.target.value))} />
            <div className="r"><span>Xaridor ko‘radi (ustama {Math.round(MARKUP * 100)}%)</span><b className="num">{price ? som(buyerPrice(price)) : '—'}</b></div>
            <div className="r"><span>Siz olasiz, {form.unit} uchun</span><b className="num g">{price ? som(price) : '—'}</b></div>
          </div>
          <Note icon="wh">Tovar <b>{base.short} skladi</b> orqali sotiladi. Xaridor buyurtma berganda uni shu skladga olib borasiz.</Note>
          <FormError message={error} />
          <button type="submit" className="btn pri full">{!product || rejected ? 'Moderatsiyaga yuborish' : 'Saqlash'}</button>
          {product?.status === 'sale' && (
            <button type="button" className="btn line full" onClick={() => { update(product.id, { status: 'stop' }); navigate('/tovarlar'); toast('Tovar stop-listga olindi') }}>Sotuvdan olish</button>
          )}
        </aside>
      </form>
    </>
  )
}

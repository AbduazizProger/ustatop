// profile form, addresses, cards, company
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { digits, fullPhone, initials } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Empty, Field, PageHeader } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { ACCOUNT_TYPE_LABEL, cardKind, type AccountType, type Address, type Company } from '../domain/entities'
import { useAccount } from './accountStore'
import { AddressSheet } from './AddressSheet'
import { soon } from './menu'
import { usePreferences } from './preferencesStore'

export function ProfileEditPage() {
  const catalog = useCatalog()
  const navigate = useNavigate()
  const user = useAccount((s) => s.user)!
  const update = useAccount((s) => s.updateUser)
  const { districtId, setDistrict } = usePreferences()
  const [form, setForm] = useState({ name: user.name, email: user.email, type: user.type, district: districtId })
  const [error, setError] = useState('')
  const edit = (patch: Partial<typeof form>) => { setForm((f) => ({ ...f, ...patch })); setError('') }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = form.name.trim()
    if (name.length < 2) return setError('Ism va familiyangizni kiriting')
    update({ name, email: form.email.trim(), type: form.type })
    setDistrict(form.district)
    navigate('/profil')
    toast('Profil saqlandi')
  }

  return (
    <>
      <PageHeader title="Profilni tahrirlash" />
      <form className="sm-form" style={{ maxWidth: 560 }} noValidate onSubmit={submit}>
        <div className="sm-blk">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><span className="pf-av">{initials(form.name)}</span><button type="button" className="btn sec sm" onClick={soon}><Icon name="photo" size={16} /> Rasm yuklash</button></div>
          <Field label="Ism va familiya" autoComplete="name" value={form.name} onChange={(e) => edit({ name: e.target.value })} />
          <div className="field"><span>Telefon</span><div style={{ display: 'flex', gap: 8 }}><input className="inp" value={fullPhone(user.phone)} disabled aria-label="Telefon" /><button type="button" className="btn sec" onClick={soon}>O‘zgartirish</button></div></div>
          <Field label="Email (ixtiyoriy)" type="email" placeholder="hisob-fakturalar uchun" value={form.email} onChange={(e) => edit({ email: e.target.value })} />
          <Field label="Hisob turi"><select className="inp" value={form.type} onChange={(e) => edit({ type: e.target.value as AccountType })}>{Object.entries(ACCOUNT_TYPE_LABEL).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></Field>
          <Field label="Tuman"><select className="inp" value={form.district} onChange={(e) => edit({ district: e.target.value })}>{catalog.districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
          {error && <p className="err">{error}</p>}
        </div>
        <button className="btn pri full" type="submit">Saqlash</button>
      </form>
    </>
  )
}

export function AddressesPage() {
  const catalog = useCatalog()
  const { addresses, saveAddress, removeAddress } = useAccount()
  const [editing, setEditing] = useState<Address | 'new' | null>(null)
  return (
    <>
      <PageHeader title="Manzillarim" subtitle="Yetkazish uchun saqlangan manzillar" />
      {addresses.length ? (
        <div className="bgrid">
          {addresses.map((a) => {
            const base = catalog.nearestBase(a.districtId)
            return (
              <div key={a.id} className={a.isDefault ? 'addr def' : 'addr'}>
                <div className="addr-h"><b>{a.label}</b>{a.isDefault && <span className="tg navy">Asosiy</span>}<span className="tg gray">{catalog.district(a.districtId).name} tumani</span></div>
                <div className="small">{a.text}</div>
                {a.note && <div className="small muted">{a.note}</div>}
                <div className="small muted vstat"><Icon name="wh" size={14} /> Eng yaqin baza: {base.short} · {catalog.distanceKm(a.districtId, base.id)} km</div>
                <div className="acts2">
                  {!a.isDefault && <button type="button" className="lnk" onClick={() => { saveAddress({ ...a, isDefault: true }); toast('Asosiy manzil o‘zgardi') }}>Asosiy qilish</button>}
                  <button type="button" className="lnk" onClick={() => setEditing(a)}>Tahrirlash</button>
                  <button type="button" className="lnk" style={{ color: 'var(--red)' }} onClick={() => { removeAddress(a.id); toast('Manzil o‘chirildi') }}>O‘chirish</button>
                </div>
              </div>
            )
          })}
        </div>
      ) : <Empty title="Manzil yo‘q">Obyekt yoki uy manzilini qo‘shing: yetkazish narxi shundan hisoblanadi.</Empty>}
      <button type="button" className="btn pri" style={{ marginTop: 14 }} onClick={() => setEditing('new')}><Icon name="plus" size={18} stroke={2.2} /> Yangi manzil</button>
      {editing && <AddressSheet address={editing === 'new' ? undefined : editing} onClose={() => setEditing(null)} />}
    </>
  )
}

function CardSheet({ onClose }: { onClose: () => void }) {
  const add = useAccount((s) => s.addCard)
  const [number, setNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const raw = digits(number)
    const kind = cardKind(raw)
    const [, month, year] = expiry.match(/^(\d{2})\/(\d{2})$/) ?? []
    const now = new Date()
    if (raw.length !== 16) return setError('Karta raqami 16 ta raqamdan iborat')
    if (!kind) return setError('Hozircha faqat Uzcard (8600) va Humo (9860) kartalari qabul qilinadi')
    if (Number(month) < 1 || Number(month) > 12 || !year || 2000 + Number(year) < now.getFullYear()) return setError('Muddatni OO/YY ko‘rinishida kiriting, masalan 08/28')
    add({ kind, masked: `${raw.slice(0, 4)} •••• •••• ${raw.slice(-4)}`, expires: expiry })
    onClose()
    toast(`${kind} karta qo‘shildi`)
  }

  return (
    <Sheet title="Karta qo‘shish" subtitle="Uzcard (8600) yoki Humo (9860)" onClose={onClose}>
      <form className="sm-form" noValidate onSubmit={submit}>
        <Field label="Karta raqami"><input className="inp num" inputMode="numeric" autoComplete="cc-number" placeholder="8600 0000 0000 0000" style={{ fontSize: 17, letterSpacing: '.04em' }} value={number}
          onChange={(e) => { setNumber(digits(e.target.value, 16).replace(/(\d{4})(?=\d)/g, '$1 ')); setError('') }} /></Field>
        <div className="g2">
          <Field label="Amal qilish muddati"><input className="inp num" inputMode="numeric" autoComplete="cc-exp" placeholder="OO/YY" value={expiry}
            onChange={(e) => { const d = digits(e.target.value, 4); setExpiry(d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d); setError('') }} /></Field>
          <div />
        </div>
        {error && <p className="err">{error}</p>}
        <button className="btn pri full" type="submit">Qo‘shish</button>
        <p className="small muted" style={{ margin: 0 }}>Karta egasining telefoniga tasdiqlash SMS keladi.</p>
      </form>
    </Sheet>
  )
}

export function CardsPage() {
  const { user, cards, makeDefaultCard, removeCard } = useAccount()
  const [adding, setAdding] = useState(false)
  return (
    <>
      <PageHeader title="To‘lov kartalari" subtitle="Uzcard va Humo" />
      {cards.length ? (
        <div className="cardsl">
          {cards.map((c) => (
            <div key={c.id}>
              <div className={`paycard ${c.kind === 'Humo' ? 'hu' : 'uz'}`}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}><span className="chip2" /><span className="k">{c.kind.toUpperCase()}</span></div>
                <div className="n">{c.masked}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}><small>{user?.name.toUpperCase()}</small><small>{c.expires}</small></div>
              </div>
              <div className="acts2">
                {c.isDefault ? <span className="tg navy">Asosiy karta</span> : <button type="button" className="lnk" onClick={() => makeDefaultCard(c.id)}>Asosiy qilish</button>}
                <button type="button" className="lnk" style={{ color: 'var(--red)' }} onClick={() => { removeCard(c.id); toast('Karta o‘chirildi') }}>O‘chirish</button>
              </div>
            </div>
          ))}
        </div>
      ) : <Empty title="Karta qo‘shilmagan">Saqlangan karta bilan buyurtmani bir bosishda to‘laysiz.</Empty>}
      <button type="button" className="btn pri" style={{ marginTop: 16 }} onClick={() => setAdding(true)}><Icon name="plus" size={18} stroke={2.2} /> Karta qo‘shish</button>
      <div className="note" style={{ marginTop: 14, maxWidth: 560 }}><Icon name="shield" size={18} /><span>Karta ma’lumotlari to‘lov tizimida saqlanadi. STROY to‘liq raqamni ko‘rmaydi va saqlamaydi.</span></div>
      {adding && <CardSheet onClose={() => setAdding(false)} />}
    </>
  )
}

export function CompanyPage() {
  const navigate = useNavigate()
  const user = useAccount((s) => s.user)!
  const update = useAccount((s) => s.updateUser)
  const status = user.company?.status
  const [form, setForm] = useState<Company>(() => user.company ?? { name: '', stir: '', status: 'Tekshiruvda', vat: true })
  const [error, setError] = useState('')
  const edit = (patch: Partial<Company>) => { setForm((f) => ({ ...f, ...patch })); setError('') }
  const field = (key: 'name' | 'stir' | 'director' | 'address' | 'bank' | 'mfo' | 'account', label: string, placeholder: string, length?: number) => (
    <Field label={label} placeholder={placeholder} inputMode={length ? 'numeric' : undefined} value={form[key] ?? ''}
      onChange={(e) => edit({ [key]: length ? digits(e.target.value, length) : e.target.value })} />
  )

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Kompaniya nomini kiriting')
    if (form.stir.length !== 9) return setError('STIR 9 ta raqamdan iborat bo‘lishi kerak')
    if (form.mfo && form.mfo.length !== 5) return setError('MFO 5 ta raqamdan iborat')
    if (form.account && form.account.length !== 20) return setError('Hisob raqami 20 ta raqamdan iborat')
    update({ company: form, type: 'kompaniya' })
    navigate('/profil')
    toast(status ? 'Ma’lumotlar saqlandi' : 'Tekshiruvga yuborildi')
  }

  return (
    <>
      <PageHeader title="Kompaniya ma’lumotlari" subtitle="Hisob-faktura va QQS uchun" />
      {status ? (
        <div className={status === 'Tasdiqlangan' ? 'note' : 'note warn'} style={{ marginBottom: 14, maxWidth: 640 }}><Icon name={status === 'Tasdiqlangan' ? 'shield' : 'clock'} size={18} /><span>Holati: <b>{status}</b>. Tekshiruv 1 ish kuni davom etadi.</span></div>
      ) : (
        <div className="note" style={{ marginBottom: 14, maxWidth: 640 }}><Icon name="info" size={18} /><span>Tasdiqlangandan keyin: elektron hisob-faktura, QQS bilan narxlar va ariza asosida 30 kungacha kechiktirilgan to‘lov.</span></div>
      )}
      <form className="sm-form" style={{ maxWidth: 640 }} noValidate onSubmit={submit}>
        <div className="sm-blk">
          {field('name', 'Kompaniya nomi', '«Qurilish Servis» MChJ')}
          <div className="g2">{field('stir', 'STIR', '9 ta raqam', 9)}{field('director', 'Direktor F.I.Sh.', '')}</div>
          {field('address', 'Yuridik manzil', 'Toshkent sh., ...')}
          <div className="g2">{field('bank', 'Bank', 'Masalan: Kapitalbank')}{field('mfo', 'MFO', '5 ta raqam', 5)}</div>
          {field('account', 'Hisob raqami', '20 ta raqam', 20)}
          <label className="chk"><input type="checkbox" checked={form.vat} onChange={(e) => edit({ vat: e.target.checked })} /> QQS to‘lovchisi</label>
          {error && <p className="err">{error}</p>}
        </div>
        <button className="btn pri full" type="submit">{status ? 'Saqlash' : 'Saqlash va tekshiruvga yuborish'}</button>
      </form>
    </>
  )
}

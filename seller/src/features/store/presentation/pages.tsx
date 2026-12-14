import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Note, PageHead } from '../../../shared/ui/controls'
import { toast } from '../../../shared/ui/toast'
import { OfferList } from './Offer'
import { useBase, useStore } from './storeStore'

export function StoreEditPage() {
  const { store, update } = useStore()
  const base = useBase()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: store.name, rasta: store.rasta, hours: store.hours })
  const field = (key: keyof typeof form) => ({ value: form[key], onChange: (e: { target: { value: string } }) => setForm({ ...form, [key]: e.target.value }) })

  const save = (e: FormEvent) => {
    e.preventDefault()
    update({ name: form.name.trim() || store.name, rasta: form.rasta.trim(), hours: form.hours.trim() })
    navigate('/profil')
    toast('Saqlandi')
  }

  return (
    <>
      <PageHead small="Do‘kon ma’lumotlari" title="Tahrirlash" back />
      <form className="stack narrow" onSubmit={save} noValidate>
        <label className="field"><span>Do‘kon nomi</span><input className="inp" {...field('name')} /></label>
        <div className="grid2">
          <label className="field"><span>STIR</span><input className="inp num" value={store.stir} disabled /></label>
          <label className="field"><span>Rasta raqami</span><input className="inp" {...field('rasta')} /></label>
        </div>
        <label className="field"><span>Ish vaqti</span><input className="inp" {...field('hours')} /><span className="hint">Shu vaqtda 15 daqiqalik qabul qoidasi ishlaydi</span></label>
        <label className="field"><span>Bozor</span><input className="inp" value={base.name} disabled /><span className="hint">Bozorni o‘zgartirish uchun qo‘llab-quvvatlashga yozing: tovarlar boshqa skladga ko‘chadi</span></label>
        <button type="submit" className="btn pri full">Saqlash</button>
      </form>
    </>
  )
}

export function OfferPage() {
  return (
    <>
      <PageHead small="Oferta · 1-noyabr 2026 tahriri" title="Shartnoma va komissiya" back />
      <div className="stack medium">
        <OfferList />
        <Note icon="info" tone="warn">Yakuniy shartlar yurist bilan kelishilgandan keyin yoziladi.</Note>
      </div>
    </>
  )
}

const contacts = [['Sotuvchilar liniyasi', '+998 71 200-00-01'], ['Telegram', '@stroy_seller']]

export function HelpPage() {
  const copy = (value: string) => {
    // the clipboard API is missing on insecure origins
    navigator.clipboard?.writeText(value).then(() => toast('Nusxa olindi'), () => toast('Matnni belgilab nusxa oling'))
  }
  return (
    <>
      <PageHead small="Har kuni 8:00–21:00" title="Yordam" back />
      <div className="stack narrow">
        {contacts.map(([label, value]) => (
          <div className="card row" key={value}>
            <span className="grow"><small className="muted">{label}</small><b className="contact">{value}</b></span>
            <button type="button" className="btn sec sm" onClick={() => copy(value)}>Nusxa</button>
          </div>
        ))}
      </div>
    </>
  )
}

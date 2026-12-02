import { useT } from '../i18n'
import { Box, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { categories } from '../data/categories'
import { regions } from '../data/regions'
import { ustaById } from '../data/ustalar'
import { estimate } from '../planner/estimate'
import { usePlanner, useLook } from '../planner/store'
import { ROOM_LABEL } from '../planner/types'

export default function YangiBuyurtma() {
  const t = useT()
  const [sp] = useSearchParams()
  const usta = sp.get('usta') ? ustaById(sp.get('usta')!) : undefined
  const fromDesign = sp.get('dizayn') === '1'
  const room = usePlanner((s) => s.room)
  const items = usePlanner((s) => s.items)
  const look = useLook()
  const est = estimate(room, items, look.floorType)

  const [title, setTitle] = useState(fromDesign ? `${t(ROOM_LABEL[room.type])} ${t("ta'miri")} (${(room.w * room.d).toFixed(1)} m²)` : '')
  const [category, setCategory] = useState(usta?.category ?? (fromDesign ? sp.get('kategoriya') ?? 'malyar' : ''))
  const [region, setRegion] = useState('')
  const [desc, setDesc] = useState(fromDesign ? `${t('Xona')}: ${room.w}×${room.d} m, ${t('shift')} ${room.h} m. ${t('3D dizayn tayyor')}, ${items.length} ${t('ta mebel')}. ${t('Ish: devor, pol va elektr.')}` : '')
  const [budget, setBudget] = useState(fromDesign ? String(Math.round((est.work + est.materials) / 100000) * 100000) : '')
  const [done, setDone] = useState(false)

  if (done) return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <CheckCircle2 size={56} className="mx-auto text-emerald-500" />
      <h1 className="mt-4 text-2xl font-extrabold">{t("Buyurtma qabul qilindi!")}</h1>
      <p className="mt-2 text-ink-500">Ustalardan takliflar tez orada keladi. (Demo — ma'lumot saqlanmaydi.)</p>
      <div className="mt-6 flex justify-center gap-3"><Link to="/buyurtmalar" className="btn-primary">{t("Buyurtmalar")}</Link><Link to="/" className="btn-ghost">{t("Bosh sahifa")}</Link></div>
    </div>
  )

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">{t("Yangi buyurtma")}</h1>
      <p className="mt-1 text-ink-500">{usta ? `${usta.name} ${t('ga yuboriladi')}` : t("Ishni tasvirlab bering — ustalar o'z takliflarini yuborishadi")}</p>
      {fromDesign && (
        <div className="mt-5 flex items-start gap-3 rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-200">
          <Box className="mt-0.5 shrink-0 text-brand-600" size={20} />
          <p className="text-sm text-ink-700">{t("Maydonlar 3D dizayningiz asosida to'ldirildi. Xohlasangiz o'zgartiring.")}</p>
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); setDone(true) }} className="card mt-6 space-y-5 p-6">
        <div><label className="label" htmlFor="t">{t("Sarlavha")}</label><input id="t" required className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("Masalan: Hammomga kafel yotqizish")} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label" htmlFor="c">{t("Kasb")}</label><select id="c" required className="input" value={category} onChange={(e) => setCategory(e.target.value)}><option value="">{t("Tanlang")}</option>{categories.map((c) => <option key={c.id} value={c.id}>{t(c.name)}</option>)}</select></div>
          <div><label className="label" htmlFor="r">{t("Hudud")}</label><select id="r" required className="input" value={region} onChange={(e) => setRegion(e.target.value)}><option value="">{t("Tanlang")}</option>{regions.map((r) => <option key={r} value={r}>{t(r)}</option>)}</select></div>
        </div>
        <div><label className="label" htmlFor="d">{t("Tavsif")}</label><textarea id="d" required rows={5} className="input" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={t("Ish hajmi, material, muddat…")} /></div>
        <div><label className="label" htmlFor="b">{t("Byudjet (so'm)")}</label><input id="b" inputMode="numeric" className="input" value={budget} onChange={(e) => setBudget(e.target.value.replace(/\D/g, ''))} placeholder={t("Masalan: 2000000")} /></div>
        <div><label className="label" htmlFor="p">{t("Telefon")}</label><input id="p" required className="input" placeholder="+998 90 123 45 67" /></div>
        <button className="btn-primary w-full !py-3">{t("Buyurtmani yuborish")}</button>
      </form>
    </div>
  )
}

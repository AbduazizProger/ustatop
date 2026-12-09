import { useT } from '../i18n'
import { ArrowRight, Box, CheckCircle2, Search, ShieldCheck, Sparkles, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CategoryIcon } from '../components/CategoryIcon'
import { UstaCard } from '../components/UstaCard'
import { categories } from '../data/categories'
import { regions } from '../data/regions'
import { ustalar } from '../data/ustalar'
import { som } from '../lib/format'

export default function Home() {
  const t = useT()
  const nav = useNavigate()
  const [cat, setCat] = useState('')
  const [region, setRegion] = useState('')
  const search = (e: React.FormEvent) => {
    e.preventDefault()
    const q = new URLSearchParams()
    if (cat) q.set('kategoriya', cat)
    if (region) q.set('hudud', region)
    nav(`/ustalar?${q}`)
  }
  const top = [...ustalar].sort((a, b) => b.rating * Math.log(b.reviews) - a.rating * Math.log(a.reviews)).slice(0, 4)
  return (
    <>
      <section className="relative overflow-hidden bg-ink-800 text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '44px 44px' }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"><ShieldCheck size={14} />{t("Tasdiqlangan ustalar")}</span>
            <h1 className="font-headline mt-5 text-5xl leading-[1.05] !text-white md:text-7xl">{t("Ishonchli")} <span className="text-brand-400">{t("usta")}</span> {t("topish — bir necha daqiqada")}</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-200">{t("Santexnik, elektrik, plitkachi va boshqa ustalar. Buyurtma bering, takliflarni solishtiring, o'zingizga mosini tanlang.")}</p>
            <form onSubmit={search} className="mt-8 grid gap-2 rounded-2xl bg-white p-2 text-ink-800 sm:grid-cols-[1fr_1fr_auto]">
              <select value={cat} onChange={(e) => setCat(e.target.value)} className="input !bg-ink-50 !ring-0 focus:!ring-2" aria-label={t("Kasb")}>
                <option value="">{t("Barcha kasblar")}</option>
                {categories.map((c) => <option key={c.id} value={c.id}>{t(c.name)}</option>)}
              </select>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="input !bg-ink-50 !ring-0 focus:!ring-2" aria-label={t("Hudud")}>
                <option value="">{t("Butun O'zbekiston")}</option>
                {regions.map((r) => <option key={r} value={r}>{t(r)}</option>)}
              </select>
              <button className="btn-primary"><Search size={16} />{t("Qidirish")}</button>
            </form>
            <div className="mt-8 flex flex-wrap gap-8 text-sm text-ink-200">
              {[['2 400+', 'ustalar'], ['14', 'viloyat'], ['18 000+', 'bajarilgan ish']].map(([n, l]) => <div key={l}><p className="tabular text-2xl font-bold text-white">{n}</p>{t(l)}</div>)}
            </div>
          </div>
          <Link to="/dizayn" className="group relative block overflow-hidden rounded-2xl bg-white p-6 text-ink-800 transition hover:shadow-card-hover">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-400 px-3 py-1 text-xs font-bold text-ink-800"><Sparkles size={13} />{t("Yangi")}</span>
            <h2 className="mt-4 text-2xl font-bold">{t("3D interyer dizayn")}</h2>
            <p className="mt-2 max-w-xs text-sm text-ink-500">{t("Xonangiz o'lchamini yozing — mebel joylashtirilgan 3D loyiha va ta'mirlash smetasi tayyor.")}</p>
            <div className="mt-6 grid place-items-center">
              <IsoPreview />
            </div>
            <span className="mt-4 inline-flex min-h-tap items-center gap-2 font-bold underline-offset-4 group-hover:underline">{t("Sinab ko'rish")} <ArrowRight size={18} className="transition group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-8 flex items-end justify-between">
          <div><h2 className="text-2xl font-bold md:text-3xl">{t("Kasblar bo'yicha qidiring")}</h2><p className="mt-1 text-ink-500">{t("Har bir yo'nalishda tekshirilgan mutaxassislar")}</p></div>
          <Link to="/ustalar" className="hidden inline-flex min-h-tap items-center text-sm font-semibold text-ink-800 underline-offset-4 hover:underline sm:flex">{t("Barchasi →")}</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          {categories.map((c) => (
            <Link key={c.id} to={`/ustalar?kategoriya=${c.id}`} className="card group flex flex-col gap-3 p-4 transition hover:shadow-card-hover hover:ring-ink-200">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink-50 text-ink-800 transition group-hover:bg-ink-100"><CategoryIcon name={c.icon} size={22} /></span>
              <div><p className="text-sm font-bold leading-tight">{t(c.name)}</p><p className="tabular mt-1 text-xs text-ink-500">{som(c.from)} / {t(c.unit)}</p></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <h2 className="mb-8 text-2xl font-bold md:text-3xl">{t("Qanday ishlaydi?")}</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { i: Box, h: 'Loyihani tuzing', d: "Xona o'lchamini yozing — 3D dizayn va material smetasi tayyor." },
            { i: CheckCircle2, h: 'Taklif oling', d: "Buyurtma joylang, ustalar o'z narxi va muddatini yuborishadi." },
            { i: Wallet, h: 'Eng yaxshisini tanlang', d: "Reyting, sharh va narxni solishtirib, ustani tanlang." },
          ].map(({ i: I, h, d }, n) => (
            <div key={h} className="card relative p-6">
              <span className="font-headline absolute right-5 top-4 text-6xl text-ink-100">{n + 1}</span>
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-ink-800 text-white"><I size={22} /></span>
              <h3 className="mt-4 text-lg font-bold">{t(h)}</h3>
              <p className="mt-1 text-sm text-ink-500">{t(d)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pt-16">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-2xl font-bold md:text-3xl">{t("Eng yaxshi ustalar")}</h2>
          <Link to="/ustalar" className="inline-flex min-h-tap items-center text-sm font-semibold text-ink-800 underline-offset-4 hover:underline">{t("Hammasi →")}</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{top.map((u) => <UstaCard key={u.id} u={u} />)}</div>
      </section>

      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-ink-800 p-8 text-white md:flex-row md:items-center md:p-12">
          <div><h2 className="text-2xl font-bold !text-white md:text-3xl">{t("Siz ustamisiz?")}</h2><p className="mt-2 max-w-lg text-ink-200">{t("Profil yarating, ishlaringizni ko'rsating va har kuni yangi buyurtmalar oling.")}</p></div>
          <Link to="/buyurtmalar" className="btn-invert !px-6">{t("Buyurtmalarni ko'rish")} <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}

function IsoPreview() {
  return (
    <svg viewBox="0 0 220 150" className="w-full max-w-[260px] drop-shadow-xl" aria-hidden>
      <polygon points="110,18 200,62 110,106 20,62" fill="#13233F" />
      <polygon points="110,24 190,63 110,102 30,63" fill="#E3E7EE" />
      <polygon points="30,63 30,28 110,-10 110,24" fill="#F2F4F8" transform="translate(0,6)" />
      <polygon points="110,24 110,-10 190,28 190,63" fill="#E3E7EE" transform="translate(0,6)" />
      <polygon points="80,60 110,45 140,60 110,75" fill="#4E5A72" />
      <polygon points="62,66 80,57 95,64 77,73" fill="#fff" />
      <polygon points="125,80 150,68 165,76 140,88" fill="#8790A3" />
    </svg>
  )
}

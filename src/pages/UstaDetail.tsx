import { useT } from '../i18n'
import { ArrowLeft, BadgeCheck, Briefcase, Calendar, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Avatar } from '../components/Avatar'
import { Rating } from '../components/Rating'
import { categoryById } from '../data/categories'
import { sampleReviews, ustaById, ustalar } from '../data/ustalar'
import { UstaCard } from '../components/UstaCard'
import { som } from '../lib/format'

export default function UstaDetail() {
  const t = useT()
  const { id } = useParams()
  const u = id ? ustaById(id) : undefined
  const [showPhone, setShowPhone] = useState(false)
  if (!u) return <div className="mx-auto max-w-3xl px-4 py-24 text-center"><p className="text-xl font-bold">{t("Usta topilmadi")}</p><Link to="/ustalar" className="btn-primary mt-6">{t("Ustalarga qaytish")}</Link></div>
  const cat = categoryById(u.category)
  const similar = ustalar.filter((x) => x.category === u.category && x.id !== u.id).slice(0, 3)
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Link to="/ustalar" className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink-900"><ArrowLeft size={16} />{t("Ustalar")}</Link>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-6">
            <div className="flex flex-col gap-5 sm:flex-row">
              <Avatar name={u.name} hue={u.hue} size={96} />
              <div className="flex-1">
                <div className="flex items-center gap-2"><h1 className="text-2xl font-extrabold">{u.name}</h1>{u.verified && <BadgeCheck className="text-sky-500" />}</div>
                <p className="text-ink-500">{cat && t(cat.name)}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-500">
                  <Rating value={u.rating} reviews={u.reviews} size={16} />
                  <span className="inline-flex items-center gap-1"><MapPin size={14} />{t(u.region)}, {t(u.district)}</span>
                  <span className="inline-flex items-center gap-1"><Calendar size={14} />{u.experience} {t("yil tajriba")}</span>
                  <span className="inline-flex items-center gap-1"><Briefcase size={14} />{u.jobsDone} {t("ta ish")}</span>
                </div>
              </div>
            </div>
            <h2 className="mt-6 font-bold">{t("Usta haqida")}</h2>
            <p className="mt-1 leading-relaxed text-ink-600">{t(u.about)}</p>
            <div className="mt-4 flex flex-wrap gap-2">{u.skills.map((s) => <span key={s} className="chip">{t(s)}</span>)}</div>
          </section>

          <section className="card p-6">
            <h2 className="mb-4 font-bold">{t("Bajarilgan ishlar")}</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="aspect-[4/3] rounded-xl" style={{ background: `linear-gradient(${135 + i * 25}deg, hsl(${(u.hue + i * 28) % 360} 45% ${78 - i * 3}%), hsl(${(u.hue + i * 28 + 40) % 360} 40% ${58 - i * 2}%))` }} />
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-400">{t("Namuna rasmlar")}</p>
          </section>

          <section className="card p-6">
            <h2 className="mb-4 font-bold">{t('Sharhlar')} ({u.reviews})</h2>
            <div className="divide-y divide-ink-100">
              {sampleReviews.map((r) => (
                <div key={r.author} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between"><span className="font-semibold">{r.author}</span><span className="text-xs text-ink-400">{t(r.date)}</span></div>
                  <Rating value={r.rating} size={13} />
                  <p className="mt-1 text-sm text-ink-600">{t(r.text)}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card space-y-4 p-6">
            <div><p className="text-xs text-ink-400">{t("Narx")}</p><p className="text-2xl font-extrabold">{som(u.price)}<span className="text-sm font-normal text-ink-400"> / {t(u.unit)}</span></p></div>
            <p className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${u.available ? 'bg-emerald-50 text-emerald-700' : 'bg-ink-100 text-ink-500'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${u.available ? 'bg-emerald-500' : 'bg-ink-300'}`} />{u.available ? t("Hozir bo'sh") : t('Band')}
            </p>
            <button className="btn-primary w-full" onClick={() => setShowPhone(true)}><Phone size={16} />{showPhone ? '+998 90 ••• •• ••' : t("Telefonni ko'rsatish")}</button>
            <button className="btn-ghost w-full"><MessageCircle size={16} />{t("Xabar yozish")}</button>
            <Link to={`/buyurtma/yangi?usta=${u.id}`} className="btn-dark w-full">{t("Shu ustaga buyurtma")}</Link>
          </div>
        </aside>
      </div>
      {similar.length > 0 && (
        <section className="mt-12"><h2 className="mb-4 text-xl font-extrabold">{t("Shunga o'xshash ustalar")}</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{similar.map((s) => <UstaCard key={s.id} u={s} />)}</div></section>
      )}
    </div>
  )
}

import { useT } from '../i18n'
import { SearchX, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CategoryIcon } from '../components/CategoryIcon'
import { UstaCard } from '../components/UstaCard'
import { categories } from '../data/categories'
import { regions } from '../data/regions'
import { ustalar } from '../data/ustalar'

type Sort = 'rating' | 'price' | 'exp'

export default function Ustalar() {
  const t = useT()
  const [sp, setSp] = useSearchParams()
  const cat = sp.get('kategoriya') ?? ''
  const region = sp.get('hudud') ?? ''
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<Sort>('rating')
  const [onlyVerified, setOnlyVerified] = useState(false)
  const [onlyFree, setOnlyFree] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const set = (k: string, v: string) => { const n = new URLSearchParams(sp); if (v) n.set(k, v); else n.delete(k); setSp(n, { replace: true }) }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return ustalar
      .filter((u) => (!cat || u.category === cat) && (!region || u.region === region) && (!onlyVerified || u.verified) && (!onlyFree || u.available) &&
        (!needle || u.name.toLowerCase().includes(needle) || u.skills.some((s) => s.toLowerCase().includes(needle))))
      .sort((a, b) => (sort === 'rating' ? b.rating - a.rating : sort === 'price' ? a.price - b.price : b.experience - a.experience))
  }, [cat, region, q, sort, onlyVerified, onlyFree])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="font-headline text-4xl">{t("Ustalar")}</h1>
      <p className="mt-1 text-ink-500">{list.length} {t("ta usta topildi")}</p>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1">
        <button onClick={() => set('kategoriya', '')} className={`shrink-0 min-h-tap rounded-full px-4 text-sm font-semibold ring-1 ${!cat ? 'bg-brand-400 text-ink-800 ring-brand-400' : 'bg-white text-ink-600 ring-ink-200 hover:bg-ink-50'}`}>{t("Hammasi")}</button>
        {categories.map((c) => (
          <button key={c.id} onClick={() => set('kategoriya', c.id)} className={`inline-flex min-h-tap shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold ring-1 ${cat === c.id ? 'bg-brand-400 text-ink-800 ring-brand-400' : 'bg-white text-ink-600 ring-ink-200 hover:bg-ink-50'}`}>
            <CategoryIcon name={c.icon} size={14} />{t(c.name)}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <button className="btn-ghost w-full lg:hidden" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} />{t("Filtrlar")}</button>
          <div className={`card mt-3 space-y-4 p-4 lg:mt-0 ${filtersOpen ? '' : 'hidden lg:block'}`}>
            <div><label className="label" htmlFor="q">{t("Qidiruv")}</label><input id="q" className="input" placeholder={t("Ism yoki ko'nikma")} value={q} onChange={(e) => setQ(e.target.value)} /></div>
            <div><label className="label" htmlFor="r">{t("Hudud")}</label>
              <select id="r" className="input" value={region} onChange={(e) => set('hudud', e.target.value)}><option value="">{t("Barchasi")}</option>{regions.map((r) => <option key={r} value={r}>{t(r)}</option>)}</select></div>
            <div><label className="label" htmlFor="s">{t("Saralash")}</label>
              <select id="s" className="input" value={sort} onChange={(e) => setSort(e.target.value as Sort)}><option value="rating">{t("Reyting bo'yicha")}</option><option value="price">{t("Arzonroq")}</option><option value="exp">{t("Tajriba bo'yicha")}</option></select></div>
            <label className="flex min-h-tap items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5 accent-ink-800" checked={onlyVerified} onChange={(e) => setOnlyVerified(e.target.checked)} />{t("Faqat tasdiqlanganlar")}</label>
            <label className="flex min-h-tap items-center gap-3 text-sm"><input type="checkbox" className="h-5 w-5 accent-ink-800" checked={onlyFree} onChange={(e) => setOnlyFree(e.target.checked)} />{t("Hozir bo'sh")}</label>
          </div>
        </aside>
        <div>
          {list.length ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{list.map((u) => <UstaCard key={u.id} u={u} />)}</div>
          ) : (
            <div className="card grid place-items-center gap-2 p-16 text-center"><SearchX size={36} className="text-ink-300" /><p className="font-bold">{t("Hech narsa topilmadi")}</p><p className="text-sm text-ink-500">{t("Filtrlarni o'zgartirib ko'ring.")}</p></div>
          )}
        </div>
      </div>
    </div>
  )
}

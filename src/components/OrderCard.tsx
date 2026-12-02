import { useT } from '../i18n'
import { Clock, MapPin, MessageSquareText, Zap } from 'lucide-react'
import { categoryById } from '../data/categories'
import type { Order } from '../data/orders'
import { som } from '../lib/format'
import { CategoryIcon } from './CategoryIcon'

export function OrderCard({ o }: { o: Order }) {
  const t = useT()
  const cat = categoryById(o.category)
  return (
    <article className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-start">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-brand-700">
        <CategoryIcon name={cat?.icon ?? 'Hammer'} size={22} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-bold text-ink-900">{t(o.title)}</h3>
          {o.urgent && <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600"><Zap size={11} />{t("Shoshilinch")}</span>}
        </div>
        <p className="mt-1 text-sm text-ink-500">{t(o.description)}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-400">
          <span className="chip">{cat && t(cat.name)}</span>
          <span className="inline-flex items-center gap-1"><MapPin size={12} />{t(o.region)}, {t(o.district)}</span>
          <span className="inline-flex items-center gap-1"><Clock size={12} />{t(o.posted)}</span>
          {o.area && <span>{o.area} {t("m²")}</span>}
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end">
        <div className="sm:text-right">
          <p className="font-bold text-ink-900">{som(o.budgetMin)} – {som(o.budgetMax).replace(/ (so'm|сум)$/, '')}</p>
          <p className="inline-flex items-center gap-1 text-xs text-ink-400"><MessageSquareText size={12} />{o.offers} {t("ta taklif")}</p>
        </div>
        <button className="btn-dark !py-2">{t("Taklif berish")}</button>
      </div>
    </article>
  )
}

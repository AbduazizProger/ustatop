import { useT } from '../i18n'
import { BadgeCheck, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categoryById } from '../data/categories'
import type { Usta } from '../data/ustalar'
import { som } from '../lib/format'
import { Avatar } from './Avatar'
import { Rating } from './Rating'

export function UstaCard({ u }: { u: Usta }) {
  const t = useT()
  const cat = categoryById(u.category)
  return (
    <Link to={`/ustalar/${u.id}`} className="card group flex flex-col p-4 transition hover:shadow-card-hover hover:ring-ink-200">
      <div className="flex items-start gap-3">
        <Avatar name={u.name} hue={u.hue} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="truncate font-bold text-ink-900 group-hover:underline">{u.name}</h3>
            {u.verified && <BadgeCheck size={16} className="shrink-0 text-info" aria-label={t("Tasdiqlangan")} />}
          </div>
          <p className="text-sm text-ink-500">{cat && t(cat.name)}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-ink-500"><MapPin size={12} />{t(u.region)}, {t(u.district)}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {u.skills.map((s) => <span key={s} className="chip">{t(s)}</span>)}
      </div>
      <div className="mt-4 flex items-end justify-between border-t border-ink-100 pt-3">
        <div>
          <Rating value={u.rating} reviews={u.reviews} />
          <p className="text-xs text-ink-400">{u.experience} {t("yil tajriba")}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-ink-400">{t("dan")}</p>
          <p className="tabular font-bold text-ink-800">{som(u.price)}<span className="text-xs font-normal text-ink-400"> / {t(u.unit)}</span></p>
        </div>
      </div>
      <span className={`mt-3 w-fit ${u.available ? 'badge-ok' : 'badge-mute'}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${u.available ? 'bg-ok' : 'bg-ink-300'}`} />
        {u.available ? t('Hozir band emas') : t('Band')}
      </span>
    </Link>
  )
}

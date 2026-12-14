import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { decimal } from '../../../shared/lib/format'
import { PageHead, Toggle } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import type { IconName } from '../../../shared/ui/icons'
import { Sheet } from '../../../shared/ui/Sheet'
import { useAds } from '../../ads/presentation/adStore'
import { useAuth } from '../../auth/presentation/authStore'
import { MARKUP } from '../../products/domain/pricing'
import { useReviews } from '../../reviews/presentation/reviewStore'
import { useStaff } from '../../staff/presentation/staffStore'
import type { SettingKey } from '../domain/entities'
import { useBase, useStore } from './storeStore'

const alerts: [SettingKey, string, string][] = [
  ['sound', 'Ovozli signal', 'Ilova ochiq bo‘lsa'],
  ['sms', 'SMS', 'Ilova yopiq bo‘lsa ham'],
  ['call', 'Avtoqo‘ng‘iroq', '10 daqiqa javob bo‘lmasa'],
  ['report', 'Kunlik hisobot', 'Har kuni 20:00 da Telegram’ga'],
]

function Row({ to, icon, title, text }: { to: string; icon: IconName; title: string; text: ReactNode }) {
  return (
    <Link className="mr" to={to}>
      <i><Icon name={icon} size={20} /></i>
      <span><b>{title}</b><small>{text}</small></span>
      <Icon name="right" size={18} />
    </Link>
  )
}

export default function ProfilePage() {
  const { store, settings, setSetting } = useStore()
  const base = useBase()
  const staff = useStaff((s) => s.staff.length)
  const unanswered = useReviews((s) => s.reviews.filter((r) => !r.reply).length)
  const campaigns = useAds((s) => s.campaigns.filter((c) => c.status === 'on').length)
  const logout = useAuth((s) => s.logout)
  const [leaving, setLeaving] = useState(false)

  return (
    <>
      <PageHead title="Profil" />
      <div className="two">
        <div className="stack">
          <div className="card store-card">
            <span className="av">{store.name[0]}</span>
            <div>
              <b>{store.name}</b>
              <span className="tg ok mt6"><Icon name="shield" size={13} stroke={2.2} /> Tekshirilgan sotuvchi</span>
              <p className="muted small mt6">Reyting {decimal(store.rating)} · {store.reviewCount} sharh</p>
            </div>
          </div>
          <div className="menu">
            <h3>Do‘kon</h3>
            <Row to="/dokon" icon="store" title="Do‘kon ma’lumotlari" text={`STIR ${store.stir} · ${store.hours}`} />
            <div className="mr">
              <i><Icon name="wh" size={20} /></i>
              <span><b>Bozor va sklad</b><small>{base.name} · rasta {store.rasta}</small><small>Topshirish: {base.dock}</small></span>
            </div>
            <Row to="/xodimlar" icon="users" title="Xodimlar" text={`${staff} kishi`} />
            <Row to="/sharhlar" icon="star" title="Sharhlar" text={`${unanswered} ta javobsiz`} />
            <Row to="/reklama" icon="mega" title="Reklama" text={`${campaigns} ta faol kampaniya`} />
          </div>
        </div>
        <div className="stack">
          <div className="menu">
            <h3>Yangi buyurtma kelganda</h3>
            {alerts.map(([key, title, text]) => (
              <label className="mr" key={key}>
                <span><b>{title}</b><small>{text}</small></span>
                <Toggle checked={settings[key]} onChange={(v) => setSetting(key, v)} label={title} />
              </label>
            ))}
          </div>
          <div className="menu">
            <h3>Hujjatlar</h3>
            <Row to="/shartnoma" icon="doc" title="Shartnoma va komissiya" text={`Oferta · ustama ${Math.round(MARKUP * 100)}% xaridor narxida`} />
            <div className="mr">
              <i><Icon name="shield" size={20} /></i>
              <span><b>Guvohnoma va pasport</b><small>Tasdiqlangan · 12-oktyabr</small></span>
              <span className="tg ok">OK</span>
            </div>
            <Row to="/moliya" icon="bank" title="Bank rekvizitlari" text={`${store.bank} · ${store.account.slice(-4)}`} />
          </div>
          <div className="menu">
            <Row to="/yordam" icon="help" title="Yordam" text="Sotuvchilar uchun qo‘llab-quvvatlash" />
            <button type="button" className="mr danger" onClick={() => setLeaving(true)}>
              <i><Icon name="logout" size={20} /></i><span><b>Chiqish</b></span>
            </button>
          </div>
        </div>
      </div>
      {leaving && (
        <Sheet title="Chiqasizmi?" subtitle="Yangi buyurtma xabarlari bu qurilmaga kelmaydi" onClose={() => setLeaving(false)}>
          <div className="grid2">
            <button type="button" className="btn sec" onClick={() => setLeaving(false)}>Bekor qilish</button>
            <button type="button" className="btn red" onClick={logout}>Chiqish</button>
          </div>
        </Sheet>
      )}
    </>
  )
}

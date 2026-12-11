// notifications, settings, help
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { Icon } from '../../../shared/ui/Icon'
import { Empty, Field, PageHeader, Segmented } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useOrders } from '../../orders/presentation/orderStore'
import { useAccount } from './accountStore'
import { signOut } from './auth'
import { MenuButton, MenuLink, soon } from './menu'
import { usePreferences, type NotificationChannel } from './preferencesStore'

export function NotificationsPage() {
  const navigate = useNavigate()
  const { notifications, readNotification } = useAccount()
  const unread = notifications.filter((n) => !n.read).length
  return (
    <>
      <PageHeader title="Bildirishnomalar" subtitle={unread ? `${unread} ta o‘qilmagan` : 'Hammasi o‘qilgan'} />
      {unread > 0 && <button type="button" className="lnk" style={{ marginBottom: 12 }} onClick={() => readNotification()}>Hammasini o‘qilgan deb belgilash</button>}
      {notifications.length ? (
        <div className="ntl">
          {notifications.map((n) => (
            <button type="button" key={n.id} className={n.read ? 'ntf' : 'ntf unread'} onClick={() => { readNotification(n.id); navigate(n.to) }}>
              <i><Icon name={n.icon} size={19} /></i><span><b>{n.title}</b><small>{n.text}</small></span><em>{n.time}</em>
            </button>
          ))}
        </div>
      ) : <Empty title="Bildirishnoma yo‘q" />}
    </>
  )
}

const CHANNELS: [NotificationChannel, string, string][] = [
  ['push', 'Buyurtma holati', 'Ilovada push-xabarnoma'],
  ['sms', 'SMS xabarlar', 'Kod va muhim o‘zgarishlar'],
  ['promo', 'Aksiya va chegirmalar', 'Haftasiga 1–2 marta'],
  ['email', 'Hisob-faktura emailga', 'Kompaniyalar uchun'],
]

function DeleteAccount() {
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  return (
    <div className="danger-box" style={{ marginTop: 14, maxWidth: 560 }}>
      {confirming ? (
        <>
          <b>Hisobni o‘chirishni tasdiqlaysizmi?</b>
          <span className="small muted">Buyurtmalar tarixi, smetalar, manzillar va kartalar o‘chadi. Bu amalni qaytarib bo‘lmaydi.</span>
          <div className="g2">
            <button type="button" className="btn sec" onClick={() => setConfirming(false)}>Bekor qilish</button>
            <button type="button" className="btn red" onClick={() => { signOut(); navigate('/'); toast('Hisob o‘chirildi') }}>Ha, o‘chirish</button>
          </div>
        </>
      ) : (
        <>
          <b>Hisobni o‘chirish</b>
          <span className="small muted">Faol buyurtmalar yakunlangach, ma’lumotlaringiz 30 kun ichida o‘chiriladi.</span>
          <button type="button" className="btn line sm" style={{ alignSelf: 'flex-start', color: 'var(--red)' }} onClick={() => setConfirming(true)}>Hisobni o‘chirish</button>
        </>
      )}
    </div>
  )
}

export function SettingsPage() {
  const signedIn = useAccount((s) => s.user !== null)
  const { language, setLanguage, channels, setChannel } = usePreferences()
  return (
    <>
      <PageHeader title="Sozlamalar" />
      <div className="pf-groups" style={{ marginTop: 0 }}>
        <div className="menu"><h3>Til</h3>
          <div style={{ padding: '4px 14px 14px' }}>
            <Segmented options={[['uz', 'O‘zbekcha'], ['kr', 'Ўзбекча'], ['ru', 'Русский']]} value={language} onChange={(l) => { setLanguage(l); if (l !== 'uz') toast('Tarjima tez orada qo‘shiladi') }} />
          </div>
        </div>
        <div className="menu"><h3>Xabarnomalar</h3>
          {CHANNELS.map(([id, title, hint]) => (
            <label key={id} className="mr" style={{ cursor: 'pointer' }}>
              <span><b>{title}</b><small>{hint}</small></span>
              <span className="tgl"><input type="checkbox" checked={channels[id]} aria-label={title} onChange={(e) => { setChannel(id, e.target.checked); toast(e.target.checked ? 'Yoqildi' : 'O‘chirildi') }} /><span /></span>
            </label>
          ))}
        </div>
        <div className="menu"><h3>Ilova</h3>
          <MenuLink to="/yordam" icon="help" title="Yordam" />
          <MenuButton onClick={soon} icon="doc" title="Foydalanish shartlari" />
          <MenuButton onClick={soon} icon="shield" title="Maxfiylik siyosati" />
          <div className="mr"><i><Icon name="info" size={19} /></i><span><b>Versiya</b><small>1.0.0</small></span></div>
        </div>
      </div>
      {signedIn && <DeleteAccount />}
    </>
  )
}

const CONTACTS = [['phone', '+998 71 200-00-00', 'Qo‘ng‘iroq markazi'], ['send', '@stroy_yordam', 'Telegram · odatda 5 daqiqada javob']] as const
const TOPICS = ['Buyurtma bo‘yicha', 'To‘lov va qaytarish', 'Smeta kalkulyatori', 'Ustalar', 'Boshqa']

const copy = (value: string) => navigator.clipboard.writeText(value)
  .then(() => toast('Nusxa olindi'))
  .catch(() => toast('Nusxa olib bo‘lmadi, matnni belgilab oling'))

export function HelpPage() {
  const { content } = useServices()
  const orders = useOrders((s) => s.orders)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  return (
    <>
      <PageHeader title="Yordam" subtitle="Har kuni 8:00 dan 21:00 gacha" />
      <div className="bgrid">
        {CONTACTS.map(([icon, value, hint]) => (
          <div key={value} className="contact">
            <i><Icon name={icon} size={20} /></i><span><b>{value}</b><small>{hint}</small></span>
            <button type="button" className="btn sec sm" onClick={() => copy(value)}><Icon name="copy" size={16} /> Nusxa</button>
          </div>
        ))}
      </div>
      <section className="sec">
        <div className="sec-h"><h2>Ko‘p so‘raladigan savollar</h2></div>
        <div className="faq">{content.faq.map((f) => <details key={f.question}><summary>{f.question}</summary><p>{f.answer}</p></details>)}</div>
      </section>
      <section className="sec">
        <div className="sec-h"><h2>Murojaat yuborish</h2></div>
        <form className="sm-form" style={{ maxWidth: 640 }} noValidate onSubmit={(e) => { e.preventDefault(); if (message.trim().length < 5) setError('Xabarni yozing'); else toast('Murojaat yuborish tez orada ishga tushadi') }}>
          <div className="sm-blk">
            <div className="g2">
              <Field label="Mavzu"><select className="inp">{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="Buyurtma"><select className="inp"><option>Tanlanmagan</option>{orders.map((o) => <option key={o.no}>№{o.no}</option>)}</select></Field>
            </div>
            <Field label="Xabar"><textarea className="inp" placeholder="Muammoni qisqacha yozing" value={message} onChange={(e) => { setMessage(e.target.value); setError('') }} /></Field>
            {error && <p className="err">{error}</p>}
            <button className="btn navy" type="submit" style={{ alignSelf: 'flex-start' }}>Yuborish</button>
          </div>
        </form>
      </section>
    </>
  )
}

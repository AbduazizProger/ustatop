import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { cx } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Chip } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import type { Promotion } from '../domain/content'

const TABS = [['chegirma', 'Chegirmalar'], ['aksiya', 'Aksiyalar'], ['yangi', 'Yangi mahsulotlar'], ['mavsum', 'Mavsumiy']] as const

export function PromoCard({ promotion: o, action, style }: { promotion: Promotion; action?: boolean; style?: React.CSSProperties }) {
  return (
    <Link className={cx('ofc', o.tone)} to={o.to} style={style}>
      <div>
        <span className="adlab" style={{ opacity: 0.65 }}>{o.label}</span><h3>{o.title}</h3><p>{o.text}</p>
        {action && <span className="btn">Ko‘rish <Icon name="arrow" size={14} stroke={2.2} /></span>}
      </div>
      <div className="art"><Illustration art={o.art} /></div>
    </Link>
  )
}

/** special offers, shown on the catalog screen */
export function OffersSection() {
  const { content } = useServices()
  const [tab, setTab] = useState<string>('chegirma')
  return (
    <section style={{ marginBottom: 22 }}>
      <div className="sec-h"><div><h2>Maxsus takliflar</h2><p>Do‘konlar va ishlab chiqaruvchilardan</p></div></div>
      <div className="chips" style={{ marginBottom: 14 }}>{TABS.map(([id, name]) => <Chip key={id} on={tab === id} onClick={() => setTab(id)}>{name}</Chip>)}</div>
      <div className="oflist">{content.promotions.filter((o) => o.kind === tab).map((o) => <PromoCard key={o.title} promotion={o} action />)}</div>
    </section>
  )
}

export function AdSell() {
  return (
    <section className="sec adsell">
      <b>Do‘kon yoki ishlab chiqaruvchimisiz?</b>
      <span className="small muted">Mahsulotingizni pullik reklama joylarida ko‘rsating. Reklama har doim «Reklama» belgisi bilan chiqadi.</span>
      <div className="slots"><div><b>Bosh banner</b>karusel, 1-o‘rin</div><div><b>Katalog</b>bo‘lim boshida</div><div><b>Tovarlar</b>lentada kartochka</div></div>
      <button type="button" className="btn navy sm" style={{ alignSelf: 'flex-start', marginTop: 6 }} onClick={() => toast('Sotuvchi kabineti tez orada ishga tushadi')}>Sotuvchi kabinetida sozlash</button>
    </section>
  )
}

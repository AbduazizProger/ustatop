// smaller catalog screens: store, top list, bases, favourites
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { cx, initials, money, rating } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Chip, Empty, PageHeader } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { usePreferences } from '../../account/presentation/preferencesStore'
import { LocationSheet } from '../../account/presentation/LocationSheet'
import { ProductCard } from './components'
import { useCatalogFilter } from './catalogStore'

export function StorePage() {
  const { catalog } = useServices()
  const id = Number(useParams().id)
  const followed = usePreferences((s) => s.followedStores.includes(id))
  const toggle = usePreferences((s) => s.toggleStore)
  const store = catalog.stores.find((s) => s.id === id)
  if (!store) return <Navigate to="/katalog" replace />
  const base = catalog.base(store.baseId)
  const products = catalog.products.filter((p) => catalog.offers(p.id).some((o) => o.storeId === id))
  const prep = Math.round(products.reduce((a, p) => a + (catalog.offers(p.id).find((o) => o.storeId === id)?.prepHours ?? 0), 0) / Math.max(1, products.length))
  const stats = [[rating(store.rating), 'Reyting'], [money(store.reviewCount), 'Sharh'], [String(products.length), 'Mahsulot'], [`~${prep} soat`, 'Skladga']]
  return (
    <>
      <PageHeader title="Do‘kon" />
      <div className="pf-head" style={{ flexWrap: 'wrap' }}>
        <span className="pf-av">{initials(store.name)}</span>
        <div style={{ minWidth: 0, flex: 1 }}><h1>{store.name}</h1><small>{base.name} · {store.since}-yildan <span className="tg ok"><Icon name="shield" size={12} stroke={2.2} /> Tekshirilgan</span></small></div>
        <button type="button" className={cx('btn sm', followed ? 'sec' : 'pri')} onClick={() => toast(toggle(id) ? 'Do‘konga obuna bo‘ldingiz: yangi aksiyalar haqida xabar keladi' : 'Obuna bekor qilindi')}>
          <Icon name={followed ? 'check' : 'plus'} size={16} stroke={2.4} /> {followed ? 'Obuna bo‘lingan' : 'Obuna bo‘lish'}
        </button>
      </div>
      <div className="pf-stats">{stats.map(([value, label]) => <a key={label}><b className="num">{value}</b><span>{label}</span></a>)}</div>
      <div className="note" style={{ marginTop: 12 }}><Icon name="wh" size={18} /><span>Bu do‘kon tovarlarini <b>{base.short} skladi</b>ga olib keladi: {base.address}. {base.hours}.</span></div>
      <section className="sec">
        <div className="sec-h"><h2>Mahsulotlar</h2><span className="small muted">{products.length} ta</span></div>
        <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  )
}

const TOP_TABS = [['sold', 'Eng ko‘p sotilgan'], ['pop', 'Ommabop'], ['choice', 'Xaridorlar tanlovi']] as const

export function TopPage() {
  const { catalog } = useServices()
  const [tab, setTab] = useState<(typeof TOP_TABS)[number][0]>('sold')
  const score = { sold: (p: { weeklyOrders: number }) => p.weeklyOrders, pop: (p: { reviewCount: number }) => p.reviewCount, choice: (p: { rating: number; reviewCount: number }) => p.rating * Math.log(p.reviewCount) }[tab]
  const products = [...catalog.products].sort((a, b) => score(b) - score(a)).slice(0, 15)
  return (
    <>
      <PageHeader title="TOP mahsulotlar" subtitle="Toshkent bo‘yicha, oxirgi 7 kun" />
      <div className="chips" style={{ marginBottom: 10 }}>{TOP_TABS.map(([id, name]) => <Chip key={id} on={tab === id} onClick={() => setTab(id)}>{name}</Chip>)}</div>
      <div>
        {products.map((p, i) => (
          <Link key={p.id} className="tr" to={`/mahsulot/${p.id}`}>
            <span className="no">{i + 1}</span>
            <span className="im"><Illustration art={p.art} /></span>
            <span>
              <b>{p.name}</b>
              <small>
                {tab === 'sold' ? <span className="fire"><Icon name="fire" size={12} /> {money(p.weeklyOrders)} buyurtma</span> : <><Star size={11} /> {rating(p.rating)} · {p.reviewCount} sharh</>}
                {' '}· {catalog.offers(p.id).length} bazada
              </small>
            </span>
            <span className="p num">{money(catalog.minOffer(p.id).price)}<br /><small style={{ fontWeight: 500 }}>so‘m/{p.unit}</small></span>
          </Link>
        ))}
      </div>
    </>
  )
}

const HOW_IT_WORKS = [
  ['Mahsulot va bazani tanlaysiz', 'Har bir bozorda o‘z narxi va tayyor bo‘lish vaqti'],
  ['Do‘kon tasdiqlaydi', '15 daqiqa ichida, so‘ng tovarni bozordagi skladga olib keladi'],
  ['Skladda tekshiriladi', 'Miqdor va sifat qabulda sanaladi'],
  ['Olib ketasiz yoki yetkazamiz', 'Kod bilan skladdan yoki obyektgacha'],
]

export function BasesPage() {
  const { catalog } = useServices()
  const navigate = useNavigate()
  const patch = useCatalogFilter((s) => s.patch)
  const districtId = usePreferences((s) => s.districtId)
  const [locating, setLocating] = useState(false)
  return (
    <>
      <PageHeader title="Bazalar va skladlar" subtitle="Toshkent bozorlaridagi STROY skladlari" />
      <div className="steps4">{HOW_IT_WORKS.map(([title, text]) => <div key={title}><span><b>{title}</b><small>{text}</small></span></div>)}</div>
      <section className="sec">
        <div className="sec-h"><div><h2>Bazalar</h2><p>Masofa: {catalog.district(districtId).name} tumanidan</p></div><button type="button" className="more" onClick={() => setLocating(true)}>Manzilni o‘zgartirish</button></div>
        <div className="bgrid">
          {catalog.bases.map((b) => (
            <div key={b.id} className="bcard">
              <div className="bcard-h"><i><Icon name="wh" size={22} /></i><div><b>{b.name}</b><small>{catalog.distanceKm(districtId, b.id)} km · {b.storeCount} ta do‘kon · {catalog.products.filter((p) => catalog.offerAt(p.id, b.id)).length} ta mahsulot</small></div></div>
              <div className="small muted"><Icon name="pin" size={13} /> {b.address}<br /><Icon name="clock" size={13} /> {b.hours}</div>
              <button type="button" className="btn sec sm" style={{ alignSelf: 'flex-start' }} onClick={() => { patch({ baseId: b.id, categoryId: 'all' }); navigate('/katalog') }}>Shu bazadagi tovarlar <Icon name="right" size={15} /></button>
            </div>
          ))}
        </div>
      </section>
      {locating && <LocationSheet onClose={() => setLocating(false)} />}
    </>
  )
}

export function FavoritesPage() {
  const { catalog } = useServices()
  const favorites = usePreferences((s) => s.favorites)
  const products = catalog.products.filter((p) => favorites.includes(p.id))
  return (
    <>
      <PageHeader title="Sevimlilar" subtitle={`${products.length} ta mahsulot`} />
      {products.length
        ? <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        : <Empty title="Hali sevimli yo‘q">Mahsulotdagi yurakchani bosing.<br /><Link className="btn sec" to="/katalog">Katalog</Link></Empty>}
    </>
  )
}

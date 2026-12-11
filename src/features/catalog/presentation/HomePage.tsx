import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { cx, millions } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { calculateEstimate } from '../../estimate/domain/calculate'
import { defaultInput } from '../../estimate/domain/input'
import type { Banner } from '../domain/content'
import { CategoryRail, MoreLink, ProductCard } from './components'
import { PromoCard } from './OffersPage'
import { useCatalogFilter } from './catalogStore'

const FEED = [24, 1, 28, 30, 40, 38, 35, 36, 5, 29, 34, 7, 26, 43, 37, 42]

function BannerCarousel({ banners }: { banners: Banner[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => {
      const el = track.current
      if (el) el.scrollTo({ left: ((Math.round(el.scrollLeft / el.clientWidth) + 1) % banners.length) * el.clientWidth, behavior: 'smooth' })
    }, 5000)
    return () => window.clearInterval(timer)
  }, [banners.length])

  return (
    <div className="banner">
      <div className="slides" ref={track} onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {banners.map((b) => (
          <Link key={b.title} className={cx('slide', b.tone)} to={b.to}>
            <div>
              <span className="adlab">{b.label}</span><h3>{b.title}</h3><p>{b.text}</p>
              <span className="btn">{b.action} <Icon name="arrow" size={15} stroke={2.2} /></span>
            </div>
            <div className="art"><Illustration art={b.art} /></div>
          </Link>
        ))}
      </div>
      <div className="dots">{banners.map((b, i) => <i key={b.title} className={cx(i === slide && 'on')} />)}</div>
    </div>
  )
}

export default function HomePage() {
  const { catalog, content } = useServices()
  const navigate = useNavigate()
  const patch = useCatalogFilter((s) => s.patch)
  const example = useMemo(() => calculateEstimate(catalog, defaultInput), [catalog])
  const top = [...catalog.products].sort((a, b) => b.weeklyOrders - a.weeklyOrders).slice(0, 8)
  const feed = FEED.flatMap((id) => catalog.findProduct(id) ?? [])
  const flow = [['store', 'Do‘kon', 'bozorda'], ['wh', 'STROY skladi', 'bozor ichida'], ['truck', 'Siz', 'olib ketish yoki yetkazish']] as const

  return (
    <>
      <div className="home-top">
        <BannerCarousel banners={content.banners} />
        <div className="tiles">
          <Link className="tile big" to="/smeta">
            <span className="ico"><Icon name="calc" size={24} stroke={1.9} /></span><h3>Ta’mir smetasi</h3>
            <p>Xonadon maydonini kiriting: ichki pardoz uchun materiallar, miqdor va narx</p>
            <span className="ex">Masalan: 65 m², 3 xonali<b className="num">≈ {millions(example.total)} so‘m</b></span>
          </Link>
          <Link className="tile sm" to="/elon"><span className="ico"><Icon name="mega" /></span><h3>E’lon bering</h3><p>Kerakli ustani e’lon orqali toping</p></Link>
          <Link className="tile sm" to="/ustalar"><span className="ico"><Icon name="helmet" /></span><h3>Ustalarni qidirish</h3><p>Elektrik, kafelchi, brigada</p></Link>
        </div>
      </div>

      <section className="sec">
        <div className="sec-h"><h2>Kategoriyalar</h2><MoreLink to="/katalog">Hammasi</MoreLink></div>
        <CategoryRail onSelect={(categoryId) => { patch({ categoryId }); navigate('/katalog') }} />
      </section>

      <section className="sec">
        <div className="sec-h"><div><h2><Icon name="fire" /> TOP mahsulotlar</h2><p>Bu hafta eng ko‘p sotilganlar</p></div><MoreLink to="/top">Hammasi</MoreLink></div>
        <div className="hs">{top.map((p, i) => <ProductCard key={p.id} product={p} mini rank={i + 1} />)}</div>
      </section>

      <section className="sec how">
        <div>
          <h3>Qanday ishlaydi?</h3>
          <p>Har bir bozorda STROY skladi bor. Do‘konlar tovarni skladga olib keladi, siz u yerdan olib ketasiz yoki biz yetkazamiz.</p>
          <MoreLink to="/bazalar">Bazalar va manzillar</MoreLink>
        </div>
        <div className="flow">
          {flow.flatMap(([icon, title, text], i) => [
            i > 0 && <span key={`arrow-${title}`} className="ar"><Icon name="arrow" size={16} stroke={2.4} /></span>,
            <div key={title} className="st"><i><Icon name={icon} size={18} /></i><b>{title}</b>{text}</div>,
          ])}
        </div>
      </section>

      <section className="sec">
        <div className="sec-h"><div><h2>Maxsus takliflar</h2><p>Chegirmalar, aksiyalar va yangiliklar</p></div><MoreLink to="/takliflar">Hammasi</MoreLink></div>
        <div className="hs">{content.promotions.filter((_, i) => i % 2 === 0).map((o) => <PromoCard key={o.title} promotion={o} style={{ width: 280 }} />)}</div>
      </section>

      <section className="sec">
        <div className="sec-h"><h2>Tovarlar</h2><MoreLink to="/katalog">Katalog</MoreLink></div>
        <div className="grid">{feed.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        <div style={{ textAlign: 'center', marginTop: 18 }}><Link className="btn sec" to="/katalog">Barcha tovarlarni ko‘rish</Link></div>
      </section>
    </>
  )
}

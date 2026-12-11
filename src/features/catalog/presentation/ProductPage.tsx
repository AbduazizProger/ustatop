import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { money, quantity, rating } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { PageHeader, Stepper } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useCart } from '../../cart/presentation/cartStore'
import { SPEC_BY_CATEGORY } from '../../masters/domain/entities'
import { MasterList } from '../../masters/presentation/components'
import { useMasters } from '../../masters/presentation/masterStore'
import { minQty, readyLabel } from '../domain/Catalog'
import type { BaseId, Product } from '../domain/entities'
import { Reviews } from './Reviews'
import { BaseOptions, Badges, FavoriteButton, ProductCard } from './components'

/** products that have a consumption norm in the estimate calculator */
const USED_IN_ESTIMATE = [1, 3, 5, 6, 7, 9, 24, 25, 26, 28, 29, 30, 31, 34, 38, 39, 40, 41, 42, 43]

function ProductView({ product: p }: { product: Product }) {
  const { catalog, directory } = useServices()
  const add = useCart((s) => s.add)
  const showMasters = useMasters((s) => s.show)
  const [baseId, setBaseId] = useState<BaseId | null>(null)
  const [qty, setQty] = useState(minQty(p))
  const lowest = catalog.minOffer(p.id).price
  const highest = catalog.maxPrice(p.id)
  const offer = baseId ? catalog.offerAt(p.id, baseId) : undefined
  const category = catalog.category(p.categoryId)
  const spec = SPEC_BY_CATEGORY[p.categoryId]
  const masters = directory.masters.filter((m) => m.spec === spec).slice(0, 2)
  const similar = catalog.products.filter((x) => x.categoryId === p.categoryId && x.id !== p.id).slice(0, 6)
  const specs = [['Kategoriya', category.name], ['Tavsif', p.spec], ['Sotuv birligi', p.unit], ['Og‘irligi', `${quantity(p.weight)} kg / ${p.unit}`], ['Smetada ishlatiladi', USED_IN_ESTIMATE.includes(p.id) ? 'Ha, sarf me’yori kiritilgan' : 'Yo‘q']]

  const addToCart = () => {
    if (!baseId) return
    add({ productId: p.id, baseId, qty })
    toast(`Savatga qo‘shildi · ${catalog.base(baseId).short} skladi`)
  }

  return (
    <>
      <PageHeader title={category.name} />
      <div className="pd">
        <div className="pd-img"><Illustration art={p.art} /><Badges product={p} /><FavoriteButton productId={p.id} size={18} style={{ top: 10, right: 10 }} /></div>
        <div>
          <div className="pd-h">
            <h1>{p.name}</h1>
            <div className="pd-meta">
              <span><Star size={14} /> <b>{rating(p.rating)}</b> · {p.reviewCount} sharh</span>
              <span><Icon name="fire" size={14} /> haftada {money(p.weeklyOrders)} buyurtma</span>
              {p.sponsor && <span className="tg y adlab">Reklama · {p.sponsor}</span>}
            </div>
            <div className="pd-range"><b className="num">{money(lowest)}{highest > lowest && ` – ${money(highest)}`}</b><small>so‘m / {p.unit} · {catalog.offers(p.id).length} ta bazada</small></div>
          </div>

          <div className="step-h"><i>1</i><h2>Bazani tanlang</h2><Link className="more" to="/bazalar">Baza nima? <Icon name="info" size={15} /></Link></div>
          <BaseOptions productId={p.id} selected={baseId} onSelect={setBaseId} />
          <div className="note" style={{ marginTop: 10 }}><Icon name="info" size={18} /><span>Do‘kon tovarni tanlangan bozordagi STROY skladiga olib keladi. U yerdan o‘zingiz olib ketasiz yoki rasmiylashtirishda yetkazishni tanlaysiz.</span></div>

          <div className="step-h"><i>2</i><h2>Miqdor</h2></div>
          <div className="qrow"><Stepper value={qty} onChange={setQty} min={minQty(p)} step={p.step} /><span className="w">{p.unit} · {quantity(p.weight * qty)} kg</span></div>
          {p.minQty && <p className="small muted" style={{ margin: '8px 0 0' }}>Minimal buyurtma: {money(p.minQty)} {p.unit}</p>}
          {offer?.unconfirmed && <div className="note warn" style={{ marginTop: 10 }}><Icon name="alert" size={18} /><span>Bu bazadagi narx hali do‘kon tomonidan tasdiqlanmagan. Buyurtmadan keyin do‘kon 15 daqiqa ichida narxni tasdiqlaydi.</span></div>}

          <div className="actbar">
            <div className="t">
              {offer
                ? <><small>{catalog.base(offer.baseId).short} skladi · {readyLabel(offer.prepHours)}</small><b className="num">{money(offer.price * qty)} so‘m</b></>
                : <><small>Narx bazaga qarab</small><b className="num">{money(lowest * qty)} so‘mdan</b></>}
            </div>
            <button type="button" className="btn pri" disabled={!offer} onClick={addToCart}>{offer ? <><Icon name="cart" size={18} /> Savatga</> : 'Avval bazani tanlang'}</button>
          </div>

          <div className="step-h"><h2>Xususiyatlari</h2></div>
          <div className="specs">{specs.flatMap(([k, v]) => [<span key={k}>{k}</span>, <span key={`${k}-value`}>{v}</span>])}</div>
          <Reviews product={p} />
          {spec && masters.length > 0 && (
            <>
              <div className="step-h"><h2>Bu ishni bajaradigan ustalar</h2><Link className="more" to="/ustalar" onClick={() => showMasters('masters', spec)}>Hammasi <Icon name="right" size={15} /></Link></div>
              <MasterList masters={masters} />
            </>
          )}
        </div>
      </div>
      {similar.length > 0 && (
        <section className="sec"><div className="sec-h"><h2>O‘xshash mahsulotlar</h2></div><div className="hs">{similar.map((x) => <ProductCard key={x.id} product={x} mini />)}</div></section>
      )}
    </>
  )
}

export default function ProductPage() {
  const { catalog } = useServices()
  const product = catalog.findProduct(Number(useParams().id))
  // keyed: base and quantity start fresh for every product
  return product ? <ProductView key={product.id} product={product} /> : <Navigate to="/katalog" replace />
}

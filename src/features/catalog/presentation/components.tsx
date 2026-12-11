import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { cx, money, quantity, rating } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Sheet } from '../../../shared/ui/Sheet'
import { Stepper } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { usePreferences } from '../../account/presentation/preferencesStore'
import { useCart } from '../../cart/presentation/cartStore'
import { discountPercent, minQty, readyLabel } from '../domain/Catalog'
import type { BaseId, Product } from '../domain/entities'

export function Badges({ product: p }: { product: Product }) {
  const label = p.oldPrice ? <span className="tg navy">−{discountPercent(p)}%</span>
    : p.isNew ? <span className="tg info">Yangi</span>
    : p.isHit ? <span className="tg navy">Xit</span> : null
  if (!label && !p.sponsor) return null
  return <span className="bdg">{p.sponsor && <span className="tg y adlab">Reklama</span>}{label}</span>
}

export function FavoriteButton({ productId, size = 17, style }: { productId: number; size?: number; style?: React.CSSProperties }) {
  const on = usePreferences((s) => s.favorites.includes(productId))
  const toggle = usePreferences((s) => s.toggleFavorite)
  return (
    <button type="button" className={cx('fav', on && 'on')} style={style} aria-pressed={on} aria-label="Sevimlilarga"
      onClick={() => toast(toggle(productId) ? 'Sevimlilarga qo‘shildi' : 'Sevimlilardan olindi')}>
      <Icon name="heart" size={size} />
    </button>
  )
}

export function ProductCard({ product: p, mini, rank }: { product: Product; mini?: boolean; rank?: number }) {
  const catalog = useCatalog()
  const [picking, setPicking] = useState(false)
  const to = `/mahsulot/${p.id}`
  return (
    <article className={cx('pc', p.sponsor && !rank && 'ad', mini && 'mini')}>
      <Link className="pc-img" to={to} aria-label={p.name}>
        <Illustration art={p.art} />
        {rank && <span className={cx('rank', rank === 1 && 'r1')}>{rank}</span>}
        <Badges product={p} />
      </Link>
      <FavoriteButton productId={p.id} />
      <Link className="pc-b" to={to}><span className="pc-n">{p.name}</span><span className="pc-s">{p.spec}</span></Link>
      <div className="pc-p"><b className="num">{money(catalog.minOffer(p.id).price)}</b><small>so‘m/{p.unit}</small>{p.oldPrice && <s>{money(p.oldPrice)}</s>}</div>
      <span className="pc-o"><Icon name="wh" size={13} /> {catalog.offers(p.id).length} ta bazada · <Star size={11} /> {rating(p.rating)}</span>
      <button type="button" className="btn line" onClick={() => setPicking(true)}><Icon name="cart" size={16} /> Savatga</button>
      {picking && <PickBaseSheet product={p} onClose={() => setPicking(false)} />}
    </article>
  )
}

/** radio list of the warehouses a product can be ordered to */
export function BaseOptions({ productId, selected, onSelect }: { productId: number; selected: BaseId | null; onSelect: (id: BaseId) => void }) {
  const catalog = useCatalog()
  const districtId = usePreferences((s) => s.districtId)
  const offers = [...catalog.offers(productId)].sort((a, b) => catalog.distanceKm(districtId, a.baseId) - catalog.distanceKm(districtId, b.baseId))
  const cheapest = Math.min(...offers.filter((o) => o.inStock).map((o) => o.price))
  return (
    <div className="bopts" role="radiogroup" aria-label="Baza">
      {offers.map((o) => {
        const on = selected === o.baseId
        return (
          <label key={o.baseId} className={cx('bopt', on && 'on', !o.inStock && 'dis')}>
            <input type="radio" checked={on} disabled={!o.inStock} onChange={() => onSelect(o.baseId)} />
            <span className="rd" />
            <span>
              <b>{catalog.base(o.baseId).name}</b>
              <small><Link className="link" to={`/dokon/${o.storeId}`}>{catalog.store(o.storeId).name}</Link> do‘koni · sizdan {catalog.distanceKm(districtId, o.baseId)} km</small>
              <span className="tags">
                {o.inStock ? <span className="tg ok"><Icon name="clock" size={12} stroke={2.2} /> {readyLabel(o.prepHours)} tayyor</span> : <span className="tg gray">Omborda yo‘q</span>}
                {o.unconfirmed && <span className="tg warn">Narx tasdiqlanmagan</span>}
              </span>
            </span>
            <span className="pr">
              <b className="num">{money(o.price)}</b><small> so‘m</small>
              {o.inStock && o.price === cheapest && <><br /><span className="tg y">Eng arzon</span></>}
            </span>
          </label>
        )
      })}
    </div>
  )
}

/** quick "add to cart" from a product card: choose a base and a quantity */
export function PickBaseSheet({ product: p, onClose }: { product: Product; onClose: () => void }) {
  const catalog = useCatalog()
  const add = useCart((s) => s.add)
  const [baseId, setBaseId] = useState<BaseId | null>(null)
  const [qty, setQty] = useState(minQty(p))
  const offer = baseId ? catalog.offerAt(p.id, baseId) : undefined
  const submit = () => {
    if (!baseId) return
    add({ productId: p.id, baseId, qty })
    toast(`Savatga qo‘shildi · ${catalog.base(baseId).short} skladi`)
    onClose()
  }
  return (
    <Sheet title={p.name} subtitle={`${p.spec} · bazani tanlang`} onClose={onClose}>
      <BaseOptions productId={p.id} selected={baseId} onSelect={setBaseId} />
      <div className="qrow" style={{ marginTop: 14 }}>
        <Stepper value={qty} onChange={setQty} min={minQty(p)} step={p.step} />
        <span className="w muted small">{p.unit} · {quantity(p.weight * qty)} kg</span>
      </div>
      <button type="button" className="btn pri full" style={{ marginTop: 14 }} disabled={!offer} onClick={submit}>
        {offer ? `Savatga · ${money(offer.price * qty)} so‘m` : 'Avval bazani tanlang'}
      </button>
    </Sheet>
  )
}

export function CategoryRail({ selected, onSelect, withAll }: { selected?: string; onSelect: (id: string) => void; withAll?: boolean }) {
  const { categories } = useCatalog()
  return (
    <div className="hs cats">
      {withAll && (
        <button type="button" className={cx('cat', selected === 'all' && 'on')} onClick={() => onSelect('all')}>
          <i><Icon name="grid" size={28} stroke={1.6} /></i><span>Hammasi</span>
        </button>
      )}
      {categories.map((c) => (
        <button type="button" key={c.id} className={cx('cat', selected === c.id && 'on')} onClick={() => onSelect(c.id)}>
          <i><Illustration art={c.art} className="ci" /></i><span>{c.short}</span>
        </button>
      ))}
    </div>
  )
}

export function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link className="more" to={to}>{children} <Icon name="right" size={16} /></Link>
}

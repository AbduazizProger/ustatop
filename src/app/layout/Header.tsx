import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { cx, initials } from '../../shared/lib/format'
import { Icon } from '../../shared/ui/Icon'
import { useAccount } from '../../features/account/presentation/accountStore'
import { LocationSheet } from '../../features/account/presentation/LocationSheet'
import { usePreferences } from '../../features/account/presentation/preferencesStore'
import { useCart } from '../../features/cart/presentation/cartStore'
import { useCatalogFilter } from '../../features/catalog/presentation/catalogStore'
import { useCatalog } from '../services'
import { Logo } from './Logo'
import { DESKTOP_NAV, useIsActive } from './navigation'

function Search() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const query = useCatalogFilter((s) => s.filter.query)
  const patch = useCatalogFilter((s) => s.patch)
  const type = (value: string) => {
    patch({ query: value })
    // the masters page filters in place; everywhere else the search opens the catalog
    if (pathname !== '/katalog' && pathname !== '/ustalar') navigate('/katalog')
  }
  return (
    <form className="srch" role="search" onSubmit={(e) => { e.preventDefault(); navigate('/katalog') }}>
      <span><Icon name="search" size={19} stroke={2} /></span>
      <input type="search" value={query} onChange={(e) => type(e.target.value)} placeholder="Bo‘yoq, kafel, laminat, usta yoki do‘kon" aria-label="Qidirish" autoComplete="off" />
      {query && <button type="button" className="x" onClick={() => patch({ query: '' })} aria-label="Tozalash"><Icon name="x" size={16} stroke={2.2} /></button>}
    </form>
  )
}

export function Header() {
  const catalog = useCatalog()
  const isActive = useIsActive()
  const districtId = usePreferences((s) => s.districtId)
  const user = useAccount((s) => s.user)
  const unread = useAccount((s) => s.notifications.some((n) => !n.read))
  const cartCount = useCart((s) => s.lines.length)
  const [locating, setLocating] = useState(false)
  return (
    <header className="hd">
      <div className="hd-in">
        <Logo size={32} />
        <button type="button" className="loc" onClick={() => setLocating(true)} aria-label="Manzilni tanlash">
          <Icon name="pin" size={16} stroke={2} /><span>{catalog.district(districtId).name} tumani</span><Icon name="down" size={14} stroke={2} />
        </button>
        <div className="acts">
          <Link className="ib" to="/bildirishnomalar" aria-label="Bildirishnomalar"><Icon name="bell" size={22} />{user && unread && <span className="dot" />}</Link>
          <Link className="ib" to="/sevimlilar" aria-label="Sevimlilar"><Icon name="heart" size={22} /></Link>
          <Link className="ib cartb" to="/profil" aria-label="Profil">{user ? <span className="hav">{initials(user.name)}</span> : <Icon name="user" size={22} />}</Link>
          <Link className="ib cartb" to="/savat" aria-label="Savat"><Icon name="cart" size={22} />{cartCount > 0 && <b>{cartCount}</b>}</Link>
        </div>
        <Search />
        <nav className="dnav" aria-label="Bo‘limlar">
          {DESKTOP_NAV.map(([to, label]) => <Link key={to} to={to} className={cx(isActive(to) && 'on')}>{label}</Link>)}
          <Link to="/savat" className={cx(isActive('/savat') && 'on')}>Savat{cartCount ? ` · ${cartCount}` : ''}</Link>
        </nav>
      </div>
      {locating && <LocationSheet onClose={() => setLocating(false)} />}
    </header>
  )
}

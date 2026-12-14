import { useEffect } from 'react'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../features/auth/presentation/authStore'
import { useNewOrderCount } from '../../features/orders/presentation/orderStore'
import { useBase, useStore } from '../../features/store/presentation/storeStore'
import { cx } from '../../shared/lib/format'
import { Icon, Logo } from '../../shared/ui/Icon'
import { Toaster } from '../../shared/ui/Toaster'
import { activeEntry, navigation, type NavItem } from './navigation'

function Menu() {
  const active = activeEntry(useLocation().pathname)
  const newOrders = useNewOrderCount()
  const store = useStore((s) => s.store)
  const base = useBase()
  const badge = (item: NavItem) => item.to === '/buyurtmalar' && newOrders > 0 && <b>{newOrders}</b>

  return (
    <>
      <aside className="side">
        <nav className="side-in" aria-label="Asosiy menyu">
          <Link to="/" className="logo"><Logo /></Link>
          {navigation.map((item) => (
            <Link key={item.to} to={item.to} className={cx(active.side === item.to && 'on')}>
              <Icon name={item.icon} size={20} />{item.label}{badge(item)}
            </Link>
          ))}
          <span className="sp" />
          <div className="me"><i>{store.owner[0]}</i><span><b>{store.name}</b>{base.short} · rasta {store.rasta}</span></div>
        </nav>
      </aside>
      <nav className="tabbar" aria-label="Asosiy menyu">
        {navigation.filter((item) => item.tab).map((item) => (
          <Link key={item.to} to={item.to} className={cx(active.tab === item.to && 'on')}>
            <span className="pill2"><Icon name={item.icon} /></span>{item.short ?? item.label}{badge(item)}
          </Link>
        ))}
      </nav>
    </>
  )
}

/** `bare` is the signed-out layout used by registration */
export function Layout({ bare }: { bare?: boolean }) {
  const signedIn = useAuth((s) => s.signedIn)
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  if (!bare && !signedIn) return <Navigate to="/kirish" replace />
  return (
    <div className={cx('app', !bare && 'with-nav')}>
      {!bare && <Menu />}
      <div className={cx(!bare && 'scroller')}><main className="view"><Outlet /></main></div>
      <Toaster />
    </div>
  )
}

import { useLayoutEffect } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { cx } from '../../shared/lib/format'
import { Icon } from '../../shared/ui/Icon'
import { Toaster } from '../../shared/ui/Toaster'
import { soon } from '../../features/account/presentation/menu'
import { usePreferences } from '../../features/account/presentation/preferencesStore'
import { useCart } from '../../features/cart/presentation/cartStore'
import { Header } from './Header'
import { Logo } from './Logo'
import { TABS, useIsActive } from './navigation'
import { Sidebar } from './Sidebar'

function TabBar() {
  const isActive = useIsActive()
  const cartCount = useCart((s) => s.lines.length)
  return (
    <nav className="tabbar" aria-label="Asosiy menyu">
      {TABS.map(([to, label, icon]) => (
        <Link key={to} to={to} className={cx(isActive(to, true) && 'on')}>
          <span className="pill"><Icon name={icon} size={22} /></span>{label}{to === '/savat' && cartCount > 0 && <b>{cartCount}</b>}
        </Link>
      ))}
    </nav>
  )
}

const FOOTER: [string, [string, string][]][] = [
  ['Xaridorlarga', [['/bazalar', 'Qanday ishlaydi'], ['/buyurtmalar', 'Buyurtmalarim'], ['/profil', 'Profil'], ['/yordam', 'Yordam']]],
  ['Ustalarga', [['/ustalar', 'Ustalar katalogi'], ['/elon', 'E’lon berish']]],
  ['Sotuvchilarga', [['/katalog', 'Reklama joylari']]],
]

function Footer() {
  return (
    <footer className="foot">
      <div className="foot-in">
        <div><Logo size={28} wordSize={26} /><p>Toshkent bozorlaridagi qurilish do‘konlari bitta ilovada. Ustalar va bozor skladlari orqali yetkazish.</p></div>
        {FOOTER.map(([title, links]) => (
          <div key={title}><h4>{title}</h4><ul>
            {links.map(([to, label]) => <li key={to}><Link to={to}>{label}</Link></li>)}
            {title === 'Sotuvchilarga' && <li><button type="button" className="btn-reset" onClick={soon}>Sotuvchi kabineti</button></li>}
          </ul></div>
        ))}
      </div>
    </footer>
  )
}

export function Layout() {
  const { pathname } = useLocation()
  const collapsed = usePreferences((s) => s.sidebarCollapsed)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return (
    <div className={cx('app', collapsed && 'mini')}>
      <Sidebar />
      <Header />
      <main className="view"><Outlet /></main>
      <Footer />
      <TabBar />
      <Toaster />
    </div>
  )
}

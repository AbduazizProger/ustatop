import { Link } from 'react-router-dom'
import { cx } from '../../shared/lib/format'
import { Icon } from '../../shared/ui/Icon'
import { usePreferences } from '../../features/account/presentation/preferencesStore'
import { useCart } from '../../features/cart/presentation/cartStore'
import { Logo } from './Logo'
import { DESKTOP_NAV, useIsActive } from './navigation'

/** desktop menu; phones use the tab bar instead */
export function Sidebar() {
  const isActive = useIsActive()
  const cartCount = useCart((s) => s.lines.length)
  const collapsed = usePreferences((s) => s.sidebarCollapsed)
  const toggle = usePreferences((s) => s.toggleSidebar)
  const toggleLabel = collapsed ? 'Menyuni ochish' : 'Menyuni yopish'
  return (
    <aside className="side">
      <Logo size={32} />
      <nav aria-label="Bo‘limlar">
        {DESKTOP_NAV.map(([to, label, icon]) => (
          <Link key={to} to={to} className={cx(isActive(to, true) && 'on')} aria-current={isActive(to, true) ? 'page' : undefined} title={collapsed ? label : undefined}>
            <Icon name={icon} size={20} /><span>{label}</span>{to === '/savat' && cartCount > 0 && <b>{cartCount}</b>}
          </Link>
        ))}
      </nav>
      <button type="button" className="side-toggle" onClick={toggle} aria-expanded={!collapsed} title={collapsed ? toggleLabel : undefined}>
        <Icon name={collapsed ? 'right' : 'left'} size={20} /><span>{toggleLabel}</span>
      </button>
    </aside>
  )
}

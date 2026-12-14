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
  const pinned = usePreferences((s) => s.sidebarPinned)
  const togglePin = usePreferences((s) => s.toggleSidebarPin)
  return (
    <aside className="side">
      <Logo size={32} />
      <nav aria-label="Bo‘limlar">
        {DESKTOP_NAV.map(([to, label, icon]) => (
          <Link key={to} to={to} className={cx(isActive(to, true) && 'on')} aria-current={isActive(to, true) ? 'page' : undefined}>
            <Icon name={icon} size={20} /><span>{label}</span>{to === '/savat' && cartCount > 0 && <b>{cartCount}</b>}
          </Link>
        ))}
      </nav>
      <button type="button" className="side-pin" onClick={togglePin} aria-pressed={pinned}>
        <Icon name="thumbtack" size={20} /><span>{pinned ? 'Mahkamlashni bekor qilish' : 'Menyuni mahkamlash'}</span>
      </button>
    </aside>
  )
}

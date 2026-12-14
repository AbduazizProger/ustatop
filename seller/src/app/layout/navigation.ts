import type { IconName } from '../../shared/ui/icons'

export interface NavItem {
  to: string
  label: string
  /** shorter label for the phone tab bar */
  short?: string
  icon: IconName
  /** shown in the phone tab bar; the rest are reached through the profile */
  tab?: boolean
}

export const navigation: NavItem[] = [
  { to: '/', label: 'Bosh sahifa', short: 'Asosiy', icon: 'home', tab: true },
  { to: '/buyurtmalar', label: 'Buyurtmalar', icon: 'doc', tab: true },
  { to: '/tovarlar', label: 'Tovarlar', icon: 'box', tab: true },
  { to: '/moliya', label: 'Moliya', icon: 'wallet', tab: true },
  { to: '/reklama', label: 'Reklama', icon: 'mega' },
  { to: '/sharhlar', label: 'Sharhlar', icon: 'star' },
  { to: '/xodimlar', label: 'Xodimlar', icon: 'users' },
  { to: '/profil', label: 'Profil', icon: 'user', tab: true },
]

/** first path segment of a page without its own menu entry → the entry it belongs to */
const parents: Record<string, string> = {
  buyurtma: '/buyurtmalar', tovar: '/tovarlar', dokon: '/profil', shartnoma: '/profil', yordam: '/profil', bildirishnomalar: '/',
}
/** on phones these live inside the profile */
const tabParents: Record<string, string> = { '/sharhlar': '/profil', '/xodimlar': '/profil', '/reklama': '/profil' }

export function activeEntry(pathname: string) {
  const segment = pathname.split('/')[1]
  const side = parents[segment] ?? `/${segment}`
  return { side, tab: tabParents[side] ?? side }
}

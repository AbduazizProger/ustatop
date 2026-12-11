import { useLocation } from 'react-router-dom'
import type { IconName } from '../../shared/ui/icons'

export const DESKTOP_NAV: [string, string][] = [['/', 'Bosh sahifa'], ['/katalog', 'Katalog'], ['/smeta', 'Smeta'], ['/ustalar', 'Ustalar'], ['/top', 'TOP'], ['/takliflar', 'Takliflar'], ['/bazalar', 'Bazalar'], ['/buyurtmalar', 'Buyurtmalar']]
export const TABS: [string, string, IconName][] = [['/', 'Asosiy', 'home'], ['/katalog', 'Katalog', 'grid'], ['/smeta', 'Smeta', 'calc'], ['/savat', 'Savat', 'cart'], ['/profil', 'Profil', 'user']]

const PROFILE_SCREENS = ['buyurtma', 'tayyor', 'profil', 'profil-tahrir', 'manzillar', 'kartalar', 'smetalarim', 'bildirishnomalar', 'sozlamalar', 'yordam', 'kompaniya', 'kirish', 'buyurtmalar', 'sevimlilar']
/** screens that keep a parent tab highlighted */
const CHILDREN: Record<string, string[]> = { '/katalog': ['mahsulot', 'dokon'], '/profil': PROFILE_SCREENS }

export function useIsActive() {
  const screen = useLocation().pathname.split('/')[1]
  return (to: string, withChildren = false) => to === `/${screen}` || (withChildren && !!CHILDREN[to]?.includes(screen))
}

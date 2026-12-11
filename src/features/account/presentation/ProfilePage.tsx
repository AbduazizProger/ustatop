import { useState, type ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { fullPhone, initials } from '../../../shared/lib/format'
import { BrandMark, Icon } from '../../../shared/ui/Icon'
import type { IconName } from '../../../shared/ui/icons'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import { useEstimate } from '../../estimate/presentation/estimateStore'
import { useMasters } from '../../masters/presentation/masterStore'
import { isActive, orderSteps } from '../../orders/domain/entities'
import { useOrders } from '../../orders/presentation/orderStore'
import { ACCOUNT_TYPE_LABEL, defaultOf, type User } from '../domain/entities'
import { useAccount } from './accountStore'
import { signOut } from './auth'
import { MenuButton, MenuLink, soon } from './menu'
import { usePreferences } from './preferencesStore'

function GuestProfile() {
  const navigate = useNavigate()
  const benefits = ['Buyurtma holatini kuzatish', 'Smetalarni saqlash va qayta ochish', 'Ustalarga e’lon berish va takliflar olish', 'Manzil va kartalarni saqlash']
  return (
    <>
      <div className="ph"><div><h1>Profil</h1></div></div>
      <div className="guest">
        <span style={{ display: 'flex' }}><BrandMark size={52} /></span><b style={{ fontSize: 19 }}>STROY’ga xush kelibsiz</b>
        <ul className="ben">{benefits.map((b) => <li key={b}><Icon name="check" size={18} stroke={2.4} />{b}</li>)}</ul>
        <button type="button" className="btn pri full" style={{ maxWidth: 340 }} onClick={() => navigate('/kirish', { state: { next: '/profil' } })}>Kirish yoki ro‘yxatdan o‘tish</button>
      </div>
      <div className="pf-groups">
        <div className="menu">
          <MenuLink to="/sozlamalar" icon="globe" title="Til va sozlamalar" hint="O‘zbekcha" />
          <MenuLink to="/yordam" icon="help" title="Yordam" hint="Savol-javob va qo‘llab-quvvatlash" />
          <MenuLink to="/bazalar" icon="wh" title="Bazalar va skladlar" hint="Qanday ishlaydi" />
          <MenuButton onClick={soon} icon="store" title="Do‘kon ochish" hint="Sotuvchi kabineti" />
        </div>
      </div>
    </>
  )
}

const Group = ({ title, children }: { title: string; children: ReactNode }) => <div className="menu"><h3>{title}</h3>{children}</div>

function MemberProfile({ user }: { user: User }) {
  const catalog = useCatalog()
  const navigate = useNavigate()
  const orders = useOrders((s) => s.orders)
  const estimates = useEstimate((s) => s.saved.length)
  const posts = useMasters((s) => s.posts.length)
  const showMasters = useMasters((s) => s.show)
  const favorites = usePreferences((s) => s.favorites.length)
  const { addresses, cards, notifications } = useAccount()
  const [leaving, setLeaving] = useState(false)
  const active = orders.filter(isActive)
  const unread = notifications.filter((n) => !n.read).length
  const openPosts = () => { showMasters('posts'); navigate('/ustalar') }
  const stats: [string, number, string][] = [['/buyurtmalar', orders.length, 'Buyurtma'], ['/smetalarim', estimates, 'Smeta'], ['/ustalar', posts, 'E’lon'], ['/sevimlilar', favorites, 'Sevimli']]

  return (
    <>
      <div className="pf-top">
        <div className="pf-head">
          <span className="pf-av">{initials(user.name)}</span>
          <div style={{ minWidth: 0 }}><h1>{user.name}</h1><small>{fullPhone(user.phone)} <span className="tg y">{ACCOUNT_TYPE_LABEL[user.type]}</span></small></div>
          <Link className="ib" to="/profil-tahrir" aria-label="Profilni tahrirlash"><Icon name="edit" size={19} /></Link>
        </div>
        <div className="pf-stats">{stats.map(([to, value, label]) => <Link key={label} to={to} onClick={label === 'E’lon' ? () => showMasters('posts') : undefined}><b className="num">{value}</b><span>{label}</span></Link>)}</div>
      </div>
      {active.length > 0 && (
        <Link className="active-ord" to="/buyurtmalar">
          <i><Icon name="truck" size={20} /></i>
          <span><b>Faol buyurtma №{active[0].no}</b>{orderSteps(active[0].mode)[active[0].status]} · {catalog.base(active[0].baseId).short} skladi</span>
          <Icon name="right" size={16} />
        </Link>
      )}
      <div className="pf-groups">
        <Group title="Xaridlar">
          <MenuLink to="/buyurtmalar" icon="box" title="Buyurtmalarim" hint={active.length ? `${active.length} ta jarayonda` : 'Tarix va qayta buyurtma'} />
          <MenuLink to="/smetalarim" icon="calc" title="Saqlangan smetalar" hint={estimates ? `${estimates} ta smeta` : 'Hali yo‘q'} />
          <MenuButton onClick={openPosts} icon="mega" title="Mening e’lonlarim" hint={posts ? `${posts} ta e’lon` : 'Ustalarga e’lon bering'} />
          <MenuLink to="/sevimlilar" icon="heart" title="Sevimlilar" hint={`${favorites} ta mahsulot`} />
        </Group>
        <Group title="Hisob">
          <MenuLink to="/manzillar" icon="pin" title="Manzillarim" hint={defaultOf(addresses)?.text ?? 'Yetkazish manzilini qo‘shing'} />
          <MenuLink to="/kartalar" icon="card" title="To‘lov kartalari" hint={cards.length ? cards.map((c) => `${c.kind} •••• ${c.masked.slice(-4)}`).join(', ') : 'Uzcard yoki Humo qo‘shing'} />
          <MenuLink to="/kompaniya" icon="building" title="Kompaniya ma’lumotlari" hint={user.company ? `${user.company.name} · ${user.company.status}` : 'Hisob-faktura va QQS uchun'} />
          <MenuLink to="/bildirishnomalar" icon="bell" title="Bildirishnomalar" hint={unread ? `${unread} ta o‘qilmagan` : 'Hammasi o‘qilgan'} extra={unread > 0 && <span className="cnt">{unread}</span>} />
        </Group>
        <Group title="Boshqa">
          <MenuLink to="/sozlamalar" icon="gear" title="Sozlamalar" hint="Til va xabarnomalar" />
          <MenuLink to="/yordam" icon="help" title="Yordam" hint="Savol-javob, qo‘ng‘iroq, Telegram" />
          {([['helmet', 'Usta sifatida ishlash', 'Xizmatlaringizni joylang'], ['store', 'Do‘kon ochish', 'Sotuvchi kabineti']] as [IconName, string, string][]).map(([icon, title, hint]) => <MenuButton key={title} onClick={soon} icon={icon} title={title} hint={hint} />)}
          <MenuButton danger onClick={() => setLeaving(true)} icon="logout" title="Chiqish" />
        </Group>
      </div>
      {leaving && (
        <Sheet title="Hisobdan chiqasizmi?" subtitle="Savat va sozlamalar shu qurilmada qoladi" onClose={() => setLeaving(false)}>
          <div className="g2">
            <button type="button" className="btn sec" onClick={() => setLeaving(false)}>Bekor qilish</button>
            <button type="button" className="btn red" onClick={() => { signOut(); navigate('/'); toast('Hisobdan chiqdingiz') }}>Chiqish</button>
          </div>
        </Sheet>
      )}
    </>
  )
}

export default function ProfilePage() {
  const user = useAccount((s) => s.user)
  return user ? <MemberProfile user={user} /> : <GuestProfile />
}

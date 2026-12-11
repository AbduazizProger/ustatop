// signing in/out and guarding the screens that need an account
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { Icon } from '../../../shared/ui/Icon'
import { PageHeader } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useCart } from '../../cart/presentation/cartStore'
import { useEstimate } from '../../estimate/presentation/estimateStore'
import { useMasters } from '../../masters/presentation/masterStore'
import { useOrders } from '../../orders/presentation/orderStore'
import type { User } from '../domain/entities'
import { useAccount } from './accountStore'

/** returns a guard: true when the visitor was sent to the sign-in screen */
export function useRequireAuth() {
  const navigate = useNavigate()
  const signedIn = useAccount((s) => s.user !== null)
  return (next: string) => {
    if (signedIn) return false
    navigate('/kirish', { state: { next } })
    toast('Davom etish uchun tizimga kiring')
    return true
  }
}

export function useSignIn() {
  const { repositories } = useServices()
  const navigate = useNavigate()
  const next = (useLocation().state as { next?: string } | null)?.next ?? '/profil'
  return async (user: User, isNew: boolean) => {
    const [data, orders] = await Promise.all([repositories.auth.getAccount(user), repositories.orders.list(user.phone)])
    useAccount.getState().signIn(user, data)
    useOrders.setState({ orders, lastPlaced: [] })
    useEstimate.setState({ saved: data.estimates })
    navigate(next, { replace: true })
    toast(`${isNew ? 'Xush kelibsiz' : 'Qaytganingiz bilan'}, ${user.name.split(' ')[0]}!`)
  }
}

/** forgets everything that belongs to the account; the cart and settings stay on the device */
export function signOut() {
  useAccount.getState().signOut()
  useOrders.getState().clear()
  useEstimate.setState({ saved: [] })
  useMasters.setState({ posts: [] })
  useCart.getState().setPromo(null)
}

export function RequireAuth({ title, children }: { title: string; children: ReactNode }) {
  const signedIn = useAccount((s) => s.user !== null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  if (signedIn) return <>{children}</>
  return (
    <>
      <PageHeader title={title} />
      <div className="guest">
        <i><Icon name="user" size={26} /></i><b style={{ fontSize: 17 }}>Tizimga kiring</b>
        <p className="small muted" style={{ margin: 0, maxWidth: '36ch' }}>Buyurtmalar, smetalar, manzillar va kartalar hisobingizda saqlanadi.</p>
        <button type="button" className="btn pri" onClick={() => navigate('/kirish', { state: { next: pathname } })}>Kirish yoki ro‘yxatdan o‘tish</button>
      </div>
    </>
  )
}

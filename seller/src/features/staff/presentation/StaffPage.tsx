import { useState, type FormEvent } from 'react'
import { digits, fmtPhone } from '../../../shared/lib/format'
import { FormError, Note, Option, PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import { useStore } from '../../store/presentation/storeStore'
import { ROLES, type Role } from '../domain/entities'
import { useStaff } from './staffStore'

const invitable: Role[] = ['manager', 'loader']

function InviteSheet({ onClose }: { onClose: () => void }) {
  const add = useStaff((s) => s.add)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [role, setRole] = useState<Role>('manager')
  const [error, setError] = useState('')

  const invite = (e: FormEvent) => {
    e.preventDefault()
    const number = digits(phone).slice(-9)
    if (name.trim().length < 2) return setError('Ismni kiriting')
    if (number.length !== 9) return setError('Telefon 9 ta raqam bo‘lsin')
    add({ id: Date.now(), name: name.trim(), phone: number, role })
    onClose()
    toast('Taklif SMS orqali yuborildi')
  }

  return (
    <Sheet title="Xodim qo‘shish" subtitle="Taklif SMS orqali boradi" onClose={onClose}>
      <form className="stack" onSubmit={invite} noValidate>
        <label className="field"><span>Ism</span><input className="inp" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field"><span>Telefon</span><input className="inp num" inputMode="tel" placeholder="90 123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        <div className="field">
          <span>Roli</span>
          <div className="slots">{invitable.map((r) => <Option key={r} on={role === r} title={ROLES[r].title} text={ROLES[r].access} onSelect={() => setRole(r)} />)}</div>
        </div>
        <FormError message={error} />
        <button type="submit" className="btn pri full">Taklif yuborish</button>
      </form>
    </Sheet>
  )
}

export default function StaffPage() {
  const { staff, remove } = useStaff()
  const name = useStore((s) => s.store.name)
  const [inviting, setInviting] = useState(false)
  return (
    <>
      <PageHead small={`${name} · ${staff.length} kishi`} title="Xodimlar" back
        right={<button type="button" className="ib y" onClick={() => setInviting(true)} aria-label="Xodim qo‘shish"><Icon name="plus" size={24} stroke={2.4} /></button>} />
      <div className="stack">
        <div className="menu">
          {staff.map((e) => (
            <div className="mr" key={e.id}>
              <i className="initials">{e.name.split(' ').map((w) => w[0]).join('')}</i>
              <span><b>{e.name}{e.me && ' · siz'}</b><small>{ROLES[e.role].title} · {ROLES[e.role].access}</small><small className="num">{fmtPhone(e.phone)}</small></span>
              {!e.me && <button type="button" className="lnk minus" onClick={() => { remove(e.id); toast('Xodim o‘chirildi') }}>O‘chirish</button>}
            </div>
          ))}
        </div>
        <Note icon="shield">Har bir xodim o‘z telefon raqami bilan kiradi. Moliya bo‘limini faqat egasi ko‘radi.</Note>
      </div>
      {inviting && <InviteSheet onClose={() => setInviting(false)} />}
    </>
  )
}

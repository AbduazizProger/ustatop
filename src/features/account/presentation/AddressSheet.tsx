import { useState } from 'react'
import { useCatalog } from '../../../app/services'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Field } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import type { Address } from '../domain/entities'
import { useAccount } from './accountStore'
import { soon } from './menu'
import { usePreferences } from './preferencesStore'

export function AddressSheet({ address, onClose, onSaved }: { address?: Address; onClose: () => void; onSaved?: (id: number) => void }) {
  const catalog = useCatalog()
  const districtId = usePreferences((s) => s.districtId)
  const save = useAccount((s) => s.saveAddress)
  const [form, setForm] = useState(() => address ?? { label: 'Uy', districtId, text: '', note: '', isDefault: true })
  const [error, setError] = useState('')
  const edit = (patch: Partial<typeof form>) => { setForm((f) => ({ ...f, ...patch })); setError('') }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = form.text.trim()
    if (text.length < 5) return setError('Ko‘cha va uy raqamini kiriting')
    onSaved?.(save({ ...form, text, note: form.note.trim() }))
    onClose()
    toast(address ? 'Manzil yangilandi' : 'Manzil qo‘shildi')
  }

  return (
    <Sheet title={address ? 'Manzilni tahrirlash' : 'Yangi manzil'} subtitle="Yetkazish narxi tuman va bazagacha masofadan hisoblanadi" onClose={onClose}>
      <form className="sm-form" noValidate onSubmit={submit}>
        <div className="g2">
          <Field label="Nomi"><select className="inp" value={form.label} onChange={(e) => edit({ label: e.target.value })}>{['Uy', 'Ish', 'Obyekt', 'Boshqa'].map((l) => <option key={l}>{l}</option>)}</select></Field>
          <Field label="Tuman"><select className="inp" value={form.districtId} onChange={(e) => edit({ districtId: e.target.value })}>{catalog.districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
        </div>
        <Field label="Ko‘cha, uy, xonadon" placeholder="Chilonzor, 9-kvartal, 14-uy" value={form.text} onChange={(e) => edit({ text: e.target.value })} />
        <Field label="Mo‘ljal va izoh" placeholder="Qavat, lift, mashina kira oladimi" value={form.note} onChange={(e) => edit({ note: e.target.value })} />
        <label className="chk"><input type="checkbox" checked={form.isDefault} onChange={(e) => edit({ isDefault: e.target.checked })} /> Asosiy manzil qilish</label>
        <button type="button" className="btn sec" onClick={soon}><Icon name="pin" size={18} /> Xaritada belgilash</button>
        {error && <p className="err">{error}</p>}
        <button className="btn pri full" type="submit">Saqlash</button>
      </form>
    </Sheet>
  )
}

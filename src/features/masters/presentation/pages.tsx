import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { millions, money, quantity, searchKey } from '../../../shared/lib/format'
import { Icon } from '../../../shared/ui/Icon'
import { Chip, Empty, PageHeader, Segmented } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { useAccount } from '../../account/presentation/accountStore'
import { usePreferences } from '../../account/presentation/preferencesStore'
import { useRequireAuth } from '../../account/presentation/auth'
import { useCatalogFilter } from '../../catalog/presentation/catalogStore'
import { calculateEstimate } from '../../estimate/domain/calculate'
import { useEstimate } from '../../estimate/presentation/estimateStore'
import type { JobPost, SpecId } from '../domain/entities'
import { MasterList } from './components'
import { useMasters } from './masterStore'

function PostCard({ post: p }: { post: JobPost }) {
  const { directory } = useServices()
  const facts = [['Ish turi', directory.specialties[p.spec]], ['Hajm', p.volume], ['Manzil', p.district], ['Byudjet', p.budget ? `${money(p.budget)} so‘m` : 'Kelishiladi']]
  return (
    <div className="post">
      <div className="post-h"><b>{p.title}</b><span className="tg y">Ustalar ko‘rmoqda</span></div>
      <div className="kv">{facts.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
      {p.hasEstimate && <span className="tg info" style={{ marginTop: 10 }}>Smeta biriktirilgan: materiallar hisoblangan</span>}
    </div>
  )
}

export function MastersPage() {
  const { directory } = useServices()
  const { tab, spec, posts, show } = useMasters()
  const query = searchKey(useCatalogFilter((s) => s.filter.query))
  const masters = directory.masters.filter((m) => (spec === 'all' || m.spec === spec) && (!query || searchKey(`${m.name} ${directory.specialties[m.spec]} ${m.district}`).includes(query)))
  const specs = Object.entries(directory.specialties) as [SpecId, string][]
  return (
    <>
      <PageHeader title="Ustalar va xizmatlar" subtitle="Tekshirilgan ustalar va brigadalar" />
      <div style={{ marginBottom: 12, maxWidth: 420 }}>
        <Segmented options={[['masters', 'Ustalar'], ['posts', `Mening e’lonlarim${posts.length ? ` · ${posts.length}` : ''}`]]} value={tab} onChange={(t) => show(t)} />
      </div>
      {tab === 'masters' ? (
        <>
          <Link className="tile sm" to="/elon" style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 0, marginBottom: 14, background: 'var(--ylt)' }}>
            <span className="ico" style={{ flex: 'none' }}><Icon name="mega" /></span>
            <span style={{ flex: 1 }}><b style={{ fontSize: 14.5 }}>Kerakli ustani topa olmadingizmi?</b><br /><span className="small muted">E’lon bering: ustalar o‘zlari taklif yuboradi</span></span>
            <Icon name="right" size={18} />
          </Link>
          <div className="chips" style={{ marginBottom: 14 }}>
            <Chip on={spec === 'all'} onClick={() => show('masters', 'all')}>Hammasi</Chip>
            {specs.map(([id, name]) => <Chip key={id} on={spec === id} onClick={() => show('masters', id)}>{name}</Chip>)}
          </div>
          <MasterList masters={masters} />
        </>
      ) : posts.length ? posts.map((p) => <PostCard key={p.id} post={p} />) : (
        <Empty title="Hali e’lon bermagansiz">Ish turi, hajm va byudjetni yozing: mos ustalar taklif yuboradi.<br /><Link className="btn pri" to="/elon">E’lon berish</Link></Empty>
      )}
    </>
  )
}

export function JobPostPage() {
  const { catalog, directory } = useServices()
  const navigate = useNavigate()
  const requireAuth = useRequireAuth()
  const publish = useMasters((s) => s.publish)
  const { input, overrides, attachToPost, setAttachToPost } = useEstimate()
  const districtId = usePreferences((s) => s.districtId)
  const estimate = calculateEstimate(catalog, input, overrides)
  const volume = `${quantity(estimate.area)} m²`
  const [form, setForm] = useState(() => ({
    spec: (attachToPost ? 'suvoqchi' : 'elektrik') as SpecId,
    title: attachToPost ? `Xonadon ta’miri, ${volume}` : '',
    volume: attachToPost ? volume : '',
    district: catalog.district(districtId).name,
    budget: '',
    hasEstimate: attachToPost,
  }))
  const [files, setFiles] = useState<string[]>([])
  const signedIn = useAccount((s) => s.user !== null)
  const edit = (patch: Partial<typeof form>) => setForm((f) => ({ ...f, ...patch }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!signedIn) return requireAuth('/elon')
    publish({ ...form, title: form.title.trim() || 'Usta kerak', volume: form.volume.trim() || '—', budget: Number(form.budget) || 0 })
    setAttachToPost(false)
    toast('E’lon joylandi')
    navigate('/ustalar')
  }

  return (
    <>
      <PageHeader title="E’lon berish" subtitle="Kerakli ustani e’lon orqali toping" />
      <form className="sm-form" style={{ maxWidth: 640 }} onSubmit={submit}>
        <div className="sm-blk">
          <label className="field"><span>Kim kerak?</span><select className="inp" value={form.spec} onChange={(e) => edit({ spec: e.target.value as SpecId })}>{Object.entries(directory.specialties).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></label>
          <label className="field"><span>Qisqacha sarlavha</span><input className="inp" required value={form.title} onChange={(e) => edit({ title: e.target.value })} placeholder="Masalan: hammomga kafel yotqizish" /></label>
          <div className="g2">
            <label className="field"><span>Hajm</span><input className="inp" value={form.volume} onChange={(e) => edit({ volume: e.target.value })} placeholder="24 m²" /></label>
            <label className="field"><span>Tuman</span><select className="inp" value={form.district} onChange={(e) => edit({ district: e.target.value })}>{catalog.districts.map((d) => <option key={d.id}>{d.name}</option>)}</select></label>
          </div>
          <div className="g2">
            <label className="field"><span>Boshlanish</span><select className="inp"><option>Shu hafta</option><option>Keyingi hafta</option><option>1 oy ichida</option><option>Kelishiladi</option></select></label>
            <label className="field"><span>Byudjet, so‘m</span><input className="inp num" type="number" inputMode="numeric" value={form.budget} onChange={(e) => edit({ budget: e.target.value })} placeholder="bo‘sh = kelishiladi" /></label>
          </div>
          <label className="field"><span>Batafsil</span><textarea className="inp" placeholder="Nima qilish kerak, material kimdan, qavat va lift bormi" /></label>
          <label className="upl">
            <Icon name="photo" size={22} /><span>{files.length ? `${files.length} ta fayl: ${files.join(', ')}` : 'Rasm yoki chizma qo‘shing (ixtiyoriy)'}</span>
            <input type="file" accept="image/*,.pdf" multiple onChange={(e) => setFiles(Array.from(e.target.files ?? [], (f) => f.name))} />
          </label>
          <label className="chk"><input type="checkbox" checked={form.hasEstimate} onChange={(e) => edit({ hasEstimate: e.target.checked })} /> Smetani biriktirish ({millions(estimate.total)} so‘m, {volume})</label>
        </div>
        <button type="submit" className="btn pri full"><Icon name="mega" size={18} /> E’lonni joylash</button>
        <p className="small muted" style={{ margin: 0 }}>E’lon faqat mos yo‘nalish va tumandagi ustalarga ko‘rinadi. Telefon raqamingiz siz taklifni qabul qilganingizdan keyin ochiladi.</p>
      </form>
    </>
  )
}

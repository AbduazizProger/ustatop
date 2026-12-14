import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { cx, digits } from '../../../shared/lib/format'
import { BackButton, FormError, Option } from '../../../shared/ui/controls'
import { Icon, Logo } from '../../../shared/ui/Icon'
import { toast } from '../../../shared/ui/toast'
import { BASES, type BaseId } from '../../store/domain/entities'
import { OfferList } from '../../store/presentation/Offer'
import { useStore } from '../../store/presentation/storeStore'
import { emptyRegistration, validateDocuments, validateShop, type Registration } from '../domain/registration'
import { useAuth } from './authStore'
import { OtpInput } from './OtpInput'

type Step = 1 | 2 | 3 | 4 | 5

export default function RegisterPage() {
  const { signedIn, login } = useAuth()
  const updateStore = useStore((s) => s.update)
  const navigate = useNavigate()
  const [step, setStep] = useState<Step>(1)
  const [form, setForm] = useState<Registration>(emptyRegistration)
  const [codeSent, setCodeSent] = useState(false)
  const [code, setCode] = useState('')
  const [error, setError] = useState('')

  if (signedIn) return <Navigate to="/" replace />

  const set = <K extends keyof Registration>(key: K, value: Registration[K]) => setForm((f) => ({ ...f, [key]: value }))
  const go = (next: Step) => { setError(''); setStep(next) }
  const submit = (check: () => string, then: () => void) => (e: FormEvent) => {
    e.preventDefault()
    const message = check()
    setError(message)
    if (!message) then()
  }
  const demo = () => { login(); navigate('/'); toast('Demo do‘kon') }
  const approve = () => {
    updateStore({ name: form.name.trim(), base: form.base, rasta: form.rasta.trim(), stir: form.stir, bank: form.bank, mfo: form.mfo, account: form.account, rating: 0, reviewCount: 0 })
    login()
    navigate('/tovarlar')
    toast('Do‘kon tasdiqlandi. Birinchi tovarni qo‘shing')
  }
  const document = (key: 'certificate' | 'passport', title: string, hint: string) => (
    <label className={cx('upl', form[key] && 'has')}>
      <Icon name={form[key] ? 'check' : 'photo'} />
      <span>{title}<small>{form[key] || hint}</small></span>
      <input type="file" accept="image/*,.pdf" onChange={(e) => set(key, e.target.files?.[0]?.name ?? '')} />
    </label>
  )

  return (
    <div className="au">
      {step > 1 && step < 5 && <BackButton onClick={() => go((step - 1) as Step)} />}
      <div className="logo"><Logo size={40} /></div>
      {step < 5 && <div className="au-steps">{[1, 2, 3, 4].map((i) => <i key={i} className={cx(i <= step && 'on')} />)}</div>}

      {step === 1 && <>
        <div><h1>Do‘koningizni ulang</h1><p className="muted mt6">Toshkent bozorlaridagi qurilish do‘konlari uchun. Ro‘yxatdan o‘tish 10 daqiqa.</p></div>
        <form className="stack" noValidate onSubmit={submit(
          () => digits(form.phone).length < 9 ? 'Telefon raqamni to‘liq kiriting' : codeSent && code.length < 5 ? 'Kod 5 ta raqam' : '',
          () => (codeSent ? go(2) : setCodeSent(true)),
        )}>
          <label className="field"><span>Telefon raqam</span><input className="inp num" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={form.phone} onChange={(e) => set('phone', e.target.value)} /></label>
          {codeSent && <div className="field"><span>SMS kod</span><OtpInput length={5} value={code} onChange={setCode} /><span className="hint">Demo: istalgan 5 ta raqam</span></div>}
          <FormError message={error} />
          <button type="submit" className="btn pri full">{codeSent ? 'Tasdiqlash' : 'Kod olish'}</button>
        </form>
        <p className="small muted center">Hisobingiz bormi? <button type="button" className="lnk" onClick={demo}>Demo do‘kon bilan kirish</button></p>
      </>}

      {step === 2 && <>
        <div><h1>Do‘kon ma’lumotlari</h1><p className="muted mt6">Tovarlaringiz shu bozordagi STROY skladi orqali sotiladi</p></div>
        <form className="stack" noValidate onSubmit={submit(() => validateShop(form), () => go(3))}>
          <label className="field"><span>Do‘kon nomi</span><input className="inp" placeholder="Masalan: Stroydom" value={form.name} onChange={(e) => set('name', e.target.value)} /></label>
          <label className="field"><span>STIR (YaTT yoki MChJ)</span><input className="inp num" inputMode="numeric" maxLength={9} placeholder="9 ta raqam" value={form.stir} onChange={(e) => set('stir', digits(e.target.value))} /></label>
          <div className="field">
            <span>Qaysi bozordasiz?</span>
            <div className="slots">{(Object.keys(BASES) as BaseId[]).map((id) => <Option key={id} on={form.base === id} title={BASES[id].name} text={`Sklad: ${BASES[id].dock}`} onSelect={() => set('base', id)} />)}</div>
          </div>
          <label className="field"><span>Rasta yoki do‘kon raqami</span><input className="inp" placeholder="C-14" value={form.rasta} onChange={(e) => set('rasta', e.target.value)} /></label>
          <FormError message={error} />
          <button type="submit" className="btn pri full">Davom etish</button>
        </form>
      </>}

      {step === 3 && <>
        <div><h1>Hujjatlar va hisob raqam</h1><p className="muted mt6">Tekshiruv uchun va pul o‘tkazish uchun kerak</p></div>
        <form className="stack" noValidate onSubmit={submit(() => validateDocuments(form), () => go(4))}>
          {document('certificate', 'Davlat ro‘yxatidan o‘tganlik guvohnomasi', 'PDF yoki rasm')}
          {document('passport', 'Rahbar pasporti yoki ID karta', 'ikkala tomoni')}
          <div className="grid2">
            <label className="field"><span>Bank</span><input className="inp" placeholder="Kapitalbank" value={form.bank} onChange={(e) => set('bank', e.target.value)} /></label>
            <label className="field"><span>MFO</span><input className="inp num" inputMode="numeric" maxLength={5} placeholder="5 ta raqam" value={form.mfo} onChange={(e) => set('mfo', digits(e.target.value))} /></label>
          </div>
          <label className="field"><span>Hisob raqami</span><input className="inp num" inputMode="numeric" maxLength={20} placeholder="20 ta raqam" value={form.account} onChange={(e) => set('account', digits(e.target.value))} /></label>
          <FormError message={error} />
          <button type="submit" className="btn pri full">Davom etish</button>
        </form>
      </>}

      {step === 4 && <>
        <div><h1>Ishlash shartlari</h1><p className="muted mt6">Qisqacha: siz uchun nima o‘zgaradi</p></div>
        <OfferList />
        <form className="stack" noValidate onSubmit={submit(() => (form.agreed ? '' : 'Ofertaga rozilik bildiring'), () => go(5))}>
          <label className="agree"><input type="checkbox" checked={form.agreed} onChange={(e) => set('agreed', e.target.checked)} /> Ofertani o‘qidim va roziman</label>
          <FormError message={error} />
          <button type="submit" className="btn pri full">Tekshiruvga yuborish</button>
        </form>
      </>}

      {step === 5 && (
        <div className="review-wait">
          <i><Icon name="clock" size={38} stroke={2.2} /></i>
          <h1>Arizangiz tekshiruvda</h1>
          <p className="muted">{form.name} · {BASES[form.base].name}. Odatda 1 ish kuni ichida tekshiramiz va SMS yuboramiz. Bu vaqtda tovarlarni qo‘shib qo‘yishingiz mumkin.</p>
          <button type="button" className="btn pri full" onClick={approve}>Demo: tasdiqlangan deb ochish</button>
        </div>
      )}
    </div>
  )
}

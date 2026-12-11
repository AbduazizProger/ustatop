import { useEffect, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useCatalog, useServices } from '../../../app/services'
import { digits, fullPhone, localPhone } from '../../../shared/lib/format'
import { BrandMark, Icon } from '../../../shared/ui/Icon'
import { Field, Option } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import type { SpecId } from '../../masters/domain/entities'
import type { AccountType, User } from '../domain/entities'
import { useAccount } from './accountStore'
import { useSignIn } from './auth'
import { usePreferences } from './preferencesStore'

type Step = 'phone' | 'code' | 'setup'
const STEPS: Step[] = ['phone', 'code', 'setup']
const CODE_LENGTH = 5

const Heading = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div><h1>{title}</h1><p className="muted" style={{ margin: '6px 0 0' }}>{children}</p></div>
)
const Err = ({ text }: { text: string }) => (text ? <p className="err">{text}</p> : null)

function PhoneStep({ phone, onPhone, onDone }: { phone: string; onPhone: (v: string) => void; onDone: () => void }) {
  const [agreed, setAgreed] = useState(true)
  const [error, setError] = useState('')
  const change = (raw: string) => {
    let value = digits(raw)
    if (value.length > 9 && value.startsWith('998')) value = value.slice(3)
    onPhone(value.slice(0, 9))
    setError('')
  }
  return (
    <>
      <Heading title="Kirish yoki ro‘yxatdan o‘tish">Telefon raqamingizga SMS kod yuboramiz</Heading>
      <form className="au-form" noValidate onSubmit={(e) => { e.preventDefault(); if (!agreed) setError('Davom etish uchun shartlarga rozilik bildiring'); else if (phone.length === 9) onDone() }}>
        <div className="field"><label htmlFor="au-phone">Telefon raqam</label>
          <div className="ph-inp"><b>+998</b><input id="au-phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="90 123 45 67" value={localPhone(phone)} onChange={(e) => change(e.target.value)} /></div>
        </div>
        <label className="chk small"><input type="checkbox" checked={agreed} onChange={(e) => { setAgreed(e.target.checked); setError('') }} /> <span>Foydalanish shartlari va maxfiylik siyosatiga roziman</span></label>
        <Err text={error} />
        <button className="btn pri full" type="submit" disabled={phone.length !== 9}>Kod olish</button>
      </form>
      <div className="note"><Icon name="info" size={18} /><span>Namoyish rejimi: <b>90 123 45 67</b> mavjud hisob sifatida ochiladi, boshqa raqamlar ro‘yxatdan o‘tishga o‘tadi.</span></div>
    </>
  )
}

function OtpInput({ onComplete }: { onComplete: (code: string) => void }) {
  const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(''))
  const boxes = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => {
    boxes.current[0]?.focus()
  }, [])

  const type = (index: number, raw: string) => {
    const typed = digits(raw, CODE_LENGTH - index)
    const next = [...code]
    if (!typed) next[index] = ''
    else [...typed].forEach((d, j) => { next[index + j] = d })
    setCode(next)
    if (typed) boxes.current[Math.min(CODE_LENGTH - 1, index + typed.length)]?.focus()
    if (next.every(Boolean)) onComplete(next.join(''))
  }

  return (
    <div className="otp">
      {code.map((value, i) => (
        <input key={i} ref={(el) => { boxes.current[i] = el }} type="text" inputMode="numeric" autoComplete={i ? 'off' : 'one-time-code'} aria-label={`${i + 1}-raqam`} value={value}
          onChange={(e) => type(i, e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Backspace' && !value && i) { e.preventDefault(); const next = [...code]; next[i - 1] = ''; setCode(next); boxes.current[i - 1]?.focus() } }} />
      ))}
    </div>
  )
}

function CodeStep({ phone, onEdit, onCode }: { phone: string; onEdit: () => void; onCode: (code: string) => void }) {
  const [seconds, setSeconds] = useState(59)
  useEffect(() => {
    if (!seconds) return
    const timer = window.setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [seconds])
  return (
    <>
      <Heading title="SMS kodni kiriting">Kod <b>{fullPhone(phone)}</b> raqamiga yuborildi. <button type="button" className="lnk" onClick={onEdit}>O‘zgartirish</button></Heading>
      <div className="au-form">
        <OtpInput onComplete={onCode} />
        <p className="small muted" style={{ margin: 0 }}>
          {seconds ? `Kodni qayta yuborish: 0:${String(seconds).padStart(2, '0')}` : <button type="button" className="lnk" onClick={() => { setSeconds(59); toast('Kod qayta yuborildi') }}>Kodni qayta yuborish</button>}
        </p>
      </div>
      <div className="note"><Icon name="info" size={18} /><span>Namoyish rejimi: SMS yuborilmaydi, istalgan 5 ta raqamni kiriting.</span></div>
    </>
  )
}

const ACCOUNT_TYPES: [AccountType, string, string][] = [
  ['shaxs', 'Jismoniy shaxs', 'O‘z uyim yoki kvartiram uchun'],
  ['kompaniya', 'Kompaniya yoki pudratchi', 'Hisob-faktura, QQS, hajmli xarid'],
  ['usta', 'Usta', 'Material xaridi va keyinroq usta profili'],
]

function SetupStep({ phone, onDone }: { phone: string; onDone: (user: User) => void }) {
  const catalog = useCatalog()
  const { directory } = useServices()
  const { districtId, setDistrict, setChannel } = usePreferences()
  const [form, setForm] = useState({ name: '', type: 'shaxs' as AccountType, company: '', stir: '', spec: 'elektrik' as SpecId, district: districtId, promo: false })
  const [error, setError] = useState('')
  const edit = (patch: Partial<typeof form>) => { setForm((f) => ({ ...f, ...patch })); setError('') }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const name = form.name.trim()
    const company = form.type === 'kompaniya'
    if (name.length < 2) return setError('Ism va familiyangizni kiriting')
    if (company && form.stir.length !== 9) return setError('STIR 9 ta raqamdan iborat bo‘lishi kerak')
    if (company && !form.company.trim()) return setError('Kompaniya nomini kiriting')
    setDistrict(form.district)
    setChannel('promo', form.promo)
    onDone({ name, phone, type: form.type, email: '', company: company ? { name: form.company.trim(), stir: form.stir, status: 'Tekshiruvda', vat: true } : undefined })
  }

  return (
    <>
      <Heading title="Tanishib olaylik">Bu ma’lumotlar buyurtma va hisob-fakturalarda ishlatiladi</Heading>
      <form className="au-form" noValidate onSubmit={submit}>
        <Field label="Ism va familiya" autoFocus autoComplete="name" placeholder="Masalan: Aziz Karimov" value={form.name} onChange={(e) => edit({ name: e.target.value })} />
        <div className="field"><span>Kim sifatida foydalanasiz?</span>
          <div className="opts">{ACCOUNT_TYPES.map(([id, title, hint]) => <Option key={id} selected={form.type === id} onSelect={() => edit({ type: id })} title={title} hint={hint} />)}</div>
        </div>
        {form.type === 'kompaniya' && (
          <div className="g2">
            <Field label="Kompaniya nomi" placeholder="«Qurilish Servis» MChJ" value={form.company} onChange={(e) => edit({ company: e.target.value })} />
            <Field label="STIR" inputMode="numeric" placeholder="9 ta raqam" value={form.stir} onChange={(e) => edit({ stir: digits(e.target.value, 9) })} />
          </div>
        )}
        {form.type === 'usta' && (
          <Field label="Mutaxassislik"><select className="inp" value={form.spec} onChange={(e) => edit({ spec: e.target.value as SpecId })}>{Object.entries(directory.specialties).map(([id, name]) => <option key={id} value={id}>{name}</option>)}</select></Field>
        )}
        <Field label="Tuman"><select className="inp" value={form.district} onChange={(e) => edit({ district: e.target.value })}>{catalog.districts.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
        <label className="chk small"><input type="checkbox" checked={form.promo} onChange={(e) => edit({ promo: e.target.checked })} /> <span>Aksiya va chegirmalar haqida SMS olaman</span></label>
        <Err text={error} />
        <button className="btn pri full" type="submit">Ro‘yxatdan o‘tishni yakunlash</button>
      </form>
    </>
  )
}

export default function AuthPage() {
  const { repositories } = useServices()
  // only a visitor who arrives already signed in is redirected; signing in here navigates on its own
  const [arrivedSignedIn] = useState(() => useAccount.getState().user !== null)
  const signIn = useSignIn()
  const [step, setStep] = useState<Step>('phone')
  const [phone, setPhone] = useState('')
  if (arrivedSignedIn) return <Navigate to="/profil" replace />

  const requestCode = async () => { await repositories.auth.requestCode(phone); setStep('code') }
  const verify = async (code: string) => {
    const user = await repositories.auth.verifyCode(phone, code)
    if (!user) return setStep('setup')
    await signIn(user, false)
  }

  return (
    <div className="au">
      {step !== 'phone' && (
        <button type="button" className="au-back" aria-label="Orqaga" onClick={() => setStep(step === 'setup' ? 'code' : 'phone')}><Icon name="left" size={20} stroke={2.2} /></button>
      )}
      <div className="au-brand"><BrandMark size={40} /><span>Stroy</span></div>
      <div className="au-steps" aria-hidden="true">{STEPS.map((s, i) => <i key={s} className={i <= STEPS.indexOf(step) ? 'on' : ''} />)}</div>
      {step === 'phone' && <PhoneStep phone={phone} onPhone={setPhone} onDone={requestCode} />}
      {step === 'code' && <CodeStep phone={phone} onEdit={() => setStep('phone')} onCode={verify} />}
      {step === 'setup' && <SetupStep phone={phone} onDone={(user) => void signIn(user, true)} />}
    </div>
  )
}

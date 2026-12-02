import { useLang, useT } from '../i18n'
import { Box, Hammer, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Bosh sahifa', end: true },
  { to: '/ustalar', label: 'Ustalar' },
  { to: '/buyurtmalar', label: 'Buyurtmalar' },
  { to: '/dizayn', label: '3D Dizayn', badge: true },
]

export function Logo({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-400 text-ink-900"><Hammer size={20} strokeWidth={2.4} /></span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-900'}`}>Usta<span className="text-brand-500">Top</span></span>
    </Link>
  )
}

export function LangSwitch() {
  const lang = useLang((s) => s.lang)
  const setLang = useLang((s) => s.setLang)
  return (
    <div role="group" aria-label="Til / Язык" className="inline-flex rounded-xl bg-ink-100 p-0.5 text-xs font-bold">
      {(['uz', 'ru'] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`rounded-[10px] px-2.5 py-1.5 uppercase transition ${lang === l ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-900'}`}>{l}</button>
      ))}
    </div>
  )
}

export function Header() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const link = ({ isActive }: { isActive: boolean }) => `relative rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-ink-100 text-ink-900' : 'text-ink-500 hover:text-ink-900'}`
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={link}>
              {n.badge && <Box size={14} className="mr-1 inline -mt-0.5 text-brand-600" />}{t(n.label)}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LangSwitch />
          <Link to="/ustalar" className="btn-ghost !py-2">{t("Usta bo'lish")}</Link>
          <Link to="/buyurtma/yangi" className="btn-primary !py-2">{t("Buyurtma berish")}</Link>
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={() => setOpen(!open)} aria-label={t("Menyu")}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-ink-100 bg-white px-4 pb-4 md:hidden">
          <div className="pt-3"><LangSwitch /></div>
          <nav className="flex flex-col py-2">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)} className={link}>{t(n.label)}</NavLink>)}
          </nav>
          <Link to="/buyurtma/yangi" onClick={() => setOpen(false)} className="btn-primary w-full">{t("Buyurtma berish")}</Link>
        </div>
      )}
    </header>
  )
}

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
    <Link to="/" className="flex min-h-tap items-center gap-2.5" aria-label="UstaTop">
      <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-400 text-ink-800"><Hammer size={22} strokeWidth={2.4} /></span>
      <span className={`font-headline text-[26px] uppercase leading-none ${light ? 'text-white' : 'text-ink-800'}`}>UstaTop</span>
    </Link>
  )
}

export function LangSwitch() {
  const lang = useLang((s) => s.lang)
  const setLang = useLang((s) => s.setLang)
  return (
    <div role="group" aria-label="Til / Язык" className="inline-flex rounded-xl bg-ink-100 p-1 text-xs font-bold">
      {(['uz', 'ru'] as const).map((l) => (
        <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={`min-h-[36px] min-w-[44px] rounded-lg px-3 uppercase transition ${lang === l ? 'bg-white text-ink-800 shadow-card' : 'text-ink-500 hover:text-ink-800'}`}>{l}</button>
      ))}
    </div>
  )
}

export function Header() {
  const t = useT()
  const [open, setOpen] = useState(false)
  const link = ({ isActive }: { isActive: boolean }) => `relative inline-flex min-h-tap items-center rounded-lg px-3 text-sm font-semibold transition ${isActive ? 'bg-brand-400 text-ink-800' : 'text-ink-500 hover:bg-ink-50 hover:text-ink-800'}`
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={link}>
              {n.badge && <Box size={16} className="mr-1.5" />}{t(n.label)}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <LangSwitch />
          <Link to="/ustalar" className="btn-ghost">{t("Usta bo'lish")}</Link>
          <Link to="/buyurtma/yangi" className="btn-dark">{t("Buyurtma berish")}</Link>
        </div>
        <button className="grid min-h-tap min-w-tap place-items-center rounded-lg md:hidden" onClick={() => setOpen(!open)} aria-label={t("Menyu")} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t border-ink-100 bg-white px-4 pb-4 md:hidden">
          <div className="pt-3"><LangSwitch /></div>
          <nav className="flex flex-col py-2">
            {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.end} onClick={() => setOpen(false)} className={link}>{t(n.label)}</NavLink>)}
          </nav>
          <Link to="/buyurtma/yangi" onClick={() => setOpen(false)} className="btn-dark w-full">{t("Buyurtma berish")}</Link>
        </div>
      )}
    </header>
  )
}

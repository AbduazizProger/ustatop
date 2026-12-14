import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { cx } from '../lib/format'
import { Icon } from './Icon'
import type { IconName } from './icons'

export function BackButton({ onClick }: { onClick?: () => void }) {
  const navigate = useNavigate()
  // a page opened by direct link has no history to return to
  const back = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'))
  return <button type="button" className="back" onClick={onClick ?? back} aria-label="Orqaga"><Icon name="left" stroke={2.2} /></button>
}

export function PageHead({ small, title, right, back }: { small?: string; title: string; right?: ReactNode; back?: boolean }) {
  return (
    <div className="ph">
      {back && <BackButton />}
      <div>{small && <small>{small}</small>}<h1>{title}</h1></div>
      {right}
    </div>
  )
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (checked: boolean) => void; label: string }) {
  return (
    <span className="tgl">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
      <span />
    </span>
  )
}

export function Note({ icon, tone, className, children }: { icon: IconName; tone?: 'warn' | 'ok'; className?: string; children: ReactNode }) {
  return <div className={cx('note', tone, className)}><Icon name={icon} size={18} /><span>{children}</span></div>
}

/** radio-like card */
export function Option({ on, title, text, extra, onSelect }: { on: boolean; title: string; text?: string; extra?: string; onSelect: () => void }) {
  return (
    <button type="button" className={cx('opt', on && 'on')} aria-pressed={on} onClick={onSelect}>
      <span className="rd" />
      <span><b>{title}</b>{text && <small>{text}</small>}</span>
      <span className="pz">{extra}</span>
    </button>
  )
}

export const FormError = ({ message }: { message: string }) => (message ? <p className="err" role="alert">{message}</p> : null)

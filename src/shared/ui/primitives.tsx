import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { cx, money } from '../lib/format'
import { Icon } from './Icon'

export function useBack() {
  const navigate = useNavigate()
  return () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/'))
}

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const back = useBack()
  return (
    <div className="ph">
      <button type="button" className="back" onClick={back} aria-label="Orqaga"><Icon name="left" size={20} stroke={2.2} /></button>
      <div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>
    </div>
  )
}

export const Empty = ({ title, children }: { title: string; children?: ReactNode }) => (
  <div className="empty"><b>{title}</b>{children}</div>
)

/** selectable card with a radio dot */
export function Option({ selected, onSelect, title, hint, aside }: { selected: boolean; onSelect: () => void; title: ReactNode; hint?: ReactNode; aside?: ReactNode }) {
  return (
    <div
      className={cx('opt', selected && 'on')} role="radio" tabIndex={0} aria-checked={selected} onClick={onSelect}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect() } }}
    >
      <span className="rd" />
      <span><b>{title}</b>{hint && <small>{hint}</small>}</span>
      <span className="pr num">{aside}</span>
    </div>
  )
}

export function Stepper({ value, onChange, min = 1, step = 1 }: { value: number; onChange: (v: number) => void; min?: number; step?: number }) {
  return (
    <div className="stepper">
      <button type="button" onClick={() => onChange(Math.max(min, value - step))} aria-label="Kamaytirish"><Icon name="minus" size={16} stroke={2.2} /></button>
      <input type="number" inputMode="numeric" value={value} aria-label="Miqdor" onChange={(e) => { const v = parseInt(e.target.value, 10); if (!Number.isNaN(v)) onChange(Math.max(1, v)) }} />
      <button type="button" onClick={() => onChange(value + step)} aria-label="Ko‘paytirish"><Icon name="plus" size={16} stroke={2.2} /></button>
    </div>
  )
}

export function Segmented<T extends string>({ options, value, onChange, label }: { options: readonly (readonly [T, string])[]; value: T; onChange: (v: T) => void; label?: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map(([id, text]) => <button type="button" key={id} aria-pressed={value === id} onClick={() => onChange(id)}>{text}</button>)}
    </div>
  )
}

export const Chip = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: ReactNode }) => (
  <button type="button" className={cx('chip', on && 'on')} aria-pressed={on} onClick={onClick}>{children}</button>
)

export const SummaryRow = ({ label, value, total }: { label: ReactNode; value: ReactNode; total?: boolean }) => (
  <div className={total ? 'tot' : undefined}><span>{label}</span><b className="num">{value}</b></div>
)

export const sum = (n: number) => `${money(n)} so‘m`

export function Field({ label, error, children, ...input }: { label: string; error?: string; children?: ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="field">
      <span>{label}</span>
      {children ?? <input className="inp" {...input} />}
      {error && <p className="err">{error}</p>}
    </label>
  )
}

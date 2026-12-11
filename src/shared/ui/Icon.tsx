import { iconPaths, type IconName } from './icons'

export function Icon({ name, size = 20, stroke = 1.8, className }: { name: IconName; size?: number; stroke?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  )
}

export const Star = ({ size = 13 }: { size?: number }) => (
  <svg className="star" width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{iconPaths.star}</svg>
)

export const Stars = ({ value, size = 12 }: { value: number; size?: number }) => (
  <span className="srow">{[1, 2, 3, 4, 5].map((i) => <span key={i} style={{ display: 'inline-flex', opacity: i <= value ? 1 : 0.25 }}><Star size={size} /></span>)}</span>
)

export const BrandMark = ({ size = 34 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="7" fill="#FFC800" />
    <path d="M11 9H37V17H19V20H37V39H11V31H29V28H11Z" fill="#13233F" />
    <path d="M23 8h2.2v10H23zM23 30h2.2v10H23z" fill="#FFC800" />
  </svg>
)

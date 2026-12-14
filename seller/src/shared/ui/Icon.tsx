import { iconPaths, type IconName } from './icons'

export function Icon({ name, size = 22, stroke = 1.8 }: { name: IconName; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  )
}

export const Stars = ({ value, size = 14 }: { value: number; size?: number }) => (
  <span className="stars">
    {[1, 2, 3, 4, 5].map((i) => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" opacity={i <= value ? 1 : 0.25} aria-hidden="true">{iconPaths.star}</svg>
    ))}
  </span>
)

export const Logo = ({ size = 34 }: { size?: number }) => (
  <>
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <rect width="48" height="48" rx="7" fill="#FFC800" />
      <path d="M11 9H37V17H19V20H37V39H11V31H29V28H11Z" fill="#13233F" />
      <path d="M23 8h2.2v10H23zM23 30h2.2v10H23z" fill="#FFC800" />
    </svg>
    <span className="wm">Stroy</span><span className="sl">SELLER</span>
  </>
)

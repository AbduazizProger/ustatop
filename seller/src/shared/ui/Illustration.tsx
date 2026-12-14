import type { ReactNode } from 'react'

const INK = '#13233F'
const Y = '#FFC800'
const line = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round' as const }

export type ArtKind = 'bag' | 'pile' | 'bucket' | 'gkl' | 'prof' | 'lam' | 'rollm' | 'drill'
export interface Art { kind: ArtKind; color?: string }

const drawings: Record<ArtKind, (color: string) => ReactNode> = {
  bag: (c) => <>
    <path d="M33 24h54l6 76a5 5 0 0 1-5 5H32a5 5 0 0 1-5-5z" fill="#ECE8E0" {...line} />
    <path d="M30 37h60" stroke={INK} strokeWidth="2.4" />
    <rect x="39" y="50" width="42" height="26" rx="3" fill={c} {...line} />
    <rect x="45" y="57" width="30" height="4.5" rx="2" fill={INK} />
    <rect x="45" y="66" width="18" height="3" rx="1.5" fill={INK} opacity=".55" />
    <rect x="39" y="86" width="42" height="4" rx="2" fill={INK} opacity=".2" />
  </>,
  pile: (c) => <>
    <path d="M10 100C24 68 44 42 60 42s36 26 50 58z" fill={c} {...line} />
    {[[40, 80], [56, 62], [70, 74], [84, 88], [30, 94], [62, 90]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.8" fill={INK} opacity=".25" />)}
  </>,
  bucket: (c) => <>
    <path d="M33 40C33 12 87 12 87 40" fill="none" stroke={INK} strokeWidth="3" />
    <path d="M28 42 35 99a6 6 0 0 0 6 5h38a6 6 0 0 0 6-5l7-57z" fill="#FAFAF8" {...line} />
    <rect x="25" y="34" width="70" height="10" rx="3" fill="#fff" {...line} />
    <rect x="38" y="56" width="44" height="32" rx="3" fill={c} {...line} />
  </>,
  gkl: () => <>
    <polygon points="14,92 34,24 106,24 86,92" fill="#EEF0F2" {...line} />
    <polygon points="14,92 86,92 86,97 14,97" fill="#D4D8DD" {...line} />
    <rect x="48" y="50" width="26" height="12" rx="2" fill={Y} {...line} />
  </>,
  prof: () => [40, 60, 80].map((y) => (
    <g key={y} stroke={INK} strokeWidth="2">
      <polygon points={`14,${y + 12} 26,${y} 108,${y} 96,${y + 12}`} fill="#C9CED6" />
      <polygon points={`14,${y + 12} 96,${y + 12} 96,${y + 17} 14,${y + 17}`} fill="#9AA3AD" />
    </g>
  )),
  lam: (c) => [34, 51, 68, 85].map((y) => <polygon key={y} points={`16,${y + 15} 28,${y} 108,${y} 96,${y + 15}`} fill={c} stroke={INK} strokeWidth="2" />),
  rollm: (c) => <>
    <rect x="20" y="40" width="68" height="50" fill={c} {...line} />
    <ellipse cx="88" cy="65" rx="11" ry="25" fill={c} {...line} />
    <ellipse cx="88" cy="65" rx="2.4" ry="6" fill="#fff" />
    <rect x="40" y="40" width="10" height="50" fill={Y} />
  </>,
  drill: () => <>
    <path d="M40 60 36 96h24l4-36z" fill={INK} />
    <rect x="32" y="94" width="36" height="12" rx="3" fill="#3B3D40" {...line} />
    <rect x="20" y="36" width="66" height="26" rx="11" fill={Y} {...line} />
    <rect x="86" y="42" width="12" height="14" rx="2" fill="#3B3D40" {...line} />
    <rect x="98" y="47" width="17" height="4" rx="1" fill="#9AA0A6" />
  </>,
}

export function Illustration({ art }: { art: Art }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="110" rx="42" ry="4" fill={INK} opacity=".08" />
      {drawings[art.kind](art.color ?? '#C9CED6')}
    </svg>
  )
}

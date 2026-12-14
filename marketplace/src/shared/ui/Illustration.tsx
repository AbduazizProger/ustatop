import type { ReactNode } from 'react'

const INK = '#13233F'
const YELLOW = '#FFC800'
const OUTLINE = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: 'round' } as const
const range = (n: number) => Array.from({ length: n }, (_, i) => i)

type Draw = (color: string) => ReactNode

const line = (x: number, y: number, color: string, dash?: string) => <path d={`M${x} ${y + 6}v22`} stroke={color} strokeWidth="4" strokeLinecap="round" strokeDasharray={dash} />

const board: Draw = () => {
  let seed = 7
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
  const chips = ['#C89B5E', '#E9C997', '#BE8E52', '#E0BA82']
  return (
    <>
      <polygon points="104,30 112,36 112,102 24,102 16,96 104,96" fill="#B68649" {...OUTLINE} />
      <rect x="16" y="30" width="88" height="66" rx="1.5" fill="#D9B27B" {...OUTLINE} />
      {range(30).map((i) => {
        const x = 24 + rnd() * 66, y = 36 + rnd() * 52, w = 7 + rnd() * 9, a = Math.round(rnd() * 180)
        return <rect key={i} x={x} y={y} width={w} height="3.2" rx="1" fill={chips[i % 4]} transform={`rotate(${a} ${x + w / 2} ${y + 1.6})`} />
      })}
    </>
  )
}

const tiles = (white: boolean) => {
  const fills = ['#B7BCC2', '#CBCFD3', '#C1C5CA', '#D2D5D8', '#B9BEC3', '#C7CBCF', '#CED1D5', '#BCC1C6', '#C4C8CC']
  return range(9).map((n) => {
    const i = Math.floor(n / 3), j = n % 3, x = 21 + i * 27, y = 22 + j * 27
    return (
      <g key={n}>
        <rect x={x} y={y} width="25" height="25" rx="1.5" fill={white ? '#F5F7FA' : fills[n]} stroke={INK} strokeWidth="2" />
        {white ? (
          <>
            <path d={`M${x + 5} ${y + 15}l10-10`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            <path d={`M${x + 5} ${y + 15}l10-10`} stroke="#C9D6E6" strokeWidth="1.2" strokeLinecap="round" />
          </>
        ) : <circle cx={x + 7 + ((i + j) % 3) * 4} cy={y + 8 + (j % 2) * 7} r="1" fill={INK} opacity=".18" />}
      </g>
    )
  })
}

const blocks = (grey: boolean) => (
  <>
    <polygon points="20,50 40,32 104,32 84,50" fill={grey ? '#C9CBCE' : '#F4F3EF'} {...OUTLINE} />
    <polygon points="84,50 104,32 104,76 84,94" fill={grey ? '#9EA2A7' : '#CDCAC1'} {...OUTLINE} />
    <rect x="20" y="50" width="64" height="44" fill={grey ? '#B5B8BC' : '#E2E0D8'} {...OUTLINE} />
    {grey
      ? ['34,46 42,38 58,38 50,46', '58,46 66,38 82,38 74,46'].map((p) => <polygon key={p} points={p} fill="#5E636A" />)
      : [[30, 62], [44, 58], [58, 70], [70, 60], [36, 80], [52, 84], [74, 82], [64, 76]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill={INK} opacity=".22" />)}
  </>
)

const drawings: Record<string, Draw> = {
  bag: (c) => (
    <>
      <path d="M33 24h54l6 76a5 5 0 0 1-5 5H32a5 5 0 0 1-5-5z" fill="#ECE8E0" {...OUTLINE} />
      <path d="M30 37h60" stroke={INK} strokeWidth="2.4" />
      <path d="M40 25l-2 11M52 25l-1 11M64 25v11M76 25l1 11" stroke={INK} strokeWidth="1.2" opacity=".35" />
      <rect x="39" y="50" width="42" height="26" rx="3" fill={c} {...OUTLINE} />
      <rect x="45" y="57" width="30" height="4.5" rx="2" fill={INK} />
      <rect x="45" y="66" width="18" height="3" rx="1.5" fill={INK} opacity=".55" />
      <rect x="39" y="86" width="42" height="4" rx="2" fill={INK} opacity=".2" />
      <rect x="39" y="94" width="26" height="4" rx="2" fill={INK} opacity=".2" />
    </>
  ),
  pile: (c) => (
    <>
      <path d="M10 100C24 68 44 42 60 42s36 26 50 58z" fill={c} {...OUTLINE} />
      {[[40, 80], [56, 62], [70, 74], [84, 88], [30, 94], [62, 90], [50, 78], [76, 60]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={1.4 + (i % 3) * 0.6} fill={INK} opacity=".25" />)}
    </>
  ),
  brick: () => [36, 54, 72, 90].flatMap((y, i) => (i % 2 ? [[14, 13], [30, 29], [62, 29], [94, 11]] : [[14, 29], [46, 29], [78, 27]]).map(([x, w]) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={w} height="15" rx="1.5" fill="#C4623A" stroke={INK} strokeWidth="2" />
      <rect x={x + 3} y={y + 3} width={Math.max(2, w - 6)} height="2" rx="1" fill="#fff" opacity=".2" />
    </g>
  ))),
  block: () => blocks(false),
  blockg: () => blocks(true),
  bucket: (c) => (
    <>
      <path d="M33 40C33 12 87 12 87 40" fill="none" stroke={INK} strokeWidth="3" />
      <path d="M28 42 35 99a6 6 0 0 0 6 5h38a6 6 0 0 0 6-5l7-57z" fill="#FAFAF8" {...OUTLINE} />
      <rect x="25" y="34" width="70" height="10" rx="3" fill="#fff" {...OUTLINE} />
      <rect x="38" y="56" width="44" height="32" rx="3" fill={c} {...OUTLINE} />
      <path d="M60 62c-5 7-7 9.5-7 12.5a7 7 0 0 0 14 0c0-3-2-5.5-7-12.5z" fill="#fff" {...OUTLINE} />
    </>
  ),
  tile: () => tiles(false),
  tilew: () => tiles(true),
  faucet: () => (
    <>
      <rect x="38" y="94" width="44" height="10" rx="3" fill="#CDD3DA" {...OUTLINE} />
      <rect x="52" y="48" width="16" height="48" rx="5" fill="#E3E7EC" {...OUTLINE} />
      <path d="M60 52C60 26 96 24 96 48v10" fill="none" stroke={INK} strokeWidth="12.5" strokeLinecap="round" />
      <path d="M60 52C60 26 96 24 96 48v10" fill="none" stroke="#E3E7EC" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M57 42 31 31" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <circle cx="96" cy="72" r="3.2" fill="#4F8FD6" />
      <circle cx="96" cy="83" r="2.2" fill="#4F8FD6" opacity=".6" />
    </>
  ),
  cable: () => (
    <>
      <path d="M88 74c11 6 15 18 17 28" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
      <path d="M88 74c11 6 15 18 17 28" fill="none" stroke="#F2F2F0" strokeWidth="3" strokeLinecap="round" />
      <circle cx="105" cy="104" r="3.6" fill="#C77B3B" stroke={INK} strokeWidth="1.6" />
      <circle cx="56" cy="62" r="36" fill="#F2F2F0" {...OUTLINE} />
      {[30, 24].map((r) => <circle key={r} cx="56" cy="62" r={r} fill="none" stroke={INK} strokeWidth="1.4" opacity=".3" />)}
      <circle cx="56" cy="62" r="17" fill={YELLOW} {...OUTLINE} />
      <circle cx="56" cy="62" r="6" fill="#fff" {...OUTLINE} />
    </>
  ),
  drill: () => (
    <>
      <path d="M40 60 36 96h24l4-36z" fill={INK} />
      <rect x="32" y="94" width="36" height="12" rx="3" fill="#3B3D40" {...OUTLINE} />
      <rect x="20" y="36" width="66" height="26" rx="11" fill={YELLOW} {...OUTLINE} />
      <path d="M32 44v10M38 44v10M44 44v10" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <rect x="86" y="42" width="12" height="14" rx="2" fill="#3B3D40" {...OUTLINE} />
      <rect x="98" y="47" width="17" height="4" rx="1" fill="#9AA0A6" stroke={INK} strokeWidth="1.4" />
    </>
  ),
  rebar: () => (
    <>
      {range(5).map((i) => {
        const p = { x1: 16 + i * 15, y1: 102, x2: 48 + i * 15, y2: 20 }
        return (
          <g key={i}>
            <line {...p} stroke={INK} strokeWidth="9" strokeLinecap="round" />
            <line {...p} stroke="#7D8288" strokeWidth="5.5" strokeLinecap="round" />
            <line {...p} stroke="#5A5E63" strokeWidth="5.5" strokeDasharray="1.6 4.4" />
          </g>
        )
      })}
      <path d="M22 72 104 50" stroke={YELLOW} strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  roll: () => (
    <>
      {range(3).map((i) => {
        const y = 40 + i * 20
        return (
          <g key={i}>
            <rect x="18" y={y} width="84" height="18" rx="2" fill="#E8C86E" stroke={INK} strokeWidth="2" />
            <path d={`M22 ${y + 9} q5 -5 10 0${' t10 0'.repeat(7)}`} fill="none" stroke="#B8963C" strokeWidth="1.4" />
          </g>
        )
      })}
      <rect x="52" y="36" width="16" height="66" fill="#fff" opacity=".92" stroke={INK} strokeWidth="2" />
      <rect x="55" y="62" width="10" height="14" fill={YELLOW} />
    </>
  ),
  rollm: (c) => (
    <>
      <rect x="20" y="40" width="68" height="50" fill={c} {...OUTLINE} />
      <ellipse cx="88" cy="65" rx="11" ry="25" fill={c} {...OUTLINE} />
      <ellipse cx="88" cy="65" rx="6" ry="14" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".6" />
      <ellipse cx="88" cy="65" rx="2.4" ry="6" fill="#fff" />
      <rect x="40" y="40" width="10" height="50" fill={YELLOW} opacity=".95" />
    </>
  ),
  board,
  wood: () => range(9).map((n) => {
    const r = Math.floor(n / 3), q = n % 3, x = 20 + q * 27, y = 34 + r * 22, cx = x + 13 + (q % 2 ? 3 : -3)
    return (
      <g key={n}>
        <rect x={x} y={y} width="26" height="20" rx="2" fill="#DDB680" stroke={INK} strokeWidth="2" />
        <ellipse cx={cx} cy={y + 10} rx="6" ry="4" fill="none" stroke="#B5844A" strokeWidth="1.4" />
        <ellipse cx={cx} cy={y + 10} rx="2" ry="1.4" fill="#B5844A" />
      </g>
    )
  }),
  roof: (c) => (
    <>
      <polygon points="12,88 44,28 108,28 76,88" fill={c} {...OUTLINE} />
      {range(6).map((i) => <path key={i} d={`M${12 + ((i + 1) / 7) * 64} 88 L${44 + ((i + 1) / 7) * 64} 28`} stroke="#000" strokeOpacity=".22" strokeWidth="2.4" />)}
      <path d="M28 58h64M20 73h64M36 43h64" stroke="#fff" strokeOpacity=".22" strokeWidth="2" />
      <polygon points="12,88 76,88 76,93 12,93" fill={c} {...OUTLINE} />
    </>
  ),
  screws: () => (
    <>
      <rect x="28" y="52" width="64" height="46" rx="3" fill="#ECE8E0" {...OUTLINE} />
      <rect x="40" y="64" width="40" height="18" rx="2" fill={YELLOW} {...OUTLINE} />
      {[[42, 24], [60, 20], [78, 26]].map(([x, y]) => (
        <g key={x}>
          {line(x, y, '#7D8288')}
          {line(x, y, '#5A5E63', '1.4 2.6')}
          <rect x={x - 6} y={y} width="12" height="6" rx="2" fill="#9AA0A6" stroke={INK} strokeWidth="1.6" />
        </g>
      ))}
    </>
  ),
  slab: () => (
    <>
      <polygon points="14,56 34,38 114,38 94,56" fill="#DAD7CF" {...OUTLINE} />
      <polygon points="94,56 114,38 114,64 94,82" fill="#B9B5AB" {...OUTLINE} />
      <rect x="14" y="56" width="80" height="26" fill="#CFCCC4" {...OUTLINE} />
      {range(5).map((i) => <circle key={i} cx={23 + i * 15.5} cy="69" r="5.2" fill="#6B6F75" stroke={INK} strokeWidth="1.6" />)}
    </>
  ),
  lam: (c) => range(4).map((i) => {
    const y = 34 + i * 17, off = (i % 2) * 22
    return (
      <g key={i}>
        <polygon points={`16,${y + 15} 28,${y} 108,${y} 96,${y + 15}`} fill={c} stroke={INK} strokeWidth="2" />
        <path d={`M${50 + off} ${y}l-12 15M${70 + off} ${y}l-12 15`} stroke={INK} strokeWidth="1.4" opacity=".55" />
        <path d={`M34 ${y + 7}h50`} stroke="#fff" strokeOpacity=".25" strokeWidth="1.4" />
      </g>
    )
  }),
  window: () => (
    <>
      <rect x="26" y="20" width="68" height="84" rx="2" fill="#fff" {...OUTLINE} />
      {[32, 62].map((x) => <rect key={x} x={x} y="26" width="26" height="72" fill="#D6E8F5" stroke={INK} strokeWidth="2" />)}
      <path d="M36 40l12-10M66 50l16-14" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      <rect x="64" y="56" width="3.5" height="13" rx="1.5" fill={INK} />
      <rect x="20" y="104" width="80" height="6" rx="1.5" fill="#E9ECEF" {...OUTLINE} />
    </>
  ),
  gkl: () => (
    <>
      <polygon points="14,92 34,24 106,24 86,92" fill="#EEF0F2" {...OUTLINE} />
      <polygon points="14,92 86,92 86,97 14,97" fill="#D4D8DD" {...OUTLINE} />
      <path d="M38 30h50M30 58h52M22 84h52" stroke={INK} strokeOpacity=".12" strokeWidth="2" />
      <rect x="48" y="50" width="26" height="12" rx="2" fill={YELLOW} {...OUTLINE} />
    </>
  ),
  prof: () => range(3).map((i) => {
    const y = 40 + i * 20
    return (
      <g key={i}>
        <polygon points={`14,${y + 12} 26,${y} 108,${y} 96,${y + 12}`} fill="#C9CED6" stroke={INK} strokeWidth="2" />
        <polygon points={`14,${y + 12} 96,${y + 12} 96,${y + 17} 14,${y + 17}`} fill="#9AA3AD" stroke={INK} strokeWidth="2" />
        <path d={`M30 ${y + 6}h66`} stroke="#fff" strokeOpacity=".5" strokeWidth="1.6" />
      </g>
    )
  }),
  door: (c) => (
    <>
      <rect x="34" y="12" width="52" height="94" rx="2" fill={c} {...OUTLINE} />
      <rect x="42" y="22" width="36" height="32" rx="1.5" fill="none" stroke={INK} strokeWidth="1.6" opacity=".45" />
      <rect x="42" y="62" width="36" height="34" rx="1.5" fill="none" stroke={INK} strokeWidth="1.6" opacity=".45" />
      <rect x="74" y="56" width="10" height="4" rx="2" fill={YELLOW} stroke={INK} strokeWidth="1.4" />
    </>
  ),
}

/** product artwork; `art` is "<drawing>" or "<drawing>:<colour>" */
export function Illustration({ art, className }: { art: string; className?: string }) {
  const [kind, color] = art.split(':')
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden="true">
      <ellipse cx="60" cy="110" rx="42" ry="4" fill={INK} opacity=".08" />
      {drawings[kind]?.(color)}
    </svg>
  )
}

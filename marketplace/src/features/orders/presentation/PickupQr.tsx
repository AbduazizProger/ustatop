const SIZE = 21
const CELL = 6

/** placeholder code pattern drawn from the pickup code; a real QR comes with the backend */
export function PickupQr({ code }: { code: string }) {
  let hash = 7
  for (const c of code) hash = (hash * 31 + c.charCodeAt(0)) % 233280
  const random = () => (hash = (hash * 9301 + 49297) % 233280) / 233280

  const cells: string[] = []
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const left = x < 7
      const top = y < 7
      const finder = (left || x >= SIZE - 7) && (top || y >= SIZE - 7) && !(x >= SIZE - 7 && y >= SIZE - 7)
      const fx = left ? x : x - (SIZE - 7)
      const fy = top ? y : y - (SIZE - 7)
      const on = finder ? fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) : random() > 0.52
      if (on) cells.push(`M${x * CELL} ${y * CELL}h${CELL}v${CELL}h-${CELL}z`)
    }
  }
  return (
    <svg viewBox={`0 0 ${SIZE * CELL} ${SIZE * CELL}`} width="140" height="140" fill="#13233F" role="img" aria-label="Olib ketish QR kodi">
      <path d={cells.join('')} />
    </svg>
  )
}

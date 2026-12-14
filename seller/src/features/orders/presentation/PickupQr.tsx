/** placeholder QR drawn from the code; a real one will come from the backend */
export function PickupQr({ seed }: { seed: string }) {
  let h = 7
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) % 233280
  const random = () => (h = (h * 9301 + 49297) % 233280) / 233280
  const n = 21
  const size = 6
  const cells = []
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const fx = x < 7 ? x : x - (n - 7)
      const fy = y < 7 ? y : y - (n - 7)
      const finder = (x < 7 || x >= n - 7) && (y < 7 || y >= n - 7) && !(x >= n - 7 && y >= n - 7)
      const filled = finder ? fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4) : random() > 0.52
      if (filled) cells.push(<rect key={`${x}-${y}`} x={x * size} y={y * size} width={size} height={size} />)
    }
  }
  return <svg viewBox={`0 0 ${n * size} ${n * size}`} width="130" height="130" fill="#13233F" role="img" aria-label="Topshirish QR kodi">{cells}</svg>
}

import * as THREE from 'three'
import type { FloorType } from '../domain/types'

function shade(hex: string, amt: number) {
  const c = new THREE.Color(hex)
  const hsl = { h: 0, s: 0, l: 0 }
  c.getHSL(hsl)
  c.setHSL(hsl.h, hsl.s, Math.min(1, Math.max(0, hsl.l + amt)))
  return '#' + c.getHexString()
}

/** procedural floor texture; one canvas tile covers `tileM` metres */
export function makeFloorTexture(type: FloorType, color: string, w: number, d: number): THREE.CanvasTexture {
  const S = 512
  const cv = document.createElement('canvas')
  cv.width = cv.height = S
  const g = cv.getContext('2d')!
  g.fillStyle = color
  g.fillRect(0, 0, S, S)
  let seed = 7
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
  let tileM = 1

  if (type === 'parquet' || type === 'laminate') {
    const rows = type === 'parquet' ? 8 : 6
    const plankLen = type === 'parquet' ? S / 2 : S
    const h = S / rows
    for (let r = 0; r < rows; r++) {
      const off = type === 'parquet' ? (r % 2) * (plankLen / 2) : (r % 3) * (S / 3)
      for (let x = -off; x < S; x += plankLen) {
        g.fillStyle = shade(color, (rnd() - 0.5) * 0.09)
        g.fillRect(x, r * h, plankLen, h)
        g.strokeStyle = 'rgba(0,0,0,.28)'
        g.lineWidth = 2
        g.strokeRect(x, r * h, plankLen, h)
        g.strokeStyle = 'rgba(255,255,255,.06)'
        for (let k = 0; k < 4; k++) { g.beginPath(); const y = r * h + rnd() * h; g.moveTo(x, y); g.lineTo(x + plankLen, y + (rnd() - 0.5) * 3); g.stroke() }
      }
    }
    tileM = 1.2
  } else if (type === 'tile') {
    const n = 4
    const t = S / n
    g.fillStyle = shade(color, -0.12)
    g.fillRect(0, 0, S, S)
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      g.fillStyle = shade(color, (rnd() - 0.5) * 0.03)
      g.fillRect(i * t + 3, j * t + 3, t - 6, t - 6)
    }
    tileM = 1.2
  } else {
    const img = g.getImageData(0, 0, S, S)
    for (let i = 0; i < img.data.length; i += 4) {
      const n = (rnd() - 0.5) * 22
      img.data[i] += n; img.data[i + 1] += n; img.data[i + 2] += n
    }
    g.putImageData(img, 0, 0)
    for (let k = 0; k < 40; k++) {
      g.fillStyle = `rgba(0,0,0,${rnd() * 0.05})`
      g.beginPath(); g.arc(rnd() * S, rnd() * S, 10 + rnd() * 60, 0, 7); g.fill()
    }
    tileM = 2
  }
  const tex = new THREE.CanvasTexture(cv)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(w / tileM, d / tileM)
  tex.anisotropy = 8
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

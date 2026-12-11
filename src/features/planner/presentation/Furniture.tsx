import { useMemo } from 'react'
import * as THREE from 'three'
import { catalog } from '../domain/catalog'
import type { Palette } from '../domain/styles'

type V3 = [number, number, number]

interface BProps { p?: V3; s: V3; c: string; r?: number; rough?: number; metal?: number; opacity?: number; emissive?: string }
const B = ({ p = [0, 0, 0], s, c, r = 0, rough = 0.75, metal = 0, opacity, emissive }: BProps) => (
  <mesh position={p} rotation={[0, r, 0]} castShadow receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={rough} metalness={metal} transparent={opacity !== undefined} opacity={opacity ?? 1} emissive={emissive ?? '#000'} />
  </mesh>
)

interface CProps { p?: V3; r: number; h: number; c: string; rx?: number; rz?: number; top?: number; rough?: number; metal?: number; emissive?: string }
const Cyl = ({ p = [0, 0, 0], r, h, c, rx = 0, rz = 0, top, rough = 0.7, metal = 0, emissive }: CProps) => (
  <mesh position={p} rotation={[rx, 0, rz]} castShadow receiveShadow>
    <cylinderGeometry args={[top ?? r, r, h, 24]} />
    <meshStandardMaterial color={c} roughness={rough} metalness={metal} emissive={emissive ?? '#000'} />
  </mesh>
)

const Ball = ({ p, r, c, sy = 1 }: { p: V3; r: number; c: string; sy?: number }) => (
  <mesh position={p} scale={[1, sy, 1]} castShadow>
    <sphereGeometry args={[r, 16, 12]} />
    <meshStandardMaterial color={c} roughness={0.85} />
  </mesh>
)

const shade = (hex: string, amt: number) => {
  const c = new THREE.Color(hex)
  const o = { h: 0, s: 0, l: 0 }
  c.getHSL(o)
  c.setHSL(o.h, o.s, Math.min(1, Math.max(0, o.l + amt)))
  return '#' + c.getHexString()
}

interface MP { s: V3; pal: Palette; main?: string }

function Bed({ s, pal, main }: MP) {
  const [w, , d] = s
  const fab = main ?? pal.fabric
  const single = w < 1.2
  const pw = single ? 0.5 : 0.55
  return (
    <group>
      <B p={[0, 0.2, 0]} s={[w, 0.25, d]} c={pal.wood} />
      <B p={[0, 0.42, 0.05]} s={[w - 0.1, 0.2, d - 0.15]} c={pal.light} rough={0.9} />
      <B p={[0, 0.45, -d / 2 + 0.05]} s={[w, 0.7, 0.1]} c={fab} />
      {single ? <B p={[0, 0.58, -d / 2 + 0.4]} s={[pw, 0.12, 0.35]} c="#fff" /> : (<>
        <B p={[-w * 0.24, 0.58, -d / 2 + 0.4]} s={[pw, 0.12, 0.35]} c="#fff" />
        <B p={[w * 0.24, 0.58, -d / 2 + 0.4]} s={[pw, 0.12, 0.35]} c="#fff" />
      </>)}
      <B p={[0, 0.55, 0.3]} s={[w - 0.06, 0.06, d * 0.58]} c={pal.accent} rough={0.95} />
    </group>
  )
}

function Nightstand({ s, pal }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={pal.wood} />
      <B p={[0, h * 0.7, d / 2 + 0.002]} s={[w - 0.06, 0.18, 0.01]} c={shade(pal.wood, -0.08)} />
      <B p={[0, h * 0.3, d / 2 + 0.002]} s={[w - 0.06, 0.18, 0.01]} c={shade(pal.wood, -0.08)} />
      <Cyl p={[0, h + 0.1, 0]} r={0.05} h={0.2} c={pal.dark} />
      <Cyl p={[0, h + 0.28, 0]} r={0.15} top={0.09} h={0.16} c="#FFF2D0" emissive="#ffb84d" rough={0.9} />
    </group>
  )
}

function Wardrobe({ s, pal, main }: MP) {
  const [w, h, d] = s
  const doors = w > 1.4 ? 3 : 2
  const dw = (w - 0.06) / doors
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={main ?? pal.wood} />
      {Array.from({ length: doors }).map((_, i) => {
        const x = -w / 2 + 0.03 + dw * (i + 0.5)
        return (
          <group key={i}>
            <B p={[x, h / 2, d / 2 + 0.005]} s={[dw - 0.012, h - 0.1, 0.014]} c={shade(main ?? pal.wood, 0.05)} />
            <B p={[x + (i % 2 ? -1 : 1) * (dw / 2 - 0.07), h / 2, d / 2 + 0.025]} s={[0.02, 0.35, 0.02]} c={pal.dark} metal={0.6} />
          </group>
        )
      })}
    </group>
  )
}

function Dresser({ s, pal }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={pal.wood} />
      <B p={[0, h + 0.015, 0]} s={[w + 0.03, 0.03, d + 0.03]} c={shade(pal.wood, -0.06)} />
      {[0.2, 0.45, 0.7].map((y) => (
        <group key={y}>
          <B p={[0, y, d / 2 + 0.004]} s={[w - 0.08, 0.2, 0.012]} c={shade(pal.wood, 0.05)} />
          <B p={[0, y, d / 2 + 0.02]} s={[0.12, 0.02, 0.02]} c={pal.dark} metal={0.6} />
        </group>
      ))}
    </group>
  )
}

function Desk({ s, pal, main }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h - 0.02, 0]} s={[w, 0.04, d]} c={main ?? pal.wood} />
      <B p={[-w / 2 + 0.03, h / 2 - 0.02, 0]} s={[0.04, h - 0.04, d - 0.06]} c={pal.dark} />
      <B p={[w / 2 - 0.2, h / 2 - 0.02, 0]} s={[0.36, h - 0.04, d - 0.06]} c={shade(main ?? pal.wood, -0.05)} />
      <B p={[-w * 0.2, h + 0.17, -d * 0.2]} s={[0.55, 0.32, 0.03]} c="#14161a" rough={0.3} emissive="#0b1e33" />
      <B p={[-w * 0.2, h + 0.01, -d * 0.2]} s={[0.18, 0.02, 0.12]} c={pal.dark} />
      <B p={[-w * 0.2, h + 0.0, d * 0.12]} s={[0.4, 0.015, 0.14]} c={pal.dark} />
    </group>
  )
}

function Chair({ s, pal, main }: MP) {
  const [w] = s
  return (
    <group>
      <Cyl p={[0, 0.04, 0]} r={w / 2 - 0.03} h={0.04} c={pal.dark} />
      <Cyl p={[0, 0.26, 0]} r={0.03} h={0.4} c={pal.dark} metal={0.5} />
      <B p={[0, 0.5, 0.02]} s={[w - 0.05, 0.08, w - 0.05]} c={main ?? pal.accent} />
      <B p={[0, 0.78, -w / 2 + 0.03]} s={[w - 0.08, 0.5, 0.06]} c={main ?? pal.accent} />
    </group>
  )
}

function Sofa({ s, pal, main }: MP) {
  const [w, , d] = s
  const fab = main ?? pal.fabric
  return (
    <group>
      <B p={[0, 0.1, 0]} s={[w - 0.1, 0.06, d - 0.1]} c={pal.dark} />
      <B p={[0, 0.32, 0.05]} s={[w, 0.34, d - 0.1]} c={fab} rough={0.95} />
      <B p={[0, 0.62, -d / 2 + 0.14]} s={[w, 0.46, 0.26]} c={fab} rough={0.95} />
      <B p={[-w / 2 + 0.11, 0.5, 0.02]} s={[0.22, 0.46, d - 0.05]} c={shade(fab, -0.05)} rough={0.95} />
      <B p={[w / 2 - 0.11, 0.5, 0.02]} s={[0.22, 0.46, d - 0.05]} c={shade(fab, -0.05)} rough={0.95} />
      <B p={[-(w - 0.44) / 4, 0.54, 0.1]} s={[(w - 0.44) / 2 - 0.02, 0.14, d - 0.34]} c={shade(fab, 0.04)} rough={0.95} />
      <B p={[(w - 0.44) / 4, 0.54, 0.1]} s={[(w - 0.44) / 2 - 0.02, 0.14, d - 0.34]} c={shade(fab, 0.04)} rough={0.95} />
      <B p={[-0.6, 0.72, -0.1]} s={[0.4, 0.38, 0.12]} c={pal.accent} r={0.25} />
      <B p={[0.6, 0.72, -0.1]} s={[0.4, 0.38, 0.12]} c={pal.light} r={-0.2} />
    </group>
  )
}

function Armchair({ s, pal, main }: MP) {
  const [w, , d] = s
  const fab = main ?? pal.accent
  return (
    <group>
      <B p={[0, 0.12, 0]} s={[w - 0.1, 0.06, d - 0.1]} c={pal.dark} />
      <B p={[0, 0.3, 0.04]} s={[w, 0.3, d - 0.08]} c={fab} rough={0.95} />
      <B p={[0, 0.62, -d / 2 + 0.12]} s={[w, 0.5, 0.2]} c={fab} rough={0.95} />
      <B p={[-w / 2 + 0.08, 0.5, 0.04]} s={[0.16, 0.34, d - 0.1]} c={shade(fab, -0.05)} rough={0.95} />
      <B p={[w / 2 - 0.08, 0.5, 0.04]} s={[0.16, 0.34, d - 0.1]} c={shade(fab, -0.05)} rough={0.95} />
    </group>
  )
}

function CoffeeTable({ s, pal, main }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h - 0.02, 0]} s={[w, 0.04, d]} c={main ?? pal.wood} />
      <B p={[0, 0.12, 0]} s={[w - 0.14, 0.03, d - 0.14]} c={pal.dark} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => <B key={`${x}${z}`} p={[x * (w / 2 - 0.05), h / 2 - 0.02, z * (d / 2 - 0.05)]} s={[0.04, h - 0.04, 0.04]} c={pal.dark} metal={0.6} />)}
      <Cyl p={[0.2, h + 0.06, 0]} r={0.07} top={0.05} h={0.12} c={pal.light} />
    </group>
  )
}

function TvStand({ s, pal, main }: MP) {
  const [w, , d] = s
  const sh = 0.48
  return (
    <group>
      <B p={[0, sh / 2, 0]} s={[w, sh, d]} c={main ?? pal.wood} />
      {[-1, 1].map((k) => <B key={k} p={[k * w * 0.25, sh / 2, d / 2 + 0.004]} s={[w / 2 - 0.05, sh - 0.08, 0.012]} c={shade(main ?? pal.wood, 0.05)} />)}
      <B p={[0, sh + 0.04, 0]} s={[0.4, 0.04, 0.2]} c={pal.dark} />
      <B p={[0, sh + 0.42, 0]} s={[1.2, 0.68, 0.04]} c="#0c0e12" rough={0.2} metal={0.3} emissive="#0a1a2c" />
    </group>
  )
}

function Bookshelf({ s, pal, main }: MP) {
  const [w, h, d] = s
  const books = useMemo(() => {
    let seed = 3
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const cols = [pal.accent, pal.fabric, pal.dark, pal.light, '#B2502F', '#4F7A66']
    const out: { x: number; y: number; w: number; h: number; c: string }[] = []
    for (let r = 0; r < 4; r++) {
      let x = -w / 2 + 0.06
      while (x < w / 2 - 0.1) {
        const bw = 0.03 + rnd() * 0.035
        const bh = 0.22 + rnd() * 0.12
        if (rnd() > 0.2) out.push({ x: x + bw / 2, y: 0.12 + r * 0.45 + bh / 2, w: bw, h: bh, c: cols[Math.floor(rnd() * cols.length)] })
        x += bw + 0.005
        if (rnd() > 0.85) x += 0.1
      }
    }
    return out
  }, [w, pal])
  const c = main ?? pal.wood
  return (
    <group>
      <B p={[-w / 2 + 0.015, h / 2, 0]} s={[0.03, h, d]} c={c} />
      <B p={[w / 2 - 0.015, h / 2, 0]} s={[0.03, h, d]} c={c} />
      <B p={[0, h / 2, -d / 2 + 0.01]} s={[w, h, 0.02]} c={shade(c, -0.06)} />
      {[0.06, 0.45 + 0.06, 0.9 + 0.06, 1.35 + 0.06, h - 0.015].map((y) => <B key={y} p={[0, y, 0]} s={[w, 0.03, d]} c={c} />)}
      {books.map((b, i) => <B key={i} p={[b.x, b.y, 0]} s={[b.w, b.h, d - 0.1]} c={b.c} />)}
    </group>
  )
}

function Rug({ s, pal, main }: MP) {
  const [w, , d] = s
  const c = main ?? pal.accent
  return (
    <group>
      <mesh position={[0, 0.011, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[w, d]} />
        <meshStandardMaterial color={c} roughness={1} />
      </mesh>
      <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[w - 0.2, d - 0.2]} />
        <meshStandardMaterial color={shade(c, 0.12)} roughness={1} />
      </mesh>
    </group>
  )
}

function Plant({ pal }: MP) {
  return (
    <group>
      <Cyl p={[0, 0.17, 0]} r={0.17} top={0.13} h={0.34} c={pal.light} />
      <Cyl p={[0, 0.34, 0]} r={0.12} h={0.02} c="#3b2a1c" />
      <Cyl p={[0, 0.55, 0]} r={0.015} h={0.4} c="#4a6b3a" />
      <Ball p={[0, 0.85, 0]} r={0.22} c="#4F7A47" sy={1.2} />
      <Ball p={[0.12, 0.68, 0.06]} r={0.16} c="#5E8B54" />
      <Ball p={[-0.12, 0.72, -0.05]} r={0.15} c="#3F6A3C" />
      <Ball p={[0.02, 1.05, 0.03]} r={0.13} c="#6A9A5E" />
    </group>
  )
}

function FloorLamp({ pal }: MP) {
  return (
    <group>
      <Cyl p={[0, 0.02, 0]} r={0.14} h={0.04} c={pal.dark} metal={0.5} />
      <Cyl p={[0, 0.8, 0]} r={0.012} h={1.5} c={pal.dark} metal={0.6} />
      <Cyl p={[0, 1.5, 0]} r={0.17} top={0.1} h={0.25} c="#FFF2D0" emissive="#ffb84d" rough={0.9} />
    </group>
  )
}

function Toybox({ s, pal }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#E9B949" />
      <B p={[0, h + 0.015, 0]} s={[w + 0.02, 0.03, d + 0.02]} c={pal.accent} />
      <B p={[0, h * 0.5, d / 2 + 0.003]} s={[w - 0.1, 0.12, 0.01]} c="#fff" />
      <Ball p={[0.15, h + 0.12, 0]} r={0.1} c="#D9534F" />
    </group>
  )
}

function Fridge({ s }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#E3E6E8" rough={0.35} metal={0.3} />
      <B p={[0, 1.18, d / 2 + 0.002]} s={[w - 0.02, 0.01, 0.006]} c="#8d9399" />
      <B p={[-w / 2 + 0.07, 1.42, d / 2 + 0.03]} s={[0.025, 0.4, 0.03]} c="#9aa0a6" metal={0.8} />
      <B p={[-w / 2 + 0.07, 0.75, d / 2 + 0.03]} s={[0.025, 0.5, 0.03]} c="#9aa0a6" metal={0.8} />
    </group>
  )
}

function BaseCabinet({ s, pal, sink, stove }: MP & { sink?: boolean; stove?: boolean }) {
  const [w, h, d] = s
  const body = stove ? '#D8DBDD' : pal.light
  return (
    <group>
      <B p={[0, (h - 0.04) / 2, 0]} s={[w, h - 0.04, d]} c={body} rough={stove ? 0.35 : 0.6} />
      <B p={[0, h - 0.02, 0.01]} s={[w + 0.01, 0.04, d + 0.03]} c={stove ? '#2a2d33' : pal.dark} rough={0.4} />
      {!stove && <B p={[0, h / 2 - 0.02, d / 2 + 0.005]} s={[w - 0.04, h - 0.14, 0.014]} c={pal.wood} />}
      {!stove && <B p={[0, h - 0.14, d / 2 + 0.03]} s={[0.2, 0.02, 0.02]} c="#b8bcc2" metal={0.8} />}
      {sink && (<>
        <B p={[0, h + 0.002, 0.02]} s={[0.5, 0.01, 0.36]} c="#9aa3ab" metal={0.8} rough={0.3} />
        <Cyl p={[0, h + 0.14, -d / 2 + 0.08]} r={0.015} h={0.28} c="#b8bcc2" metal={0.9} />
        <B p={[0, h + 0.27, -d / 2 + 0.15]} s={[0.025, 0.025, 0.14]} c="#b8bcc2" metal={0.9} />
      </>)}
      {stove && (<>
        {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => <Cyl key={`${x}${z}`} p={[x * 0.14, h + 0.012, z * 0.13]} r={x < 0 ? 0.075 : 0.06} h={0.014} c="#111" />)}
        <B p={[0, h / 2 - 0.1, d / 2 + 0.004]} s={[w - 0.08, 0.5, 0.012]} c="#1b1d21" rough={0.2} metal={0.4} />
        <B p={[0, h - 0.12, d / 2 + 0.03]} s={[0.4, 0.02, 0.02]} c="#b8bcc2" metal={0.8} />
      </>)}
    </group>
  )
}

function UpperCabinet({ s, pal }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={pal.light} />
      <B p={[0, h / 2, d / 2 + 0.005]} s={[w - 0.04, h - 0.04, 0.014]} c={pal.wood} />
      <B p={[0, 0.06, d / 2 + 0.03]} s={[0.2, 0.02, 0.02]} c="#b8bcc2" metal={0.8} />
    </group>
  )
}

function DiningSet({ s, pal, main }: MP) {
  const [, , d] = s
  const top = main ?? pal.wood
  const chair = (x: number, z: number, rot: number) => (
    <group position={[x, 0, z]} rotation={[0, rot, 0]}>
      <B p={[0, 0.45, 0]} s={[0.42, 0.04, 0.42]} c={pal.fabric} />
      <B p={[0, 0.72, -0.19]} s={[0.42, 0.5, 0.04]} c={pal.fabric} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <B key={`${a}${b}`} p={[a * 0.18, 0.22, b * 0.18]} s={[0.035, 0.44, 0.035]} c={pal.dark} />)}
    </group>
  )
  return (
    <group>
      <B p={[0, 0.73, 0]} s={[1.4, 0.04, 0.85]} c={top} />
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <B key={`${a}${b}`} p={[a * 0.62, 0.36, b * 0.36]} s={[0.06, 0.72, 0.06]} c={pal.dark} />)}
      {chair(-0.35, d / 2 - 0.45, Math.PI)}
      {chair(0.35, d / 2 - 0.45, Math.PI)}
      {chair(-0.35, -d / 2 + 0.45, 0)}
      {chair(0.35, -d / 2 + 0.45, 0)}
    </group>
  )
}

function Bathtub({ s }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#F7F8F9" rough={0.2} />
      <B p={[0.02, h + 0.002, 0]} s={[w - 0.2, 0.004, d - 0.2]} c="#cfe6ee" rough={0.1} />
      <Cyl p={[-w / 2 + 0.1, h + 0.12, 0]} r={0.015} h={0.24} c="#b8bcc2" metal={0.9} />
      <B p={[-w / 2 + 0.1, h + 0.24, d * 0.08]} s={[0.025, 0.025, 0.14]} c="#b8bcc2" metal={0.9} />
    </group>
  )
}

function Shower({ s, pal }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, 0.05, 0]} s={[w, 0.1, d]} c="#F7F8F9" rough={0.25} />
      <B p={[0, h / 2, d / 2 - 0.01]} s={[w, h, 0.02]} c="#bfe3f2" opacity={0.28} rough={0.1} />
      <B p={[w / 2 - 0.01, h / 2, 0]} s={[0.02, h, d]} c="#bfe3f2" opacity={0.28} rough={0.1} />
      <Cyl p={[-w / 2 + 0.1, 1.9, -d / 2 + 0.1]} r={0.1} h={0.02} c="#b8bcc2" metal={0.9} />
      <B p={[-w / 2 + 0.1, 1.1, -d / 2 + 0.03]} s={[0.02, 1.7, 0.02]} c={pal.dark} metal={0.8} />
    </group>
  )
}

function Toilet({ s }: MP) {
  const [w, , d] = s
  return (
    <group>
      <B p={[0, 0.4, -d / 2 + 0.09]} s={[w, 0.8, 0.18]} c="#F7F8F9" rough={0.2} />
      <B p={[0, 0.22, 0.03]} s={[w - 0.06, 0.44, d - 0.2]} c="#F7F8F9" rough={0.2} />
      <B p={[0, 0.455, 0.05]} s={[w - 0.04, 0.03, d - 0.2]} c="#E8EBED" rough={0.3} />
    </group>
  )
}

function Vanity({ s, pal }: MP) {
  const [w, , d] = s
  return (
    <group>
      <B p={[0, 0.4, 0]} s={[w, 0.8, d]} c={pal.wood} />
      <B p={[0, 0.405 + 0.4, 0.02]} s={[w, 0.03, d]} c="#F7F8F9" rough={0.2} />
      <B p={[0, 0.82, 0.03]} s={[0.4, 0.01, 0.3]} c="#cfd6da" rough={0.1} />
      <Cyl p={[0, 0.95, -d / 2 + 0.07]} r={0.012} h={0.2} c="#b8bcc2" metal={0.9} />
      <B p={[0, 1.4, -d / 2 + 0.012]} s={[w - 0.1, 0.5, 0.024]} c="#cfe3ea" rough={0.05} metal={0.6} />
    </group>
  )
}

function Washer({ s }: MP) {
  const [w, h, d] = s
  return (
    <group>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#F2F4F5" rough={0.3} />
      <Cyl p={[0, h * 0.5, d / 2 + 0.005]} r={0.21} h={0.02} c="#1c2a33" rx={Math.PI / 2} rough={0.1} metal={0.4} />
      <B p={[0, h - 0.1, d / 2 + 0.005]} s={[w - 0.08, 0.1, 0.01]} c="#d4d8db" />
    </group>
  )
}

const MODELS: Record<string, (p: MP) => JSX.Element> = {
  bed_double: Bed, bed_single: Bed, nightstand: Nightstand, wardrobe: Wardrobe, wardrobe_small: Wardrobe, dresser: Dresser,
  desk: Desk, desk_large: Desk, chair: Chair, sofa: Sofa, armchair: Armchair, coffee_table: CoffeeTable, tv_stand: TvStand,
  bookshelf: Bookshelf, rug: Rug, plant: Plant, floor_lamp: FloorLamp, toybox: Toybox, fridge: Fridge,
  base_cabinet: (p) => <BaseCabinet {...p} />, sink_cabinet: (p) => <BaseCabinet {...p} sink />, stove: (p) => <BaseCabinet {...p} stove />,
  upper_cabinet: UpperCabinet, dining_set: DiningSet, bathtub: Bathtub, shower: Shower, toilet: Toilet, vanity: Vanity, washer: Washer,
}

export function FurnitureModel({ kind, pal, main }: { kind: string; pal: Palette; main?: string }) {
  const Model = MODELS[kind]
  if (!Model) return null
  return <Model s={catalog[kind].size} pal={pal} main={main} />
}

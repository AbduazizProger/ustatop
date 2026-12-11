import { catalog } from './catalog'
import { fwd, newId, OPPOSITE, WALLS, wallGeom, wallPoint } from './geometry'
import type { PlacedItem, RoomSpec, WallId } from './types'

interface Rect { x0: number; x1: number; z0: number; z1: number }
interface Zone { rect: Rect; minHeight: number }
interface Placed { item: PlacedItem; wall?: WallId; u?: number }

const overlap = (a: Rect, b: Rect) => a.x0 < b.x1 - 1e-6 && a.x1 > b.x0 + 1e-6 && a.z0 < b.z1 - 1e-6 && a.z1 > b.z0 + 1e-6

export function footprint(kind: string, x: number, z: number, rot: number, pad = 0): Rect {
  const [sw, , sd] = catalog[kind].size
  const swap = Math.abs(Math.sin(rot)) > 0.5
  const hw = (swap ? sd : sw) / 2 + pad
  const hd = (swap ? sw : sd) / 2 + pad
  return { x0: x - hw, x1: x + hw, z0: z - hd, z1: z + hd }
}

class Ctx {
  items: PlacedItem[] = []
  warnings: string[] = []
  private zones: Zone[] = []
  constructor(public room: RoomSpec) {
    for (const o of room.openings) {
      const g = wallGeom(room, o.wall)
      const depth = o.type === 'door' ? Math.max(o.width, 0.9) : 0.35
      const pad = o.type === 'door' ? 0.08 : 0
      const a = wallPoint(g, o.offset - o.width / 2 - pad, 0)
      const b = wallPoint(g, o.offset + o.width / 2 + pad, depth)
      this.zones.push({
        rect: { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) },
        minHeight: o.type === 'door' ? -1 : o.sill - 0.02,
      })
    }
  }

  canPlace(kind: string, x: number, z: number, rot: number): boolean {
    const e = catalog[kind]
    const r = footprint(kind, x, z, rot)
    const { w, d } = this.room
    if (r.x0 < -w / 2 - 0.005 || r.x1 > w / 2 + 0.005 || r.z0 < -d / 2 - 0.005 || r.z1 > d / 2 + 0.005) return false
    if (e.solid === false) return true
    const top = (e.elev ?? 0) + e.size[1]
    for (const z2 of this.zones) if (top > z2.minHeight && overlap(r, z2.rect)) return false
    if (e.elev) return true
    for (const it of this.items) {
      const o = catalog[it.kind]
      if (o.solid === false || o.elev) continue
      if (overlap(r, footprint(it.kind, it.x, it.z, it.rot))) return false
    }
    return true
  }

  add(kind: string, x: number, z: number, rot: number): Placed {
    const item: PlacedItem = { id: newId(), kind, x, z, rot }
    this.items.push(item)
    return { item }
  }

  /** wall-relative placement: centre at distance u along wall */
  spot(kind: string, wall: WallId, u: number, gap = 0.01) {
    const g = wallGeom(this.room, wall)
    const [, , sd] = catalog[kind].size
    const [x, z] = wallPoint(g, u, sd / 2 + gap)
    return { x, z, rot: g.rot }
  }

  placeAt(kind: string, wall: WallId, u: number): Placed | null {
    const s = this.spot(kind, wall, u)
    if (!this.canPlace(kind, s.x, s.z, s.rot)) return null
    const p = this.add(kind, s.x, s.z, s.rot)
    return { ...p, wall, u }
  }

  /** is the strip u0..u1 along `wall`, `depth` deep, free for something `height` tall? */
  stripFree(wall: WallId, u0: number, u1: number, depth: number, height: number): boolean {
    const g = wallGeom(this.room, wall)
    const a = wallPoint(g, u0, 0.01)
    const b = wallPoint(g, u1, depth)
    const r: Rect = { x0: Math.min(a[0], b[0]), x1: Math.max(a[0], b[0]), z0: Math.min(a[1], b[1]), z1: Math.max(a[1], b[1]) }
    for (const z of this.zones) if (height > z.minHeight && overlap(r, z.rect)) return false
    for (const it of this.items) {
      const o = catalog[it.kind]
      if (o.solid === false || o.elev) continue
      if (overlap(r, footprint(it.kind, it.x, it.z, it.rot))) return false
    }
    return true
  }

  perp(wall: WallId) {
    return wall === 'N' || wall === 'S' ? this.room.d : this.room.w
  }

  tryWall(kind: string, walls: WallId[], o: { align?: 'center' | 'start' | 'end'; clear?: number; margin?: number } = {}): Placed | null {
    const { align = 'start', clear = 0.6, margin = 0.02 } = o
    const [sw, , sd] = catalog[kind].size
    for (const wall of walls) {
      const L = wallGeom(this.room, wall).length
      if (this.perp(wall) - sd < clear) continue
      const lo = sw / 2 + margin
      const hi = L - sw / 2 - margin
      if (hi < lo - 1e-6) continue
      const us: number[] = []
      for (let u = lo; u <= hi + 1e-6; u += 0.1) us.push(u)
      us.push(hi)
      us.sort((a, b) => (align === 'center' ? Math.abs(a - L / 2) - Math.abs(b - L / 2) : align === 'start' ? a - b : b - a))
      for (const u of us) {
        const p = this.placeAt(kind, wall, u)
        if (p) return p
      }
    }
    return null
  }

  corner(kind: string, rotOverride = 0): Placed | null {
    const [sw, , sd] = catalog[kind].size
    const { w, d } = this.room
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const x = sx * (w / 2 - sw / 2 - 0.03)
      const z = sz * (d / 2 - sd / 2 - 0.03)
      if (this.canPlace(kind, x, z, rotOverride)) return this.add(kind, x, z, rotOverride)
    }
    return null
  }

  /** first free spot on a coarse grid, searching outwards from (cx,cz) */
  scan(kind: string, cx: number, cz: number, rot = 0, margin = 0.5): Placed | null {
    const { w, d } = this.room
    const cand: [number, number][] = []
    for (let x = -w / 2; x <= w / 2; x += 0.2) for (let z = -d / 2; z <= d / 2; z += 0.2) cand.push([x, z])
    cand.sort((a, b) => Math.hypot(a[0] - cx, a[1] - cz) - Math.hypot(b[0] - cx, b[1] - cz))
    for (const [x, z] of cand) {
      const r = footprint(kind, x, z, rot, margin / 2)
      if (r.x0 < -w / 2 || r.x1 > w / 2 || r.z0 < -d / 2 || r.z1 > d / 2) continue
      if (!this.canPlace(kind, x, z, rot)) continue
      // keep walking room around it
      const padded = footprint(kind, x, z, rot, margin / 2)
      if (this.items.some((it) => catalog[it.kind].solid !== false && !catalog[it.kind].elev && overlap(padded, footprint(it.kind, it.x, it.z, it.rot)))) continue
      return this.add(kind, x, z, rot)
    }
    return null
  }

  /** walls with the fewest openings first, longer walls first among equals */
  quietWalls(exclude: WallId[] = []): WallId[] {
    const score = (w: WallId) => this.room.openings.filter((o) => o.wall === w).length * 10 - wallGeom(this.room, w).length
    return WALLS.filter((w) => !exclude.includes(w)).sort((a, b) => score(a) - score(b))
  }

  /** beds fit under window sills, so only doors matter; prefer the back/left walls (visible in the default view) */
  bedWalls(): WallId[] {
    const score = (w: WallId) => this.room.openings.filter((o) => o.wall === w && o.type === 'door').length * 10 + (w === 'S' || w === 'E' ? 2 : 0) - wallGeom(this.room, w).length * 0.3
    return [...WALLS].sort((a, b) => score(a) - score(b))
  }

  windowWalls(): WallId[] {
    return WALLS.filter((w) => this.room.openings.some((o) => o.wall === w && o.type === 'window'))
  }

  /** put a seat in front of a desk */
  chairFor(desk: Placed) {
    const [dx, dz] = fwd(desk.item.rot)
    const sd = catalog[desk.item.kind].size[2]
    const dist = sd / 2 + 0.3
    const x = desk.item.x + dx * dist
    const z = desk.item.z + dz * dist
    const rot = desk.item.rot + Math.PI
    if (this.canPlace('chair', x, z, rot)) this.add('chair', x, z, rot)
  }

  rugUnder(cx: number, cz: number, rot: number) {
    const { w, d } = this.room
    const rw = Math.min(2.0, w - 0.8), rd = Math.min(1.5, d - 0.8)
    if (rw < 1 || rd < 0.8) return
    // rugs share one catalog size; clamp by position only
    this.add('rug', Math.max(-w / 2 + 1.05, Math.min(w / 2 - 1.05, cx)), Math.max(-d / 2 + 0.8, Math.min(d / 2 - 0.8, cz)), rot)
  }
}

function bedroom(c: Ctx, kids = false) {
  const { w, d } = c.room
  const area = w * d
  const small = Math.min(w, d) < 2.9 || kids
  const bedKind = small ? 'bed_single' : 'bed_double'
  const quiet = c.quietWalls()
  const bed = c.tryWall(bedKind, c.bedWalls(), { align: 'center', clear: 0.9 }) ?? c.tryWall('bed_single', quiet, { align: 'start', clear: 0.5 })
  if (!bed) c.warnings.push("Krovat sig'madi — xonani kattaroq qiling.")
  const bedWall = bed?.wall
  if (bed && bed.wall && bed.u !== undefined && !kids) {
    const half = catalog[bed.item.kind].size[0] / 2 + 0.25
    c.placeAt('nightstand', bed.wall, bed.u - half)
    c.placeAt('nightstand', bed.wall, bed.u + half)
  }
  if (bed) {
    const [fx, fz] = fwd(bed.item.rot)
    c.rugUnder(bed.item.x + fx * 0.55, bed.item.z + fz * 0.55, bed.item.rot)
  }
  const rest = c.quietWalls(bedWall ? [bedWall] : [])
  const ward = area >= 9 && !kids ? 'wardrobe' : 'wardrobe_small'
  const wd = c.tryWall(ward, [...rest, ...(bedWall ? [bedWall] : [])], { align: 'start', clear: 0.85 }) ??
    c.tryWall('wardrobe_small', [...rest, ...(bedWall ? [bedWall] : [])], { align: 'end', clear: 0.85 })
  if (!wd) c.warnings.push("Shkaf uchun joy topilmadi.")
  if (area >= 10) {
    const deskWalls = [...c.windowWalls().filter((w2) => w2 !== bedWall), ...rest]
    const desk = c.tryWall('desk', deskWalls, { align: 'center', clear: 1.2 })
    if (desk) c.chairFor(desk)
  }
  if (kids) c.tryWall('toybox', c.quietWalls(), { align: 'end', clear: 1.0 })
  else if (area >= 12 && bedWall) c.tryWall('dresser', [OPPOSITE[bedWall], ...rest], { align: 'center', clear: 1.2 })
  if (area >= 8) c.corner('plant')
}

function living(c: Ctx) {
  const area = c.room.w * c.room.d
  const quiet = c.quietWalls()
  const tv = c.tryWall('tv_stand', quiet, { align: 'center', clear: 2.4 }) ?? c.tryWall('tv_stand', quiet, { align: 'center', clear: 1.6 })
  if (!tv) c.warnings.push("TV uchun mos devor topilmadi.")
  const tvWall = tv?.wall
  const order = tvWall ? [OPPOSITE[tvWall], ...c.quietWalls([tvWall, OPPOSITE[tvWall]]), tvWall] : quiet
  const sofa = c.tryWall('sofa', order, { align: 'center', clear: 1.2 }) ?? c.tryWall('sofa', order, { align: 'start', clear: 0.9 })
  if (!sofa) c.warnings.push("Divan sig'madi.")
  if (sofa) {
    const [fx, fz] = fwd(sofa.item.rot)
    const cx = sofa.item.x + fx * (0.95 / 2 + 0.5 + 0.275)
    const cz = sofa.item.z + fz * (0.95 / 2 + 0.5 + 0.275)
    if (c.canPlace('coffee_table', cx, cz, sofa.item.rot)) c.add('coffee_table', cx, cz, sofa.item.rot)
    c.rugUnder(cx, cz, sofa.item.rot)
  }
  const sideWalls = c.quietWalls([...(tvWall ? [tvWall, OPPOSITE[tvWall]] : [])])
  if (area >= 14) c.tryWall('armchair', sideWalls, { align: 'start', clear: 1.4 })
  if (area >= 12) c.tryWall('bookshelf', [...sideWalls, ...quiet], { align: 'end', clear: 1.4 })
  c.corner('plant')
  if (area >= 16) c.corner('floor_lamp')
}

function kitchen(c: Ctx) {
  const { w, d } = c.room
  const area = w * d
  const cands = c.quietWalls().filter((wl) => wallGeom(c.room, wl).length >= 1.8)
  // free runs per candidate wall (door swing zones of ANY wall are respected); pick the longest
  let best: { wall: WallId; a: number; b: number } = { wall: 'N', a: 0, b: 0 }
  for (const wl of cands.length ? cands : WALLS) {
    const L = wallGeom(c.room, wl).length
    let start: number | null = null
    for (let u = 0.02; u <= L - 0.02 + 1e-6; u += 0.05) {
      const free = c.stripFree(wl, u, Math.min(L, u + 0.05), 0.62, 0.9)
      if (free && start === null) start = u
      if ((!free || u + 0.05 > L - 0.02) && start !== null) {
        const end = free ? L - 0.02 : u
        if (end - start > best.b - best.a) best = { wall: wl, a: start, b: end }
        start = null
      }
    }
  }
  const main = best.wall
  const [a, b] = [best.a, best.b]
  const seq = ['fridge', 'base_cabinet', 'sink_cabinet', 'base_cabinet', 'stove', 'base_cabinet', 'base_cabinet', 'base_cabinet']
  let u = a
  let fridgeLater = false
  const bases: Placed[] = []
  for (const kind of seq) {
    const sw = catalog[kind].size[0]
    if (u + sw > b + 1e-6) continue
    const p = c.placeAt(kind, main, u + sw / 2)
    if (p) {
      u += sw
      if (kind !== 'fridge') bases.push(p)
    } else if (kind === 'fridge') fridgeLater = true
    else break
  }
  if (fridgeLater || !c.items.some((i) => i.kind === 'fridge')) c.tryWall('fridge', c.quietWalls(), { align: 'end', clear: 0.9 })
  for (const p of bases) {
    if (p.item.kind === 'stove' || p.u === undefined || !p.wall) continue
    c.placeAt('upper_cabinet', p.wall, p.u)
  }
  if (area >= 9) {
    c.scan('dining_set', 0, 0, 0, 0.9) ?? c.scan('dining_set', 0, 0, Math.PI / 2, 0.9)
  }
}

function bathroom(c: Ctx) {
  const { w, d } = c.room
  const area = w * d
  const quiet = c.quietWalls()
  const longWalls = quiet.filter((wl) => wallGeom(c.room, wl).length >= 1.75 && !c.room.openings.some((o) => o.wall === wl && o.type === 'door'))
  const tubOk = Math.max(w, d) >= 2.0 && Math.min(w, d) >= 1.5
  const tub = tubOk ? c.tryWall('bathtub', longWalls, { align: 'start', clear: 0.6 }) : null
  if (!tub) c.corner('shower')
  c.tryWall('toilet', quiet, { align: 'end', clear: 0.6 })
  c.tryWall('vanity', quiet, { align: 'center', clear: 0.6 }) ?? c.tryWall('vanity', quiet, { align: 'start', clear: 0.4 })
  if (area >= 4.5) c.tryWall('washer', quiet, { align: 'start', clear: 0.6 })
}

function office(c: Ctx) {
  const area = c.room.w * c.room.d
  const quiet = c.quietWalls()
  const deskKind = area >= 10 ? 'desk_large' : 'desk'
  const desk = c.tryWall(deskKind, [...c.windowWalls(), ...quiet], { align: 'center', clear: 1.3 }) ?? c.tryWall('desk', quiet, { align: 'start', clear: 0.9 })
  if (desk) c.chairFor(desk)
  else c.warnings.push("Ish stoli sig'madi.")
  c.tryWall('bookshelf', c.quietWalls(desk?.wall ? [desk.wall] : []), { align: 'start', clear: 1.0 })
  if (area >= 9) c.tryWall('bookshelf', c.quietWalls(desk?.wall ? [desk.wall] : []), { align: 'end', clear: 1.0 })
  if (area >= 12 && desk?.wall) c.tryWall('sofa', [OPPOSITE[desk.wall], ...quiet], { align: 'center', clear: 1.2 })
  c.corner('plant')
}

export interface Layout { items: PlacedItem[]; accentWall: WallId | null; warnings: string[] }

export function generateLayout(room: RoomSpec): Layout {
  const c = new Ctx(room)
  let accent: WallId | null = null
  switch (room.type) {
    case 'bedroom': bedroom(c); accent = wallOf(c, ['bed_double', 'bed_single']); break
    case 'kids': bedroom(c, true); accent = wallOf(c, ['bed_single']); break
    case 'living': living(c); accent = wallOf(c, ['tv_stand']); break
    case 'kitchen': kitchen(c); break
    case 'bathroom': bathroom(c); break
    case 'office': office(c); accent = wallOf(c, ['desk', 'desk_large']); break
  }
  return { items: c.items, accentWall: accent, warnings: c.warnings }
}

/** which wall an item class is mounted on, derived from rotation */
function wallOf(c: Ctx, kinds: string[]): WallId | null {
  const it = c.items.find((i) => kinds.includes(i.kind))
  if (!it) return null
  for (const wl of WALLS) if (Math.abs(Math.atan2(Math.sin(wallGeom(c.room, wl).rot - it.rot), Math.cos(wallGeom(c.room, wl).rot - it.rot))) < 0.01) {
    // ensure item hugs this wall (distance check)
    const g = wallGeom(c.room, wl)
    const dist = (it.x - g.origin[0]) * g.normal[0] + (it.z - g.origin[1]) * g.normal[1]
    if (dist < 1.5) return wl
  }
  return null
}

/** clamp an item so it stays inside the room */
export function clampToRoom(room: Pick<RoomSpec, 'w' | 'd'>, kind: string, x: number, z: number, rot: number) {
  const r = footprint(kind, 0, 0, rot)
  const hw = r.x1, hd = r.z1
  const cx = Math.min(Math.max(x, -room.w / 2 + hw), room.w / 2 - hw)
  const cz = Math.min(Math.max(z, -room.d / 2 + hd), room.d / 2 - hd)
  return { x: cx, z: cz }
}

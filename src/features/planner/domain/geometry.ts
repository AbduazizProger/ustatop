import type { Opening, RoomSpec, RoomType, WallId } from './types'

export interface WallGeom {
  origin: [number, number] // x,z of the wall's left corner (seen from inside)
  axis: [number, number] // unit vector along the wall, left -> right
  normal: [number, number] // unit vector pointing into the room
  length: number
  rot: number
}

export const WALLS: WallId[] = ['N', 'E', 'S', 'W']
export const OPPOSITE: Record<WallId, WallId> = { N: 'S', S: 'N', E: 'W', W: 'E' }

export function wallGeom(room: Pick<RoomSpec, 'w' | 'd'>, wall: WallId): WallGeom {
  const { w, d } = room
  switch (wall) {
    case 'N': return { origin: [-w / 2, -d / 2], axis: [1, 0], normal: [0, 1], length: w, rot: 0 }
    case 'S': return { origin: [w / 2, d / 2], axis: [-1, 0], normal: [0, -1], length: w, rot: Math.PI }
    case 'W': return { origin: [-w / 2, d / 2], axis: [0, -1], normal: [1, 0], length: d, rot: Math.PI / 2 }
    case 'E': return { origin: [w / 2, -d / 2], axis: [0, 1], normal: [-1, 0], length: d, rot: -Math.PI / 2 }
  }
}

/** world point at distance u along the wall and dp into the room */
export const wallPoint = (g: WallGeom, u: number, dp: number): [number, number] => [
  g.origin[0] + g.axis[0] * u + g.normal[0] * dp,
  g.origin[1] + g.axis[1] * u + g.normal[1] * dp,
]

export const fwd = (rot: number): [number, number] => [Math.sin(rot), Math.cos(rot)]

let uid = 0
export const newId = (p = 'i') => `${p}${Date.now().toString(36)}${(uid++).toString(36)}`

export function openingDefaults(type: 'door' | 'window', roomType: RoomType) {
  if (type === 'door') return roomType === 'bathroom' ? { width: 0.8, height: 2.0, sill: 0 } : { width: 0.9, height: 2.05, sill: 0 }
  if (roomType === 'bathroom') return { width: 0.6, height: 0.6, sill: 1.5 }
  if (roomType === 'kitchen') return { width: 1.2, height: 1.1, sill: 1.0 }
  if (roomType === 'living') return { width: 1.8, height: 1.4, sill: 0.8 }
  return { width: 1.4, height: 1.3, sill: 0.9 }
}

const clampOffset = (o: Opening, len: number): Opening => {
  const width = Math.min(o.width, Math.max(0.5, len - 0.4))
  const offset = Math.min(Math.max(o.offset, width / 2 + 0.1), len - width / 2 - 0.1)
  return { ...o, width, offset }
}

/** keep openings valid after the room changed */
export function fitOpenings(openings: Opening[], room: Pick<RoomSpec, 'w' | 'd' | 'h'>): Opening[] {
  return openings.map((o) => {
    const len = wallGeom(room, o.wall).length
    const c = clampOffset(o, len)
    const maxTop = room.h - 0.12
    const height = Math.min(c.height, maxTop - c.sill)
    return { ...c, height: Math.max(0.4, height), sill: Math.min(c.sill, Math.max(0, maxTop - 0.4)) }
  })
}

/** sensible initial openings: door on the left wall (visible in the default view), windows on the back wall */
export function defaultOpenings(type: RoomType, w: number, d: number, h: number, doors: number, windows: number): Opening[] {
  const out: Opening[] = []
  const dd = openingDefaults('door', type)
  for (let i = 0; i < doors; i++) {
    const wall: WallId = i === 0 ? 'W' : 'S'
    const len = wallGeom({ w, d }, wall).length
    out.push({ id: newId('o'), type: 'door', wall, offset: i === 0 ? Math.min(0.55 + dd.width / 2, len / 2) : len * 0.2 + dd.width, ...dd })
  }
  const wd = openingDefaults('window', type)
  const plan: WallId[] = []
  for (let i = 0; i < windows; i++) plan.push(i < 2 ? 'N' : i < 4 ? 'E' : 'N')
  for (const wall of ['N', 'E'] as WallId[]) {
    const n = plan.filter((p) => p === wall).length
    for (let i = 0; i < n; i++) {
      const len = wallGeom({ w, d }, wall).length
      out.push({ id: newId('o'), type: 'window', wall, offset: (len * (i + 1)) / (n + 1), ...wd })
    }
  }
  return fitOpenings(out, { w, d, h })
}

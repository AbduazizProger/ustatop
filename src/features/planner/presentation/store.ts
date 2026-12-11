import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultOpenings, fitOpenings, newId, openingDefaults, wallGeom } from '../domain/geometry'
import { clampToRoom, generateLayout } from '../domain/layout'
import { parseDescription } from '../domain/parser'
import type { ParseResult } from '../domain/parser'
import { palettes } from '../domain/styles'
import type { FloorType, Opening, PlacedItem, RoomSpec, WallId } from '../domain/types'

const initialRoom: RoomSpec = {
  type: 'bedroom', w: 5, d: 4, h: 2.7, style: 'modern',
  openings: defaultOpenings('bedroom', 5, 4, 2.7, 1, 2),
}

interface PlannerState {
  room: RoomSpec
  items: PlacedItem[]
  accentWall: WallId | null
  accentOn: boolean
  wallColor: string | null
  floorType: FloorType | null
  warnings: string[]
  description: string
  lastParse: ParseResult | null

  setDescription: (t: string) => void
  applyDescription: () => ParseResult
  setRoom: (patch: Partial<Pick<RoomSpec, 'type' | 'w' | 'd' | 'h'>>) => void
  setStyle: (s: RoomSpec['style']) => void
  relayout: () => void
  addOpening: (type: 'door' | 'window') => void
  updateOpening: (id: string, patch: Partial<Opening>) => void
  removeOpening: (id: string) => void
  addItem: (kind: string) => string
  updateItem: (id: string, patch: Partial<PlacedItem>) => void
  rotateItem: (id: string) => void
  removeItem: (id: string) => void
  setWallColor: (c: string | null) => void
  setFloorType: (f: FloorType | null) => void
  setAccentOn: (v: boolean) => void
}

const layoutFor = (room: RoomSpec) => {
  const l = generateLayout(room)
  return { items: l.items, accentWall: l.accentWall, warnings: l.warnings }
}

const round = (n: number, s = 0.05) => Math.round(n / s) * s

export const usePlanner = create<PlannerState>()(
  persist(
    (set, get) => ({
      room: initialRoom,
      ...layoutFor(initialRoom),
      accentOn: true,
      wallColor: null,
      floorType: null,
      description: 'Yotoqxona 5x4 metr, shift balandligi 2.7, 2 ta deraza va 1 ta eshik. Zamonaviy uslub.',
      lastParse: null,

      setDescription: (description) => set({ description }),

      applyDescription: () => {
        const { room, description } = get()
        const p = parseDescription(description)
        const type = p.type ?? room.type
        const w = clamp(p.w ?? room.w, 1.5, 15)
        const d = clamp(p.d ?? room.d, 1.5, 15)
        const h = clamp(p.h ?? room.h, 2.2, 4.5)
        const doors = p.doors ?? room.openings.filter((o) => o.type === 'door').length
        const windows = p.windows ?? room.openings.filter((o) => o.type === 'window').length
        const changedOpenings = p.doors !== undefined || p.windows !== undefined || p.w !== undefined || p.d !== undefined || p.type !== undefined
        const openings = changedOpenings ? defaultOpenings(type, w, d, h, doors, windows) : fitOpenings(room.openings, { w, d, h })
        const next: RoomSpec = { type, w, d, h, style: p.style ?? room.style, openings }
        set({ room: next, ...layoutFor(next), lastParse: p, floorType: p.floor ?? get().floorType, wallColor: null })
        return p
      },

      setRoom: (patch) => {
        const room = get().room
        const w = clamp(patch.w ?? room.w, 1.5, 15)
        const d = clamp(patch.d ?? room.d, 1.5, 15)
        const h = clamp(patch.h ?? room.h, 2.2, 4.5)
        const next: RoomSpec = { ...room, ...patch, w, d, h, openings: fitOpenings(room.openings, { w, d, h }) }
        set({ room: next, ...layoutFor(next) })
      },

      setStyle: (style) => set({ room: { ...get().room, style }, wallColor: null, floorType: null }),

      relayout: () => set(layoutFor(get().room)),

      addOpening: (type) => {
        const { room } = get()
        const wall: WallId = type === 'window' ? 'N' : 'W'
        const len = wallGeom(room, wall).length
        const o: Opening = { id: newId('o'), type, wall, offset: len / 2, ...openingDefaults(type, room.type) }
        const next = { ...room, openings: fitOpenings([...room.openings, o], room) }
        set({ room: next, ...layoutFor(next) })
      },
      updateOpening: (id, patch) => {
        const { room } = get()
        const next = { ...room, openings: fitOpenings(room.openings.map((o) => (o.id === id ? { ...o, ...patch } : o)), room) }
        set({ room: next, ...layoutFor(next) })
      },
      removeOpening: (id) => {
        const { room } = get()
        const next = { ...room, openings: room.openings.filter((o) => o.id !== id) }
        set({ room: next, ...layoutFor(next) })
      },

      addItem: (kind) => {
        const { room, items } = get()
        const id = newId()
        const { x, z } = clampToRoom(room, kind, 0, 0, 0)
        set({ items: [...items, { id, kind, x, z, rot: 0 }] })
        return id
      },
      updateItem: (id, patch) =>
        set({
          items: get().items.map((it) => {
            if (it.id !== id) return it
            const n = { ...it, ...patch }
            if (patch.x !== undefined || patch.z !== undefined || patch.rot !== undefined) {
              const c = clampToRoom(get().room, n.kind, n.x, n.z, n.rot)
              n.x = round(c.x, 0.01); n.z = round(c.z, 0.01)
            }
            return n
          }),
        }),
      rotateItem: (id) => {
        const it = get().items.find((i) => i.id === id)
        if (it) get().updateItem(id, { rot: it.rot + Math.PI / 2 })
      },
      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      setWallColor: (wallColor) => set({ wallColor }),
      setFloorType: (floorType) => set({ floorType }),
      setAccentOn: (accentOn) => set({ accentOn }),
    }),
    {
      name: 'stroy-planner',
      partialize: (s) => ({ room: s.room, items: s.items, accentWall: s.accentWall, accentOn: s.accentOn, wallColor: s.wallColor, floorType: s.floorType, description: s.description, warnings: s.warnings }),
    },
  ),
)

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))

/** resolved visual settings for the current room */
export function useLook() {
  const room = usePlanner((s) => s.room)
  const wallColor = usePlanner((s) => s.wallColor)
  const floorOverride = usePlanner((s) => s.floorType)
  const accentOn = usePlanner((s) => s.accentOn)
  const p = palettes[room.style]
  const wet = room.type === 'bathroom' || room.type === 'kitchen'
  const floorType: FloorType = floorOverride ?? (wet ? 'tile' : p.floorType)
  const floorColor = floorOverride || !wet ? (floorOverride && floorOverride !== p.floorType ? defaultFloorColor(floorOverride, p.floor) : p.floor) : '#D9DCDD'
  return { palette: p, wall: wallColor ?? p.wall, accent: accentOn && !wallColor ? p.accent : wallColor ?? p.wall, floorType, floorColor }
}

function defaultFloorColor(t: FloorType, fallback: string) {
  return { parquet: '#B08B63', laminate: '#D8BE96', tile: '#D9DCDD', concrete: '#8D8A85' }[t] ?? fallback
}


export type RoomType = 'bedroom' | 'living' | 'kitchen' | 'bathroom' | 'kids' | 'office'
export type WallId = 'N' | 'E' | 'S' | 'W'
export type StyleId = 'modern' | 'classic' | 'minimal' | 'scandi' | 'loft'
export type FloorType = 'parquet' | 'laminate' | 'tile' | 'concrete'

export interface Opening {
  id: string
  type: 'door' | 'window'
  wall: WallId
  /** distance from the wall's left corner (as seen from inside the room) to the opening centre, metres */
  offset: number
  width: number
  height: number
  /** height of the bottom edge above the floor (0 for doors) */
  sill: number
}

/** All dimensions in metres. w = along X (length), d = along Z (width), h = ceiling height. */
export interface RoomSpec {
  type: RoomType
  w: number
  d: number
  h: number
  style: StyleId
  openings: Opening[]
}

export interface PlacedItem {
  id: string
  kind: string
  x: number
  z: number
  /** rotation around Y, radians. 0 = front faces +Z (the north wall's inward direction) */
  rot: number
  color?: string
}

export const ROOM_LABEL: Record<RoomType, string> = {
  bedroom: 'Yotoqxona',
  living: 'Mehmonxona',
  kitchen: 'Oshxona',
  bathroom: 'Hammom',
  kids: 'Bolalar xonasi',
  office: 'Kabinet',
}

export const WALL_LABEL: Record<WallId, string> = {
  N: 'Shimol (orqa)',
  E: "Sharq (o'ng)",
  S: 'Janub (old)',
  W: "G'arb (chap)",
}

export const STYLE_LABEL: Record<StyleId, string> = {
  modern: 'Zamonaviy',
  classic: 'Klassik',
  minimal: 'Minimalizm',
  scandi: 'Skandinav',
  loft: 'Loft',
}

export const FLOOR_LABEL: Record<FloorType, string> = {
  parquet: 'Parket',
  laminate: 'Laminat',
  tile: 'Plitka',
  concrete: 'Beton',
}

/** which usta categories are needed for a room type (ids from data/categories) */
export const ROOM_TRADES: Record<RoomType, string[]> = {
  bedroom: ['gipsokarton', 'malyar', 'pol', 'elektrik', 'duradgor'],
  living: ['gipsokarton', 'malyar', 'pol', 'elektrik', 'dizayner'],
  kitchen: ['plitkachi', 'santexnik', 'elektrik', 'duradgor', 'malyar'],
  bathroom: ['plitkachi', 'santexnik', 'elektrik', 'malyar'],
  kids: ['malyar', 'pol', 'elektrik', 'duradgor'],
  office: ['elektrik', 'malyar', 'pol', 'gipsokarton'],
}

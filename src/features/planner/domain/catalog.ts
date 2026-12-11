export type Group = 'Yotoqxona' | 'Yashash xonasi' | 'Oshxona' | 'Hammom' | 'Ish joyi' | 'Dekor'

export interface CatalogEntry {
  label: string
  /** [width(x), height(y), depth(z)] metres */
  size: [number, number, number]
  group: Group
  /** approx price, so'm */
  price: number
  /** lifted above the floor (wall cabinets) */
  elev?: number
  /** false = rugs etc: other items may stand on it */
  solid?: boolean
}

export const catalog: Record<string, CatalogEntry> = {
  bed_double: { label: 'Ikki kishilik krovat', size: [1.6, 0.85, 2.1], group: 'Yotoqxona', price: 6500000 },
  bed_single: { label: 'Bir kishilik krovat', size: [0.95, 0.8, 2.0], group: 'Yotoqxona', price: 3200000 },
  nightstand: { label: 'Tumba', size: [0.45, 0.5, 0.4], group: 'Yotoqxona', price: 650000 },
  wardrobe: { label: 'Shkaf (katta)', size: [1.8, 2.1, 0.6], group: 'Yotoqxona', price: 5200000 },
  wardrobe_small: { label: 'Shkaf (kichik)', size: [1.0, 2.1, 0.55], group: 'Yotoqxona', price: 3000000 },
  dresser: { label: 'Komod', size: [1.1, 0.85, 0.45], group: 'Yotoqxona', price: 1800000 },
  toybox: { label: "O'yinchoq sandig'i", size: [0.7, 0.45, 0.4], group: 'Yotoqxona', price: 500000 },

  sofa: { label: 'Divan', size: [2.1, 0.85, 0.95], group: 'Yashash xonasi', price: 7500000 },
  armchair: { label: 'Kreslo', size: [0.85, 0.85, 0.85], group: 'Yashash xonasi', price: 2400000 },
  coffee_table: { label: 'Jurnal stoli', size: [1.0, 0.4, 0.55], group: 'Yashash xonasi', price: 900000 },
  tv_stand: { label: 'TV tumba + televizor', size: [1.5, 1.0, 0.4], group: 'Yashash xonasi', price: 6800000 },
  bookshelf: { label: 'Kitob javoni', size: [0.9, 1.9, 0.35], group: 'Yashash xonasi', price: 1600000 },

  fridge: { label: 'Muzlatgich', size: [0.65, 1.85, 0.67], group: 'Oshxona', price: 6000000 },
  base_cabinet: { label: 'Pastki shkaf', size: [0.6, 0.9, 0.6], group: 'Oshxona', price: 1200000 },
  sink_cabinet: { label: 'Rakovina + shkaf', size: [0.8, 0.9, 0.6], group: 'Oshxona', price: 1900000 },
  stove: { label: 'Gaz plita', size: [0.6, 0.9, 0.6], group: 'Oshxona', price: 3200000 },
  upper_cabinet: { label: 'Yuqori shkaf', size: [0.6, 0.7, 0.35], group: 'Oshxona', price: 900000, elev: 1.45, solid: false },
  dining_set: { label: 'Ovqatlanish stoli (4 stul)', size: [1.6, 0.9, 1.65], group: 'Oshxona', price: 3800000 },

  bathtub: { label: 'Vanna', size: [1.7, 0.58, 0.75], group: 'Hammom', price: 4200000 },
  shower: { label: 'Dush kabinasi', size: [0.9, 2.0, 0.9], group: 'Hammom', price: 3500000 },
  toilet: { label: 'Unitaz', size: [0.4, 0.78, 0.65], group: 'Hammom', price: 1500000 },
  vanity: { label: 'Rakovina + oyna', size: [0.7, 0.85, 0.45], group: 'Hammom', price: 2200000 },
  washer: { label: 'Kir yuvish mashinasi', size: [0.6, 0.85, 0.6], group: 'Hammom', price: 4800000 },

  desk: { label: 'Ish stoli', size: [1.3, 0.75, 0.65], group: 'Ish joyi', price: 1700000 },
  desk_large: { label: 'Katta ish stoli', size: [1.7, 0.75, 0.8], group: 'Ish joyi', price: 2800000 },
  chair: { label: 'Ofis stuli', size: [0.5, 0.95, 0.5], group: 'Ish joyi', price: 1100000 },

  rug: { label: 'Gilam', size: [2.0, 0.02, 1.5], group: 'Dekor', price: 1500000, solid: false },
  plant: { label: "O'simlik", size: [0.4, 1.2, 0.4], group: 'Dekor', price: 250000 },
  floor_lamp: { label: 'Torsher', size: [0.35, 1.65, 0.35], group: 'Dekor', price: 450000 },
}

export const kindsByGroup = (): Record<string, string[]> => {
  const out: Record<string, string[]> = {}
  for (const [k, v] of Object.entries(catalog)) (out[v.group] ||= []).push(k)
  return out
}

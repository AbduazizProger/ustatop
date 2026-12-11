import { uzType as tr } from '../../../shared/lib/format'
import { FLOOR_LABEL, ROOM_LABEL, STYLE_LABEL } from './types'
import type { FloorType, RoomType, StyleId } from './types'

export interface ParseResult {
  type?: RoomType
  w?: number
  d?: number
  h?: number
  style?: StyleId
  floor?: FloorType
  windows?: number
  doors?: number
  chips: string[]
}

const WORD_NUM: Record<string, number> = {
  bitta: 1, bir: 1, одн: 1, один: 1, одно: 1, одна: 1,
  ikki: 2, ikkita: 2, два: 2, две: 2,
  uch: 3, uchta: 3, три: 3,
  "to'rt": 4, tort: 4, "to'rtta": 4, четыре: 4,
}

const NUM = '(\\d+(?:\\.\\d+)?)'
const toM = (v: number) => (v > 30 ? v / 100 : v) // 400 -> 4 m (cm input)

function countBefore(text: string, wordRe: string): number | undefined {
  const m = new RegExp(`(?:${NUM}|(bitta|bir|ikkita|ikki|uchta|uch|to'rtta|to'rt|tort|одн\\p{L}*|один|два|две|три|четыре))\\s*(?:ta|та|шт\\.?)?\\s*(?:${wordRe})`, 'iu').exec(text)
  if (m) return m[1] ? Math.round(parseFloat(m[1])) : WORD_NUM[m[2].toLowerCase()] ?? 1
  return new RegExp(wordRe, 'iu').test(text) ? 1 : undefined
}

/** Understands Uzbek (latin), Russian and English descriptions of a room. */
export function parseDescription(raw: string): ParseResult {
  const t = raw
    .toLowerCase()
    .replace(/[’ʻʼ`‘]/g, "'")
    .replace(/(\d),(\d)/g, '$1.$2')
  const res: ParseResult = { chips: [] }

  // room type: more specific first
  const types: [RoomType, RegExp][] = [
    ['kids', /bolalar|bola xona|детск|kids|children|nursery/],
    ['bathroom', /hammom|vanna|ванн|санузел|sanuzel|tualet|туалет|bathroom|\bwc\b/],
    ['kitchen', /oshxona|кухн|kitchen/],
    ['office', /kabinet|ofis|office|кабинет|офис/],
    ['living', /mehmon|\bzal\b|зал|гостин|living|lounge/],
    ['bedroom', /yotoq|спальн|bedroom|uxlash/],
  ]
  for (const [ty, re] of types) if (re.test(t)) { res.type = ty; break }

  // dimensions "5x4", "5 ga 4", "5 на 4", "5 * 4"
  const pair = new RegExp(`${NUM}\\s*(?:m|metr|м|метр\\p{L}*)?\\s*(?:x|х|×|\\*|ga|на|by)\\s*${NUM}`, 'iu').exec(t)
  if (pair) {
    const a = toM(parseFloat(pair[1])), b = toM(parseFloat(pair[2]))
    res.w = Math.max(a, b)
    res.d = Math.min(a, b)
  }
  const lab = (re: string) => {
    const m = new RegExp(`(?:${re})\\D{0,14}${NUM}`, 'iu').exec(t)
    return m ? toM(parseFloat(m[1])) : undefined
  }
  const len = lab('uzunl\\p{L}*|длин\\p{L}*|length')
  const wid = lab('eni\\b|kengl\\p{L}*|ширин\\p{L}*|width')
  const hei = lab('baland\\p{L}*|shift\\p{L}*|potolok|потолок|высот\\p{L}*|height')
  if (len) res.w = len
  if (wid) res.d = wid
  if (hei && hei >= 2 && hei <= 5) res.h = hei

  // area only
  if (!pair && !(len && wid)) {
    const a = new RegExp(`${NUM}\\s*(?:m2|m²|kv\\.?\\s*m|kvadrat|м2|м²|кв\\.?\\s*м|sqm)`, 'iu').exec(t)
    if (a) {
      const area = parseFloat(a[1])
      if (area >= 2 && area <= 200) {
        const d = Math.sqrt(area / 1.3)
        res.d = Math.round(d * 10) / 10
        res.w = Math.round((area / res.d) * 10) / 10
      }
    }
  }

  res.windows = countBefore(t, "deraza\\p{L}*|oyna\\p{L}*|окн\\p{L}*|window\\p{L}*")
  res.doors = countBefore(t, 'eshik\\p{L}*|двер\\p{L}*|door\\p{L}*')

  const styles: [StyleId, RegExp][] = [
    ['modern', /modern|zamonaviy|современ/],
    ['classic', /klassik|classic|классич/],
    ['minimal', /minimal/],
    ['scandi', /skandinav|scandi|сканд/],
    ['loft', /loft|лофт/],
  ]
  for (const [s, re] of styles) if (re.test(t)) { res.style = s; break }

  const floors: [FloorType, RegExp][] = [
    ['parquet', /parket|паркет|parquet/],
    ['laminate', /laminat|ламинат/],
    ['tile', /plitka|kafel|плитк|tile/],
    ['concrete', /beton|бетон|concrete/],
  ]
  for (const [f, re] of floors) if (re.test(t)) { res.floor = f; break }

  const r1 = (n: number) => String(Math.round(n * 100) / 100).replace('.', ',')
  if (res.type) res.chips.push(tr(ROOM_LABEL[res.type]))
  if (res.w && res.d) res.chips.push(`${r1(res.w)} × ${r1(res.d)} ${tr('m')}`)
  if (res.h) res.chips.push(`${tr('Shift')} ${r1(res.h)} ${tr('m')}`)
  if (res.windows) res.chips.push(`${res.windows} ${tr('ta deraza')}`)
  if (res.doors) res.chips.push(`${res.doors} ${tr('ta eshik')}`)
  if (res.style) res.chips.push(tr(STYLE_LABEL[res.style]))
  if (res.floor) res.chips.push(tr(FLOOR_LABEL[res.floor]))
  return res
}

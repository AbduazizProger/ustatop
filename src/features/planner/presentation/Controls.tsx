import { uzType as tr } from '../../../shared/lib/format'
import { catalog, kindsByGroup } from '../domain/catalog'
import { WALLS, wallGeom } from '../domain/geometry'
import { useLook, usePlanner } from './store'
import { itemSwatches, wallSwatches } from '../domain/styles'
import { FLOOR_LABEL, ROOM_LABEL, STYLE_LABEL, WALL_LABEL } from '../domain/types'
import type { FloorType, RoomType, StyleId, WallId } from '../domain/types'
import { useUi } from './ui'

const EXAMPLES = [
  'Yotoqxona 5x4 metr, shift 2.7, 2 ta deraza va 1 ta eshik. Zamonaviy.',
  'Mehmonxona uzunligi 6 m, eni 4.5 m, 2 ta deraza, klassik uslub',
  'Oshxona 3.5 x 3 metr, 1 ta deraza, 1 ta eshik',
  'Hammom 2.4 x 1.8 m, plitka',
  'Bolalar xonasi 12 kv.m, 1 deraza, loft',
]

function Field({ label, value, min, max, step = 0.1, onChange }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <label className="field">
      <span className="s3-row"><span>{label}</span><b className="num">{Number(value.toFixed(2))} m</b></span>
      <input className="s3-range" type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </label>
  )
}

const Chip = ({ on, onClick, children }: { on?: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button type="button" className={on ? 'chip on' : 'chip'} aria-pressed={on} onClick={onClick}>{children}</button>
)

const Swatch = ({ color, on, onClick }: { color: string; on: boolean; onClick: () => void }) => (
  <button type="button" className="s3-sw" style={{ background: color }} aria-label={color} aria-pressed={on} onClick={onClick} />
)

export function DescribeBlock() {
  const description = usePlanner((s) => s.description)
  const setDescription = usePlanner((s) => s.setDescription)
  const apply = usePlanner((s) => s.applyDescription)
  const parsed = usePlanner((s) => s.lastParse)
  const create = () => {
    apply()
    useUi.getState().setView('iso')
    document.getElementById('s3-view')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }
  return (
    <div className="sm-blk">
      <h3><em>1</em>Xonangizni tasvirlab bering</h3>
      <textarea className="inp" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Masalan: Yotoqxona 5x4 metr, shift 2.7, 2 ta deraza va 1 ta eshik" />
      <div className="s3-wrap">{EXAMPLES.map((e) => <Chip key={e} onClick={() => setDescription(tr(e))}><span className="s3-clip">{tr(e)}</span></Chip>)}</div>
      <button type="button" className="btn pri full" onClick={create}>3D dizayn yaratish</button>
      {parsed && (
        <div className="s3-wrap small">
          {parsed.chips.length ? parsed.chips.map((c) => <span key={c} className="tg gray">{c}</span>) : tr("Hech narsa aniqlanmadi — o'lchamni yozing (masalan 5x4 metr).")}
        </div>
      )}
    </div>
  )
}

export function RoomBlock() {
  const room = usePlanner((s) => s.room)
  const setRoom = usePlanner((s) => s.setRoom)
  const setStyle = usePlanner((s) => s.setStyle)
  const look = useLook()
  const wallColor = usePlanner((s) => s.wallColor)
  const setWallColor = usePlanner((s) => s.setWallColor)
  const setFloorType = usePlanner((s) => s.setFloorType)
  const accentOn = usePlanner((s) => s.accentOn)
  const setAccentOn = usePlanner((s) => s.setAccentOn)
  const relayout = usePlanner((s) => s.relayout)
  return (
    <div className="sm-blk">
      <h3><em>2</em>Xona parametrlari</h3>
      <div className="s3-wrap">{(Object.keys(ROOM_LABEL) as RoomType[]).map((r) => <Chip key={r} on={room.type === r} onClick={() => setRoom({ type: r })}>{tr(ROOM_LABEL[r])}</Chip>)}</div>
      <Field label="Uzunligi" value={room.w} min={1.5} max={12} onChange={(v) => setRoom({ w: v })} />
      <Field label="Eni" value={room.d} min={1.5} max={12} onChange={(v) => setRoom({ d: v })} />
      <Field label="Shift balandligi" value={room.h} min={2.2} max={4.5} onChange={(v) => setRoom({ h: v })} />
      <div className="field"><span>Uslub</span><div className="s3-wrap">{(Object.keys(STYLE_LABEL) as StyleId[]).map((s) => <Chip key={s} on={room.style === s} onClick={() => setStyle(s)}>{tr(STYLE_LABEL[s])}</Chip>)}</div></div>
      <div className="field"><span>Pol</span><div className="s3-wrap">{(Object.keys(FLOOR_LABEL) as FloorType[]).map((f) => <Chip key={f} on={look.floorType === f} onClick={() => setFloorType(f)}>{tr(FLOOR_LABEL[f])}</Chip>)}</div></div>
      <div className="field"><span>Devor rangi</span>
        <div className="s3-wrap">
          {wallSwatches.map((c) => <Swatch key={c} color={c} on={wallColor === c} onClick={() => setWallColor(c)} />)}
          <button type="button" className="rm" onClick={() => setWallColor(null)}>uslubniki</button>
        </div>
      </div>
      <label className="chk"><input type="checkbox" checked={accentOn} onChange={(e) => setAccentOn(e.target.checked)} /><span>Aksent devor (karavot / TV orqasida)</span></label>
      <button type="button" className="btn sec full" onClick={relayout}>Mebelni qayta joylashtirish</button>
    </div>
  )
}

export function OpeningsBlock() {
  const room = usePlanner((s) => s.room)
  const add = usePlanner((s) => s.addOpening)
  const update = usePlanner((s) => s.updateOpening)
  const remove = usePlanner((s) => s.removeOpening)
  return (
    <div className="sm-blk">
      <h3><em>3</em>Eshik va derazalar</h3>
      <div className="s3-wrap"><Chip onClick={() => add('door')}>+ Eshik</Chip><Chip onClick={() => add('window')}>+ Deraza</Chip></div>
      {room.openings.length === 0 && <p className="small muted s3-p">Hozircha yo‘q — yuqoridagi tugma bilan qo‘shing.</p>}
      {room.openings.map((o) => {
        const len = wallGeom(room, o.wall).length
        return (
          <div key={o.id} className="s3-box">
            <div className="s3-row">
              <b>{o.type === 'door' ? 'Eshik' : 'Deraza'}</b>
              <select className="inp s3-select" value={o.wall} onChange={(e) => update(o.id, { wall: e.target.value as WallId })}>
                {WALLS.map((w) => <option key={w} value={w}>{tr(WALL_LABEL[w])}</option>)}
              </select>
              <button type="button" className="rm" onClick={() => remove(o.id)}>O‘chirish</button>
            </div>
            <Field label="Chap burchakdan" value={o.offset} min={0.3} max={Math.max(0.5, len - 0.3)} step={0.05} onChange={(v) => update(o.id, { offset: v })} />
            <Field label="Kengligi" value={o.width} min={0.5} max={Math.max(0.6, Math.min(len - 0.3, 3))} step={0.05} onChange={(v) => update(o.id, { width: v })} />
          </div>
        )
      })}
    </div>
  )
}

export function FurnitureBlock() {
  const items = usePlanner((s) => s.items)
  const rotate = usePlanner((s) => s.rotateItem)
  const remove = usePlanner((s) => s.removeItem)
  const update = usePlanner((s) => s.updateItem)
  const addItem = usePlanner((s) => s.addItem)
  const selId = useUi((s) => s.selectedId)
  const sel = items.find((i) => i.id === selId)
  return (
    <div className="sm-blk">
      <h3><em>4</em>Mebel · {items.length} ta</h3>
      {sel ? (
        <div className="s3-box">
          <b>{tr(catalog[sel.kind].label)}</b>
          <span className="small muted">{catalog[sel.kind].size[0]} × {catalog[sel.kind].size[2]} m · sichqoncha bilan suring</span>
          <div className="s3-wrap">
            {itemSwatches.map((c) => <Swatch key={c} color={c} on={sel.color === c} onClick={() => update(sel.id, { color: c })} />)}
            {sel.color && <button type="button" className="rm" onClick={() => update(sel.id, { color: undefined })}>asl rang</button>}
          </div>
          <div className="g2">
            <button type="button" className="btn line sm" onClick={() => rotate(sel.id)}>Burish</button>
            <button type="button" className="btn line sm" onClick={() => { remove(sel.id); useUi.getState().select(null) }}>O‘chirish</button>
          </div>
        </div>
      ) : (
        <p className="small muted s3-p">Mebel ustiga bosing — rangini o‘zgartiring, buring yoki sichqoncha bilan suring.</p>
      )}
      <select className="inp" value="" aria-label="Mebel qo‘shish" onChange={(e) => { if (e.target.value) useUi.getState().select(addItem(e.target.value)) }}>
        <option value="">Mebel qo‘shish…</option>
        {Object.entries(kindsByGroup()).map(([g, ks]) => (
          <optgroup key={g} label={tr(g)}>{ks.map((k) => <option key={k} value={k}>{tr(catalog[k].label)}</option>)}</optgroup>
        ))}
      </select>
    </div>
  )
}

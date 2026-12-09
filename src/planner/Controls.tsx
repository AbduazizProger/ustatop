import { useT } from '../i18n'
import { DoorOpen, Plus, RotateCw, Trash2, Wand2 } from 'lucide-react'
import { catalog, kindsByGroup } from './catalog'
import { WALLS, wallGeom } from './geometry'
import { usePlanner, useLook } from './store'
import { itemSwatches, wallSwatches } from './styles'
import { FLOOR_LABEL, ROOM_LABEL, STYLE_LABEL, WALL_LABEL } from './types'
import type { FloorType, RoomType, StyleId, WallId } from './types'
import { useUi } from './ui'

const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(' ')

export function Field({ label, value, min, max, step = 0.1, unit = 'm', onChange }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void }) {
  const t = useT()
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-semibold text-ink-600">{t(label)}</span>
        <span className="flex items-center gap-1">
          <input
            type="number" inputMode="decimal" min={min} max={max} step={step} value={Number(value.toFixed(2))}
            onChange={(e) => { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) onChange(Math.min(max, Math.max(min, v))) }}
            className="tabular min-h-tap w-20 rounded-lg border-0 bg-ink-50 px-2 text-right text-sm font-semibold ring-1 ring-ink-200 focus:ring-2 focus:ring-ink-800"
          />
          <span className="text-xs text-ink-400">{t(unit)}</span>
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(parseFloat(e.target.value))} className="w-full accent-ink-800" />
    </div>
  )
}

const Card = ({ title, icon, children, aside }: { title: string; icon?: React.ReactNode; children: React.ReactNode; aside?: React.ReactNode }) => (
  <section className="card p-4">
    <div className="mb-3 flex items-center justify-between">
      <h3 className="flex items-center gap-2 text-sm font-bold text-ink-800">{icon}{title}</h3>
      {aside}
    </div>
    {children}
  </section>
)

const EXAMPLES = [
  'Yotoqxona 5x4 metr, shift 2.7, 2 ta deraza va 1 ta eshik. Zamonaviy.',
  'Mehmonxona uzunligi 6 m, eni 4.5 m, 2 ta deraza, klassik uslub',
  'Oshxona 3.5 x 3 metr, 1 ta deraza, 1 ta eshik',
  'Hammom 2.4 x 1.8 m, plitka',
  'Спальня 4 на 3.5, потолок 2.6, 1 окно, скандинавский',
  'Bolalar xonasi 12 kv.m, 1 deraza, loft',
]

export function DescribeCard() {
  const t = useT()
  const description = usePlanner((s) => s.description)
  const setDescription = usePlanner((s) => s.setDescription)
  const apply = usePlanner((s) => s.applyDescription)
  const parsed = usePlanner((s) => s.lastParse)
  return (
    <Card title={t("Xonangizni tasvirlab bering")} icon={<Wand2 size={16} className="text-ink-800" />}>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={4}
        className="input resize-none leading-relaxed"
        placeholder={t("Masalan: Yotoqxona 5x4 metr, shift 2.7, 2 ta deraza va 1 ta eshik")}
      />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {EXAMPLES.map((e) => (
          <button key={e} onClick={() => setDescription(t(e))} className="chip max-w-full truncate hover:bg-ink-100 hover:text-ink-800" title={t(e)}>
            {t(e).length > 34 ? t(e).slice(0, 33) + '…' : t(e)}
          </button>
        ))}
      </div>
      <button className="btn-primary mt-3 w-full" onClick={() => { apply(); useUi.getState().setView('iso'); document.getElementById('planner-view')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }) }}>
        <Wand2 size={16} /> {t("3D dizayn yaratish")}
      </button>
      {parsed && (
        <div className="mt-3 rounded-xl bg-ink-50 p-3 text-xs">
          <p className="mb-1.5 font-semibold text-ink-700">{parsed.chips.length ? t('Tushunganlarim:') : t("Hech narsa aniqlanmadi — o'lchamni yozing (masalan 5x4 metr).")}</p>
          <div className="flex flex-wrap gap-1.5">{parsed.chips.map((c) => <span key={c} className="chip bg-white">{c}</span>)}</div>
        </div>
      )}
    </Card>
  )
}

export function RoomCard() {
  const t = useT()
  const room = usePlanner((s) => s.room)
  const setRoom = usePlanner((s) => s.setRoom)
  const setStyle = usePlanner((s) => s.setStyle)
  const look = useLook()
  const wallColor = usePlanner((s) => s.wallColor)
  const setWallColor = usePlanner((s) => s.setWallColor)
  const floorType = usePlanner((s) => s.floorType)
  const setFloorType = usePlanner((s) => s.setFloorType)
  const accentOn = usePlanner((s) => s.accentOn)
  const setAccentOn = usePlanner((s) => s.setAccentOn)
  const relayout = usePlanner((s) => s.relayout)
  return (
    <Card title={t("Xona parametrlari")} aside={<span className="tabular text-xs font-semibold text-ink-500">{(room.w * room.d).toFixed(1)} {t("m²")}</span>}>
      <div className="grid grid-cols-3 gap-1.5">
        {(Object.keys(ROOM_LABEL) as RoomType[]).map((rt) => (
          <button key={rt} onClick={() => setRoom({ type: rt })} className={cx('min-h-tap rounded-xl px-2 text-xs font-semibold ring-1 transition', room.type === rt ? 'bg-brand-400 text-ink-800 ring-brand-400' : 'bg-white text-ink-600 ring-ink-200 hover:bg-ink-50')}>
            {t(ROOM_LABEL[rt])}
          </button>
        ))}
      </div>
      <div className="mt-4 space-y-3">
        <Field label="Uzunligi" value={room.w} min={1.5} max={12} onChange={(v) => setRoom({ w: v })} />
        <Field label="Eni" value={room.d} min={1.5} max={12} onChange={(v) => setRoom({ d: v })} />
        <Field label="Shift balandligi" value={room.h} min={2.2} max={4.5} onChange={(v) => setRoom({ h: v })} />
      </div>
      <p className="label mt-4">{t("Uslub")}</p>
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(STYLE_LABEL) as StyleId[]).map((s) => (
          <button key={s} onClick={() => setStyle(s)} className={room.style === s ? 'pill-on' : 'pill-off'}>
            {t(STYLE_LABEL[s])}
          </button>
        ))}
      </div>
      <p className="label mt-4">{t("Pol")}</p>
      <div className="flex flex-wrap gap-1.5">
        {(Object.keys(FLOOR_LABEL) as FloorType[]).map((f) => (
          <button key={f} onClick={() => setFloorType(f)} className={look.floorType === f ? 'pill-on' : 'pill-off'}>
            {t(FLOOR_LABEL[f])}
          </button>
        ))}
        {floorType && <button onClick={() => setFloorType(null)} className="inline-flex min-h-tap items-center text-xs font-semibold text-ink-500 underline">{t("tiklash")}</button>}
      </div>
      <p className="label mt-4">{t("Devor rangi")}</p>
      <div className="flex flex-wrap items-center gap-2">
        {wallSwatches.map((c) => (
          <button key={c} aria-label={c} aria-pressed={wallColor === c} onClick={() => setWallColor(c)} className="grid min-h-tap min-w-tap place-items-center"><span style={{ background: c }} className={cx('block h-8 w-8 rounded-full ring-2 ring-offset-2 transition', wallColor === c ? 'ring-ink-800' : 'ring-ink-100')} /></button>
        ))}
        <button onClick={() => setWallColor(null)} className="inline-flex min-h-tap items-center text-xs font-semibold text-ink-500 underline">{t("uslubniki")}</button>
      </div>
      <label className="mt-3 flex min-h-tap cursor-pointer items-center gap-3 text-sm text-ink-600">
        <input type="checkbox" checked={accentOn} onChange={(e) => setAccentOn(e.target.checked)} className="h-5 w-5 accent-ink-800" />
        {t('Aksent devor (karavot / TV orqasida)')}
      </label>
      <button onClick={relayout} className="btn-ghost mt-4 w-full"><RotateCw size={16} /> {t("Mebelni qayta joylashtirish")}</button>
    </Card>
  )
}

export function OpeningsCard() {
  const t = useT()
  const room = usePlanner((s) => s.room)
  const add = usePlanner((s) => s.addOpening)
  const update = usePlanner((s) => s.updateOpening)
  const remove = usePlanner((s) => s.removeOpening)
  return (
    <Card title={t("Eshik va derazalar")} icon={<DoorOpen size={16} className="text-ink-800" />}
      aside={<div className="flex gap-1.5"><button onClick={() => add('door')} className="chip hover:bg-brand-100"><Plus size={12} />{t("Eshik")}</button><button onClick={() => add('window')} className="chip hover:bg-brand-100"><Plus size={12} />{t("Deraza")}</button></div>}>
      <div className="space-y-3">
        {room.openings.length === 0 && <p className="text-sm text-ink-500">{t("Hozircha yo'q — yuqoridagi tugma bilan qo'shing.")}</p>}
        {room.openings.map((o) => {
          const len = wallGeom(room, o.wall).length
          return (
            <div key={o.id} className="rounded-xl bg-ink-50 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{o.type === 'door' ? t('Eshik') : t('Deraza')}</span>
                <select value={o.wall} onChange={(e) => update(o.id, { wall: e.target.value as WallId })} className="min-h-tap rounded-lg border-0 bg-white pl-2 pr-7 text-xs ring-1 ring-ink-200">
                  {WALLS.map((w) => <option key={w} value={w}>{t(WALL_LABEL[w])}</option>)}
                </select>
                <button onClick={() => remove(o.id)} aria-label={t("O'chirish")} className="grid min-h-tap min-w-tap place-items-center rounded-lg text-ink-500 hover:bg-white hover:text-danger"><Trash2 size={16} /></button>
              </div>
              <div className="mt-2 space-y-2">
                <Field label="Chap burchakdan" value={o.offset} min={0.3} max={Math.max(0.5, len - 0.3)} step={0.05} onChange={(v) => update(o.id, { offset: v })} />
                <Field label="Kengligi" value={o.width} min={0.5} max={Math.max(0.6, Math.min(len - 0.3, 3))} step={0.05} onChange={(v) => update(o.id, { width: v })} />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
}

export function FurnitureCard() {
  const t = useT()
  const items = usePlanner((s) => s.items)
  const room = usePlanner((s) => s.room)
  const rotate = usePlanner((s) => s.rotateItem)
  const remove = usePlanner((s) => s.removeItem)
  const update = usePlanner((s) => s.updateItem)
  const addItem = usePlanner((s) => s.addItem)
  const selId = useUi((s) => s.selectedId)
  const sel = items.find((i) => i.id === selId)
  const groups = kindsByGroup()
  void room
  return (
    <Card title={t("Mebel")} aside={<span className="text-xs text-ink-500">{items.length} {t("ta buyum")}</span>}>
      {sel ? (
        <div className="rounded-xl bg-ink-50 p-3 ring-1 ring-ink-100">
          <p className="text-sm font-bold">{t(catalog[sel.kind].label)}</p>
          <p className="mb-2 text-xs text-ink-500">{catalog[sel.kind].size[0]} × {catalog[sel.kind].size[2]} {t("m · sichqoncha bilan suring")}</p>
          <div className="mb-2 flex flex-wrap gap-2">
            {itemSwatches.map((c) => <button key={c} aria-label={c} aria-pressed={sel.color === c} onClick={() => update(sel.id, { color: c })} className="grid min-h-tap min-w-tap place-items-center"><span style={{ background: c }} className={cx('block h-7 w-7 rounded-full ring-2 ring-offset-1', sel.color === c ? 'ring-ink-800' : 'ring-white')} /></button>)}
            {sel.color && <button onClick={() => update(sel.id, { color: undefined })} className="inline-flex min-h-tap items-center text-xs font-semibold text-ink-500 underline">{t("asl rang")}</button>}
          </div>
          <div className="flex gap-2">
            <button onClick={() => rotate(sel.id)} className="btn-ghost flex-1"><RotateCw size={14} /> {t("Burish")}</button>
            <button onClick={() => { remove(sel.id); useUi.getState().select(null) }} className="btn-ghost flex-1 !text-danger"><Trash2 size={14} /> {t("O'chirish")}</button>
          </div>
        </div>
      ) : (
        <p className="rounded-xl bg-ink-50 p-3 text-sm text-ink-500">{t("Mebel ustiga bosing — rangini o'zgartiring, buring yoki sichqoncha bilan suring.")}</p>
      )}
      <label className="label mt-4">{t("Mebel qo'shish")}</label>
      <select
        className="input" value=""
        onChange={(e) => { if (e.target.value) { const id = addItem(e.target.value); useUi.getState().select(id) } }}
      >
        <option value="">{t("Tanlang…")}</option>
        {Object.entries(groups).map(([g, ks]) => (
          <optgroup key={g} label={t(g)}>{ks.map((k) => <option key={k} value={k}>{t(catalog[k].label)}</option>)}</optgroup>
        ))}
      </select>
    </Card>
  )
}


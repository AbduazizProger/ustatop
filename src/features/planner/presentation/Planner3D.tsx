import { Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { money as som } from '../../../shared/lib/format'
import { useMasters } from '../../masters/presentation/masterStore'
import type { SpecId } from '../../masters/domain/entities'
import { uzType as tr } from '../../../shared/lib/format'
import { catalog } from '../domain/catalog'
import { estimate } from '../domain/estimate'
import { Scene, type SceneHandle } from './Scene'
import { useLook, usePlanner } from './store'
import { ROOM_LABEL } from '../domain/types'
import type { RoomType } from '../domain/types'
import { useUi, type ViewId } from './ui'
import { DescribeBlock, FurnitureBlock, OpeningsBlock, RoomBlock } from './Controls'

const VIEWS: [ViewId, string][] = [['iso', '3D'], ['top', 'Reja'], ['inside', 'Ichkaridan']]

/** specialist keys used by the "Ustalar" page of the app */
const TRADES: Record<RoomType, [SpecId, string][]> = {
  bedroom: [['gkl', 'Gipsokarton ustasi'], ['boyoqchi', 'Bo‘yoqchi'], ['elektrik', 'Elektrik']],
  living: [['gkl', 'Gipsokarton ustasi'], ['boyoqchi', 'Bo‘yoqchi'], ['elektrik', 'Elektrik']],
  kitchen: [['kafel', 'Kafel ustasi'], ['santexnik', 'Santexnik'], ['elektrik', 'Elektrik'], ['boyoqchi', 'Bo‘yoqchi']],
  bathroom: [['kafel', 'Kafel ustasi'], ['santexnik', 'Santexnik'], ['elektrik', 'Elektrik']],
  kids: [['boyoqchi', 'Bo‘yoqchi'], ['elektrik', 'Elektrik'], ['brigada', 'Ta’mir brigadasi']],
  office: [['elektrik', 'Elektrik'], ['boyoqchi', 'Bo‘yoqchi'], ['gkl', 'Gipsokarton ustasi']],
}

const GROUPS = [['material', 'Materiallar'], ['work', 'Usta xizmati'], ['furniture', 'Mebel']] as const

export default function Planner3D() {
  const showMasters = useMasters((s) => s.show)
  const room = usePlanner((s) => s.room)
  const items = usePlanner((s) => s.items)
  const warnings = usePlanner((s) => s.warnings)
  const look = useLook()
  const view = useUi((s) => s.view)
  const setView = useUi((s) => s.setView)
  const scene = useRef<SceneHandle>(null)
  const est = estimate(room, items, look.floorType)

  const shot = () => {
    const url = scene.current?.screenshot()
    if (!url) return
    const a = document.createElement('a')
    a.href = url
    a.download = `stroy-${room.type}-${room.w}x${room.d}.png`
    a.click()
  }

  return (
    <div className="s3">
      <div className="s3-form sm-form">
        <DescribeBlock />
        <RoomBlock />
        <OpeningsBlock />
        <FurnitureBlock />
      </div>

      <div className="s3-main">
        <div className="s3-view" id="s3-view">
          <Suspense fallback={null}><Scene ref={scene} /></Suspense>
          <div className="seg s3-tl">
            {VIEWS.map(([id, label]) => <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>{label}</button>)}
          </div>
          <button type="button" className="btn line sm s3-tr" onClick={shot}>Rasmga olish</button>
          <div className="s3-br num">{tr(ROOM_LABEL[room.type])} · {room.w.toFixed(1)} × {room.d.toFixed(1)} m</div>
        </div>

        {warnings.length > 0 && <div className="note warn"><span>{warnings.map((w) => <span key={w} className="s3-line">{tr(w)}</span>)}</span></div>}

        <div className="sm-sum">
          <small>3D loyiha bo‘yicha taxminiy smeta · {est.floorArea.toFixed(1).replace('.', ',')} m²</small>
          <div className="big num">{som(est.total)} so‘m</div>
          <div className="rows">
            <div><span>Materiallar</span><b className="num">{som(est.materials)}</b></div>
            <div><span>Usta xizmati</span><b className="num">{som(est.work)}</b></div>
            <div><span>Mebel</span><b className="num">{som(est.furniture)}</b></div>
          </div>
          <div className="acts"><Link className="btn pri" to="/elon">Shu loyiha bilan usta topish</Link></div>
        </div>

        {GROUPS.map(([g, title]) => {
          const lines = est.lines.filter((l) => l.group === g)
          if (!lines.length) return null
          return (
            <div key={g} className="sm-sec">
              <div className="sm-sec-h"><b>{title}</b><span className="num">{som(lines.reduce((a, l) => a + l.total, 0))} so‘m</span></div>
              {lines.map((l) => (
                <div key={l.label} className="sr wk"><span /><div><div className="n">{l.label}</div><div className="q num">{l.qty}</div></div><div className="tt num">{som(l.total)}</div></div>
              ))}
            </div>
          )
        })}

        <div className="sm-blk">
          <h3>Qaysi ustalar kerak?</h3>
          <div className="s3-wrap">
            {TRADES[room.type].map(([spec, name]) => <Link key={spec} className="chip" to="/ustalar" onClick={() => showMasters('masters', spec)}>{name}</Link>)}
          </div>
          <p className="small muted s3-p">Narxlar yo‘l-yo‘riq uchun. Mebel: {items.length} ta buyum{items.length ? ` (${[...new Set(items.map((i) => tr(catalog[i.kind].label)))].join(', ')})` : ''}.</p>
        </div>
      </div>
    </div>
  )
}

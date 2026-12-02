import { useT } from '../i18n'
import { AlertTriangle, Camera, Box, Eye, Grid2x2, Hand, Home, Receipt } from 'lucide-react'
import { Suspense, useRef } from 'react'
import { Link } from 'react-router-dom'
import { CategoryIcon } from '../components/CategoryIcon'
import { categoryById } from '../data/categories'
import { som } from '../lib/format'
import { DescribeCard, FurnitureCard, OpeningsCard, RoomCard } from '../planner/Controls'
import { estimate } from '../planner/estimate'
import { Scene } from '../planner/Scene'
import type { SceneHandle } from '../planner/Scene'
import { useLook, usePlanner } from '../planner/store'
import { ROOM_LABEL, ROOM_TRADES } from '../planner/types'
import { useUi } from '../planner/ui'
import type { ViewId } from '../planner/ui'

const VIEWS: { id: ViewId; label: string; icon: typeof Box }[] = [
  { id: 'iso', label: '3D', icon: Box },
  { id: 'top', label: 'Reja', icon: Grid2x2 },
  { id: 'inside', label: 'Ichkaridan', icon: Eye },
]

export default function Dizayn() {
  const t = useT()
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
    a.download = `ustatop-${room.type}-${room.w}x${room.d}.png`
    a.click()
  }

  return (
    <div className="mx-auto max-w-[1500px] px-4 py-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold md:text-3xl"><Box className="text-brand-500" />{t("3D interyer dizayn")}</h1>
          <p className="mt-1 text-sm text-ink-500">{t("Xona o'lchamlarini yozing — mebel avtomatik joylashtiriladi. Keyin o'zingiz suring va ranglarni o'zgartiring.")}</p>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[360px_1fr]">
        <div className="order-2 space-y-4 lg:order-1 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
          <DescribeCard />
          <RoomCard />
          <OpeningsCard />
          <FurnitureCard />
        </div>

        <div className="order-1 space-y-5 lg:order-2">
          <div id="planner-view" className="card relative h-[62vh] min-h-[420px] overflow-hidden lg:h-[calc(100vh-11rem)]">
            <Suspense fallback={null}><Scene ref={scene} /></Suspense>
            <div className="absolute left-3 top-3 flex gap-1 rounded-xl bg-white/90 p-1 shadow-card backdrop-blur">
              {VIEWS.map((v) => (
                <button key={v.id} onClick={() => setView(v.id)} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold sm:gap-1.5 sm:px-3 transition ${view === v.id ? 'bg-ink-900 text-white' : 'text-ink-600 hover:bg-ink-100'}`}>
                  <v.icon size={14} />{t(v.label)}
                </button>
              ))}
            </div>
            <button onClick={shot} aria-label={t("Rasmga olish")} className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-xl bg-white/90 px-3 py-2 text-xs font-bold shadow-card backdrop-blur hover:bg-white"><Camera size={14} /><span className="hidden sm:inline">{t("Rasmga olish")}</span></button>
            <div className="absolute bottom-3 left-3 hidden items-center gap-2 rounded-xl sm:flex bg-ink-900/80 px-3 py-1.5 text-xs text-white backdrop-blur">
              <Hand size={13} /> {t("Aylantirish: sichqoncha · Mebel: bosib suring")}
            </div>
            <div className="absolute bottom-3 right-3 rounded-xl bg-white/90 px-3 py-1.5 text-xs font-semibold shadow-card backdrop-blur">
              {t(ROOM_LABEL[room.type])} · {room.w.toFixed(1)} × {room.d.toFixed(1)} {t('m')} · {(room.w * room.d).toFixed(1)} {t("m²")}
            </div>
          </div>

          {warnings.length > 0 && (
            <div className="flex gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
              <AlertTriangle className="mt-0.5 shrink-0" size={18} />
              <ul className="space-y-0.5">{warnings.map((w) => <li key={w}>{t(w)}</li>)}</ul>
            </div>
          )}

          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <section className="card p-5">
              <h2 className="mb-1 flex items-center gap-2 font-bold"><Receipt size={18} className="text-brand-600" />{t("Taxminiy smeta")}</h2>
              <p className="mb-4 text-xs text-ink-400">{t('Devor')} {est.wallArea.toFixed(0)} {t('m²')} · {t('pol')} {est.floorArea.toFixed(1)} {t('m²')} · {t('perimetr')} {est.perimeter.toFixed(1)} {t('m')}. {t("Narxlar yo'l-yo'riq uchun.")}</p>
              {(['material', 'work', 'furniture'] as const).map((g) => (
                <div key={g} className="mb-3">
                  <p className="label">{g === 'material' ? t('Materiallar') : g === 'work' ? t('Usta xizmati') : t('Mebel')}</p>
                  <ul className="divide-y divide-ink-100 text-sm">
                    {est.lines.filter((l) => l.group === g).map((l) => (
                      <li key={l.label} className="flex items-center justify-between gap-3 py-1.5"><span className="text-ink-600">{l.label} <span className="text-ink-400">· {l.qty}</span></span><span className="shrink-0 font-semibold">{som(l.total)}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                {[['Materiallar', est.materials], ['Usta', est.work], ['Mebel', est.furniture]].map(([l, v]) => <div key={l as string} className="rounded-xl bg-ink-50 p-2"><p className="text-ink-400">{t(l as string)}</p><p className="font-bold">{som(v as number)}</p></div>)}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-ink-900 px-4 py-3 text-white"><span className="text-sm">{t("Jami")}</span><span className="text-lg font-extrabold text-brand-300">{som(est.total)}</span></div>
            </section>

            <section className="card p-5">
              <h2 className="mb-1 flex items-center gap-2 font-bold"><Home size={18} className="text-brand-600" />{t("Qaysi ustalar kerak?")}</h2>
              <p className="mb-4 text-xs text-ink-400">{t(ROOM_LABEL[room.type])} {t("ta'miri uchun tavsiya etiladi")}</p>
              <ul className="space-y-2">
                {ROOM_TRADES[room.type].map((id) => {
                  const c = categoryById(id)
                  if (!c) return null
                  return (
                    <li key={id}>
                      <Link to={`/ustalar?kategoriya=${id}`} className="flex items-center gap-3 rounded-xl p-2.5 ring-1 ring-ink-100 transition hover:bg-brand-50 hover:ring-brand-200">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-100 text-brand-700"><CategoryIcon name={c.icon} size={18} /></span>
                        <span className="flex-1"><span className="block text-sm font-semibold">{t(c.name)}</span><span className="block text-xs text-ink-400">{som(c.from)} / {t(c.unit)} {t("dan")}</span></span>
                        <span className="text-ink-300">→</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <Link to="/buyurtma/yangi?dizayn=1" className="btn-primary mt-4 w-full">{t("Shu loyiha bo'yicha buyurtma berish")}</Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

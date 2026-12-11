import { lazy, Suspense, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCatalog } from '../../../app/services'
import { millions, quantity } from '../../../shared/lib/format'
import { Empty, PageHeader, Segmented, sum } from '../../../shared/ui/primitives'
import { toast } from '../../../shared/ui/toast'
import { calculateEstimate } from '../domain/calculate'
import { EstimateForm } from './EstimateForm'
import { EstimateResult } from './EstimateResult'
import { useEstimate } from './estimateStore'

// three.js is only downloaded when the 3D tab is opened
const Planner3D = lazy(() => import('../../planner/presentation/Planner3D'))

function Calculator() {
  const catalog = useCatalog()
  const input = useEstimate((s) => s.input)
  const overrides = useEstimate((s) => s.overrides)
  return (
    <div className="sm-wrap">
      <EstimateForm />
      <EstimateResult estimate={calculateEstimate(catalog, input, overrides)} />
    </div>
  )
}

export function EstimatePage() {
  const [mode, setMode] = useState<'calc' | '3d'>('calc')
  return (
    <>
      <PageHeader title="Ta’mir smetasi" subtitle="Ichki pardoz: materiallar miqdori, katalog narxlari va ishlar qiymati" />
      <div className="sm-mode"><Segmented label="Smeta turi" options={[['calc', 'Kalkulyator'], ['3d', '3D smeta']]} value={mode} onChange={setMode} /></div>
      {mode === 'calc' ? <Calculator /> : <Suspense fallback={<p className="muted">3D yuklanmoqda…</p>}><Planner3D /></Suspense>}
    </>
  )
}

export function SavedEstimatesPage() {
  const catalog = useCatalog()
  const navigate = useNavigate()
  const { saved, open, remove } = useEstimate()
  return (
    <>
      <PageHeader title="Saqlangan smetalar" subtitle="Ochib o‘zgartirish yoki savatga qo‘shish mumkin" />
      {saved.length ? (
        <div className="bgrid">
          {saved.map((x) => {
            const e = calculateEstimate(catalog, x.input, x.overrides)
            const floor = x.input.floor === 'laminat' ? 'Laminat' : x.input.floor === 'kafel' ? 'Keramogranit' : 'Polsiz'
            return (
              <div key={x.id} className="smc">
                <div className="smc-h"><div><b>{x.title}</b><div className="small muted">{x.date} · {quantity(e.area)} m² · {e.sections.length} bo‘lim</div></div><span className="tg gray">{x.input.wallFinish === 'oboi' ? 'Oboi' : 'Bo‘yoq'} · {floor}</span></div>
                <div className="big num">{sum(e.total)}</div>
                <div className="small muted">Materiallar {millions(e.materials)} · ishlar {millions(e.work)} · narxlar bugungi katalog bo‘yicha</div>
                <div className="acts2">
                  <button type="button" className="btn navy sm" onClick={() => { open(x.id); navigate('/smeta') }}>Ochish</button>
                  <button type="button" className="lnk" style={{ color: 'var(--red)' }} onClick={() => { remove(x.id); toast('Smeta o‘chirildi') }}>O‘chirish</button>
                </div>
              </div>
            )
          })}
        </div>
      ) : <Empty title="Saqlangan smeta yo‘q">Smetani hisoblang va «Smetani saqlash» tugmasini bosing.<br /><Link className="btn pri" to="/smeta">Smeta hisoblash</Link></Empty>}
    </>
  )
}

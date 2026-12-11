import type { ReactNode } from 'react'
import { quantity } from '../../../shared/lib/format'
import { Segmented } from '../../../shared/ui/primitives'
import { wallArea, type EstimateInput } from '../domain/input'
import { useEstimate } from './estimateStore'

type NumberKey = 'area' | 'height' | 'rooms' | 'baths' | 'doorCount'
type BooleanKey = 'screed' | 'bath' | 'apron' | 'doors' | 'works' | 'electrics' | 'plumbing'

function NumberField({ field, label, unit, step = 1 }: { field: NumberKey; label: string; unit: string; step?: number }) {
  const value = useEstimate((s) => s.input[field])
  const set = useEstimate((s) => s.set)
  const change = (raw: string) => {
    const v = parseFloat(raw)
    set({ [field]: Number.isNaN(v) ? 0 : Math.max(0, Math.min(v, field === 'area' ? 600 : 50)) })
  }
  return (
    <label className="field"><span>{label}</span>
      <div className="unit-inp"><input className="inp num" type="number" inputMode="decimal" min="0" step={step} value={value} onChange={(e) => change(e.target.value)} /><em>{unit}</em></div>
    </label>
  )
}

function Check({ field, label, hint }: { field: BooleanKey; label: string; hint?: string }) {
  const on = useEstimate((s) => s.input[field])
  const set = useEstimate((s) => s.set)
  return (
    <label className="chk"><input type="checkbox" checked={on} onChange={(e) => set({ [field]: e.target.checked })} /> <span>{label}{hint && <><br /><small className="muted">{hint}</small></>}</span></label>
  )
}

function Cards<K extends 'level' | 'floor'>({ field, options }: { field: K; options: [EstimateInput[K], string, string][] }) {
  const value = useEstimate((s) => s.input[field])
  const set = useEstimate((s) => s.set)
  return (
    <div className="optg">
      {options.map(([id, title, hint]) => (
        <button type="button" key={id} className="ob" aria-pressed={value === id} onClick={() => set({ [field]: id })}><b>{title}</b>{hint && <small>{hint}</small>}</button>
      ))}
    </div>
  )
}

const Block = ({ number, title, children }: { number: number; title: string; children: ReactNode }) => (
  <div className="sm-blk"><h3><em>{number}</em>{title}</h3>{children}</div>
)

export function EstimateForm() {
  const input = useEstimate((s) => s.input)
  const set = useEstimate((s) => s.set)
  return (
    <div className="sm-form">
      <Block number={1} title="Xonadon">
        <div className="g2">
          <NumberField field="area" label="Pol maydoni" unit="m²" />
          <NumberField field="height" label="Shift balandligi" unit="m" step={0.1} />
          <NumberField field="rooms" label="Xonalar (oshxona, yo‘lak bilan)" unit="ta" />
          <NumberField field="baths" label="Hammom va hojatxona" unit="ta" />
        </div>
        <div className="calc-area"><span>Devorlar yuzasi (taxminan)</span><b className="num">{quantity(wallArea(input))} m²</b></div>
      </Block>
      <Block number={2} title="Devorlar">
        <div className="field"><span>Tekislash</span><Cards field="level" options={[['gips', 'Gipsli shtukaturka', 'quruq xonalar · 1 sm'], ['sement', 'Sement shtukaturka', 'nam xonalar · 1,2 sm'], ['none', 'Kerak emas', 'devorlar tekis']]} /></div>
        <div className="field"><span>Pardoz</span><Segmented options={[['boyoq', 'Bo‘yoq'], ['oboi', 'Oboi']]} value={input.wallFinish} onChange={(wallFinish) => set({ wallFinish })} /></div>
      </Block>
      <Block number={3} title="Shift">
        <Segmented options={[['boyoq', 'Tekislash va bo‘yash'], ['gkl', 'Gipsokarton shift']]} value={input.ceiling} onChange={(ceiling) => set({ ceiling })} />
      </Block>
      <Block number={4} title="Pol">
        <Check field="screed" label="Styajka quyish, 5 sm" />
        <div className="field"><span>Qoplama</span><Cards field="floor" options={[['laminat', 'Laminat', 'podlojka va plintus bilan'], ['kafel', 'Keramogranit', 'butun pol'], ['none', 'Kerak emas', '']]} /></div>
      </Block>
      <Block number={5} title="Hammom, oshxona, eshiklar">
        <Check field="bath" label="Hammomni kafel bilan qoplash" hint="devor va pol" />
        <Check field="apron" label="Oshxona fartugi" hint="3 m² kafel" />
        <Check field="doors" label="Ichki eshiklarni almashtirish" />
        {input.doors && <NumberField field="doorCount" label="Eshiklar soni" unit="dona" />}
      </Block>
      <Block number={6} title="Qo‘shimcha">
        <Check field="works" label="Ish haqini ham hisoblash" hint="Toshkentdagi o‘rtacha usta narxlari" />
        <Check field="electrics" label="Elektr montaji" hint="taxminiy, katalogsiz" />
        <Check field="plumbing" label="Santexnika" hint="taxminiy, katalogsiz" />
      </Block>
    </div>
  )
}

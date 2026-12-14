import { useState } from 'react'
import { fmt, som } from '../../../shared/lib/format'
import { PageHead } from '../../../shared/ui/controls'
import { Icon } from '../../../shared/ui/Icon'
import { toast } from '../../../shared/ui/toast'
import { useStore } from '../../store/presentation/storeStore'
import { useFinance } from './financeStore'

export default function FinancePage() {
  const { balance, payouts } = useFinance()
  const store = useStore((s) => s.store)
  const [open, setOpen] = useState<string | null>(payouts[0]?.document ?? null)
  return (
    <>
      <PageHead small={`${store.name} · faqat egasi uchun`} title="Moliya" />
      <div className="two">
        <div className="stack">
          <div className="bal">
            <small>To‘lovga</small>
            <div className="big num">{som(balance.payable)}</div>
            <div className="row"><span className="tg y">{balance.payDate}</span>haftada bir marta to‘lanadi</div>
          </div>
          <div className="grid2">
            <div className="card stat"><small>Yetkazilishi kutilmoqda</small><div className="mid num">{fmt(balance.pending)}</div><p className="small muted">{balance.pendingNote}</p></div>
            <div className="card stat"><small>Qaytarish uchun ushlab qolingan</small><div className="mid num">{fmt(balance.held)}</div><p className="small muted">{balance.heldNote}</p></div>
          </div>
          <div className="card">«To‘lovga» — mijozga topshirilgan buyurtmalardagi sizning narxlaringiz yig‘indisi, qaytarishlar ayirilgan holda. Platforma ustamasi bu summaga kirmaydi va undan ayirilmaydi.</div>
          <div className="card">
            <div className="row between"><b>Hisob raqam</b><button type="button" className="lnk" onClick={() => toast('Rekvizitni o‘zgartirish hali ishga tushmagan')}>O‘zgartirish</button></div>
            <div className="kv mt10">
              <div><small>Bank</small><b>{store.bank}</b></div>
              <div><small>MFO</small><b className="num">{store.mfo}</b></div>
              <div className="span-all"><small>Hisob raqami</small><b className="num">{store.account}</b></div>
            </div>
          </div>
        </div>
        <div className="card">
          <b className="card-head">To‘lovlar tarixi</b>
          {payouts.map((p) => {
            const expanded = open === p.document
            return (
              <div key={p.document}>
                <button type="button" className="pay-h" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : p.document)}>
                  <span><b className="num">{som(p.sum)}</b><small>{p.date} · {p.orderCount} buyurtma</small></span>
                  <span className="row"><span className="tg ok">To‘langan</span><b className="pm">{expanded ? '−' : '+'}</b></span>
                </button>
                {expanded && (
                  <div className="pay-d">
                    {p.orders.map((o) => <div key={o.no}><span>Buyurtma №{o.no}</span><b className="num">{fmt(o.sum)}</b></div>)}
                    <span className="small muted">va yana {p.orderCount - p.orders.length} ta buyurtma · to‘lov topshiriqnomasi №{p.document}</span>
                  </div>
                )}
              </div>
            )
          })}
          <button type="button" className="btn sec full mt14" onClick={() => toast('Hisobot fayli hali yaratilmaydi')}><Icon name="xls" size={18} /> Noyabr oyi hisoboti, Excel</button>
        </div>
      </div>
    </>
  )
}

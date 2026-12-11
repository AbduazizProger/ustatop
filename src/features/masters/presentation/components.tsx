import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useServices } from '../../../app/services'
import { rating } from '../../../shared/lib/format'
import { Icon, Star } from '../../../shared/ui/Icon'
import { Illustration } from '../../../shared/ui/Illustration'
import { Sheet } from '../../../shared/ui/Sheet'
import { toast } from '../../../shared/ui/toast'
import type { Master, SpecId } from '../domain/entities'

const PORTFOLIO_ART: Partial<Record<SpecId, string>> = { elektrik: 'cable', santexnik: 'faucet', boyoqchi: 'bucket:#FFC800' }

export function MasterSheet({ master: m, onClose }: { master: Master; onClose: () => void }) {
  const { directory } = useServices()
  return (
    <Sheet title={m.name} subtitle={`${directory.specialties[m.spec]} · ${m.district} tumani`} onClose={onClose}>
      <div className="uc-stats" style={{ marginBottom: 12 }}>
        <span><Star /> {rating(m.rating)} · {m.reviewCount} sharh</span><span>{m.years} yil tajriba</span><span>{m.jobs} ta ish</span>
        {m.verified && <span className="tg ok"><Icon name="shield" size={12} stroke={2.2} /> Hujjatlari tekshirilgan</span>}
      </div>
      <p className="small" style={{ margin: '0 0 12px' }}>{m.about}</p>
      <h4 style={{ fontSize: 14, marginBottom: 4 }}>Xizmatlar va narxlar</h4>
      <div className="svc">{m.services.map((s) => <div key={s.name}><span>{s.name}</span><b className="num">{s.price}</b></div>)}</div>
      <h4 style={{ fontSize: 14, margin: '14px 0 8px' }}>Ishlaridan</h4>
      <div className="port">{['tile', 'brick', 'window'].map((art) => <i key={art}><Illustration art={PORTFOLIO_ART[m.spec] ?? art} /></i>)}</div>
      <div className="note" style={{ marginTop: 12 }}><Icon name="phone" size={18} /><span>Telefon raqami taklif yuborilgandan keyin ochiladi.</span></div>
      <div className="g2" style={{ marginTop: 12 }}>
        <button type="button" className="btn sec" onClick={() => toast('Yozishmalar tez orada ishga tushadi')}><Icon name="chat" size={18} /> Yozish</button>
        <Link className="btn pri" to="/elon" onClick={onClose}>Taklif so‘rash</Link>
      </div>
    </Sheet>
  )
}

export function MasterList({ masters }: { masters: Master[] }) {
  const { directory } = useServices()
  const [open, setOpen] = useState<Master | null>(null)
  return (
    <div className="ulist">
      {masters.map((m) => (
        <button type="button" key={m.id} className="uc" onClick={() => setOpen(m)}>
          <div className="uc-top">
            <span className="av">{m.initials}</span>
            <div><b>{m.name} {m.verified && <span className="ver" title="Tekshirilgan"><Icon name="check" size={10} stroke={3} /></span>}</b><small>{directory.specialties[m.spec]} · {m.district}</small></div>
          </div>
          <div className="uc-stats"><span><Star size={12} /> {rating(m.rating)} ({m.reviewCount})</span><span><Icon name="clock" size={13} /> {m.years} yil</span><span><Icon name="check" size={13} /> {m.jobs} ta ish</span></div>
          <div className="uc-price"><b>{m.priceFrom}</b><Icon name="right" size={16} /></div>
        </button>
      ))}
      {!masters.length && <div className="empty">Bu yo‘nalishda usta topilmadi</div>}
      {open && <MasterSheet master={open} onClose={() => setOpen(null)} />}
    </div>
  )
}

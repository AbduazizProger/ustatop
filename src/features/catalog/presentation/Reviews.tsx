import { useState } from 'react'
import { useServices } from '../../../app/services'
import { rating } from '../../../shared/lib/format'
import { Icon, Stars } from '../../../shared/ui/Icon'
import { ReviewSheet } from '../../orders/presentation/sheets'
import { useRequireAuth } from '../../account/presentation/auth'
import type { Product } from '../domain/entities'

/** share of 5★…1★ marks, approximated from the average */
function distribution(average: number) {
  const raw = [Math.max(0.35, 0.5 + (average - 4.4) * 1.4), 0.26, 0.08, 0.03, 0.02]
  const total = raw.reduce((a, b) => a + b, 0)
  return raw.map((x) => Math.round((x / total) * 100))
}

export function Reviews({ product: p }: { product: Product }) {
  const { catalog, content } = useServices()
  const [writing, setWriting] = useState(false)
  const requireAuth = useRequireAuth()
  const bases = catalog.offers(p.id).map((o) => catalog.base(o.baseId).short)
  const reviews = [0, 1, 2].map((i) => content.reviews[(p.id + i * 2) % content.reviews.length])
  const shares = distribution(p.rating)
  return (
    <>
      <div className="step-h"><h2>Sharhlar · {p.reviewCount}</h2><button type="button" className="more" onClick={() => { if (!requireAuth(`/mahsulot/${p.id}`)) setWriting(true) }}>Sharh yozish <Icon name="right" size={15} /></button></div>
      <div className="rev-sum">
        <div style={{ textAlign: 'center' }}><div className="big num">{rating(p.rating)}</div><Stars value={Math.round(p.rating)} size={13} /><div className="small muted">{p.reviewCount} ta baho</div></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {shares.map((share, i) => <div key={i} className="rbar"><span>{5 - i}</span><i><em style={{ width: `${share}%` }} /></i><span className="num">{share}%</span></div>)}
        </div>
      </div>
      <div>
        {reviews.map((r, i) => (
          <div key={r.author} className="rev">
            <div className="rev-h"><b>{r.author}</b><span className="muted">{r.when}</span></div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', marginTop: 4 }}><Stars value={r.stars} /><span className="tg ok">Tasdiqlangan xarid · {bases[i % bases.length]} skladi</span></div>
            <p>{r.text}</p>
          </div>
        ))}
      </div>
      {writing && <ReviewSheet title={p.name} onClose={() => setWriting(false)} />}
    </>
  )
}

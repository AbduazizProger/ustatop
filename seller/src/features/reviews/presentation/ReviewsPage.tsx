import { useState } from 'react'
import { decimal } from '../../../shared/lib/format'
import { Note, PageHead } from '../../../shared/ui/controls'
import { Stars } from '../../../shared/ui/Icon'
import { toast } from '../../../shared/ui/toast'
import { useStore, useStoreLine } from '../../store/presentation/storeStore'
import type { Review } from '../domain/entities'
import { useReviews } from './reviewStore'

function ReviewCard({ review }: { review: Review }) {
  const reply = useReviews((s) => s.reply)
  const storeName = useStore((s) => s.store.name)
  const [text, setText] = useState('')
  const send = () => {
    if (!text.trim()) return toast('Javob matnini yozing')
    reply(review.id, text.trim())
    toast('Javob chop etildi')
  }
  return (
    <div className="rv">
      <div className="rv-h"><b>{review.author}</b><span className="muted">{review.date}</span></div>
      <Stars value={review.rating} />
      <p>{review.text}</p>
      {review.reply
        ? <div className="reply"><b>{storeName} javobi</b>{review.reply}</div>
        : <>
          <label className="field"><span className="small">Javob</span><textarea className="inp" placeholder="Rahmat! …" value={text} onChange={(e) => setText(e.target.value)} /></label>
          <button type="button" className="btn sec sm start" onClick={send}>Javob yuborish</button>
        </>}
    </div>
  )
}

export default function ReviewsPage() {
  const reviews = useReviews((s) => s.reviews)
  const store = useStore((s) => s.store)
  const line = useStoreLine()
  return (
    <>
      <PageHead small={line} title="Sharhlar" back />
      <div className="stack">
        <div className="card rate">
          <div className="big">{decimal(store.rating)}</div>
          <div><Stars value={Math.round(store.rating)} size={20} /><p className="small muted mt6">{store.reviewCount} ta sharh · 30 kunda 0 rad, 1 kechikish</p></div>
        </div>
        <Note icon="info">Sharhga ochiq va xushmuomala javob yozing: javobni barcha xaridorlar ko‘radi.</Note>
        {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
      </div>
    </>
  )
}

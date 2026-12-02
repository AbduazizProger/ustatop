import { Star } from 'lucide-react'

export function Rating({ value, reviews, size = 14 }: { value: number; reviews?: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink-800">
      <Star size={size} className="fill-brand-400 text-brand-400" />
      {value.toFixed(1)}
      {reviews !== undefined && <span className="font-normal text-ink-400">({reviews})</span>}
    </span>
  )
}

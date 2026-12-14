import { useEffect, useRef } from 'react'
import { digits } from '../../../shared/lib/format'

/** one box per digit; typing moves forward, Backspace moves back, pasting fills all */
export function OtpInput({ length, value, onChange }: { length: number; value: string; onChange: (value: string) => void }) {
  const boxes = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => { boxes.current[0]?.focus() }, [])
  const focus = (i: number) => boxes.current[Math.max(0, Math.min(i, length - 1))]?.focus()

  return (
    <div className="otp">
      {Array.from({ length }, (_, i) => (
        <input
          key={i}
          ref={(el) => { boxes.current[i] = el }}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          aria-label={`${i + 1}-raqam`}
          value={value[i] ?? ''}
          onFocus={(e) => e.target.select()}
          onChange={(e) => {
            const typed = digits(e.target.value)
            const next = (value.slice(0, i) + typed + value.slice(i + typed.length)).slice(0, length)
            onChange(next)
            if (typed) focus(i + typed.length)
          }}
          onKeyDown={(e) => { if (e.key === 'Backspace' && !value[i]) focus(i - 1) }}
        />
      ))}
    </div>
  )
}

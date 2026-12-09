import { initials } from '../lib/format'

export function Avatar({ name, size = 48 }: { name: string; hue?: number; size?: number }) {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-xl bg-ink-100 font-bold text-ink-700 ring-1 ring-ink-200"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden
    >
      {initials(name)}
    </div>
  )
}

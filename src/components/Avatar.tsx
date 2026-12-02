import { initials } from '../lib/format'

export function Avatar({ name, hue, size = 48 }: { name: string; hue: number; size?: number }) {
  return (
    <div
      className="grid shrink-0 place-items-center rounded-2xl font-bold text-white"
      style={{ width: size, height: size, fontSize: size * 0.36, background: `linear-gradient(135deg, hsl(${hue} 65% 48%), hsl(${(hue + 40) % 360} 70% 36%))` }}
      aria-hidden
    >
      {initials(name)}
    </div>
  )
}

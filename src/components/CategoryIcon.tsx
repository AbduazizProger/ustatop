import { BrickWall, Droplets, Flame, Grid3x3, Hammer, Home, Layers, PaintRoller, Ruler, Square, Wind, Wrench, Zap } from 'lucide-react'
import type { LucideProps } from 'lucide-react'

const map = { BrickWall, Droplets, Flame, Grid3x3, Hammer, Home, Layers, PaintRoller, Ruler, Square, Wind, Zap }

export function CategoryIcon({ name, ...p }: { name: string } & LucideProps) {
  const I = (map as Record<string, typeof Wrench>)[name] ?? Wrench
  return <I {...p} />
}

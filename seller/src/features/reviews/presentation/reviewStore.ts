import { create } from 'zustand'
import type { Review } from '../domain/entities'

interface ReviewState { reviews: Review[]; reply: (id: number, text: string) => void }

export const useReviews = create<ReviewState>()((set) => ({
  reviews: [],
  reply: (id, reply) => set((s) => ({ reviews: s.reviews.map((r) => (r.id === id ? { ...r, reply } : r)) })),
}))

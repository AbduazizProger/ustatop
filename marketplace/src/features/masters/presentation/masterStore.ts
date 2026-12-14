import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { JobPost, SpecId } from '../domain/entities'

export type MastersTab = 'masters' | 'posts'

interface MasterState {
  tab: MastersTab
  spec: SpecId | 'all'
  posts: JobPost[]
  show: (tab: MastersTab, spec?: SpecId | 'all') => void
  publish: (post: Omit<JobPost, 'id'>) => void
}

export const useMasters = create<MasterState>()(
  persist(
    (set) => ({
      tab: 'masters',
      spec: 'all',
      posts: [],
      show: (tab, spec) => set((s) => ({ tab, spec: spec ?? s.spec })),
      publish: (post) => set((s) => ({ posts: [{ ...post, id: Date.now() }, ...s.posts], tab: 'posts' })),
    }),
    { name: 'stroy-masters', partialize: (s) => ({ posts: s.posts }) },
  ),
)

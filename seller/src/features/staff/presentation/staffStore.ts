import { create } from 'zustand'
import type { Employee } from '../domain/entities'

interface StaffState { staff: Employee[]; add: (e: Employee) => void; remove: (id: number) => void }

export const useStaff = create<StaffState>()((set) => ({
  staff: [],
  add: (e) => set((s) => ({ staff: [...s.staff, e] })),
  remove: (id) => set((s) => ({ staff: s.staff.filter((e) => e.id !== id) })),
}))

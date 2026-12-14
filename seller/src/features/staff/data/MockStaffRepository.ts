import type { Employee } from '../domain/entities'
import type { StaffRepository } from '../domain/StaffRepository'

export class MockStaffRepository implements StaffRepository {
  async list(): Promise<Employee[]> {
    return [
      { id: 1, name: 'Rustam Aliyev', phone: '901112233', role: 'owner', me: true },
      { id: 2, name: 'Dilshod Karimov', phone: '935554411', role: 'manager' },
      { id: 3, name: 'Bahrom Tursunov', phone: '977008822', role: 'loader' },
    ]
  }
}

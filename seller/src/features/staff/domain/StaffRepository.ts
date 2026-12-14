import type { Employee } from './entities'

export interface StaffRepository { list(): Promise<Employee[]> }

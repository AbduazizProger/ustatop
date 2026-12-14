import type { MasterRepository } from '../domain/MasterRepository'
import { masters, specialties } from './masters.mock'

export class MockMasterRepository implements MasterRepository {
  async getDirectory() {
    return { masters, specialties }
  }
}

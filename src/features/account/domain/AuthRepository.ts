import type { AccountData, User } from './entities'

export interface AuthRepository {
  requestCode(phone: string): Promise<void>
  /** returns the existing user, or null when the phone still has to register */
  verifyCode(phone: string, code: string): Promise<User | null>
  getAccount(user: User): Promise<AccountData>
}

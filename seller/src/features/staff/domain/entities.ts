export type Role = 'owner' | 'manager' | 'loader'
export const ROLES: Record<Role, { title: string; access: string }> = {
  owner: { title: 'Egasi', access: 'hammasi, moliya va xodimlar ham' },
  manager: { title: 'Menejer', access: 'buyurtmalar, tovarlar, sharhlar' },
  loader: { title: 'Yuk tashuvchi', access: 'faqat skladga topshirish kodi' },
}

export interface Employee { id: number; name: string; phone: string; role: Role; me?: boolean }

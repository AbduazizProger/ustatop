import type { BaseId } from '../../store/domain/entities'

export interface Registration {
  phone: string
  name: string
  stir: string
  base: BaseId
  rasta: string
  certificate: string
  passport: string
  bank: string
  mfo: string
  account: string
  agreed: boolean
}

export const emptyRegistration: Registration = { phone: '', name: '', stir: '', base: 'qoyliq', rasta: '', certificate: '', passport: '', bank: '', mfo: '', account: '', agreed: false }

/** each validator returns an error message, or '' when the step is complete */
export const validateShop = (r: Registration) =>
  r.name.trim().length < 2 ? 'Do‘kon nomini kiriting'
    : r.stir.length !== 9 ? 'STIR 9 ta raqam bo‘lishi kerak'
      : !r.rasta.trim() ? 'Rasta raqamini kiriting' : ''

export const validateDocuments = (r: Registration) =>
  !r.certificate || !r.passport ? 'Ikkala hujjatni ham yuklang'
    : r.mfo.length !== 5 ? 'MFO 5 ta raqam'
      : r.account.length !== 20 ? 'Hisob raqami 20 ta raqam' : ''

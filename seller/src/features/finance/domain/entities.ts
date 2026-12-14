export interface Payout { sum: number; date: string; orderCount: number; document: string; orders: { no: number; sum: number }[] }

export interface Balance {
  payable: number
  payDate: string
  pending: number
  pendingNote: string
  held: number
  heldNote: string
}

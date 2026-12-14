import type { FinanceRepository } from '../domain/FinanceRepository'

const orders = (...list: [number, number][]) => list.map(([no, sum]) => ({ no, sum }))

export class MockFinanceRepository implements FinanceRepository {
  async get() {
    return {
      balance: { payable: 7250000, payDate: 'dushanba, 24-noyabr', pending: 3834000, pendingNote: '3 buyurtma skladda va yo‘lda', held: 156000, heldNote: '1 qaytarish · kley 25 kg × 3' },
      payouts: [
        { sum: 6480000, date: '17-noyabr', orderCount: 12, document: '0419', orders: orders([1041, 1240000], [1039, 860000], [1036, 2115000]) },
        { sum: 5210000, date: '10-noyabr', orderCount: 9, document: '0402', orders: orders([1031, 1880000], [1027, 940000]) },
        { sum: 4905000, date: '3-noyabr', orderCount: 8, document: '0388', orders: orders([1022, 1510000], [1019, 725000]) },
      ],
    }
  }
}

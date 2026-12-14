import type { ReviewRepository } from '../domain/ReviewRepository'

export class MockReviewRepository implements ReviewRepository {
  async list() {
    return [
      { id: 1, author: 'Sardor T.', rating: 5, date: '2 kun oldin', text: 'Shtukaturka sifatli, skladga vaqtida olib kelishibdi.', reply: '' },
      { id: 2, author: 'Malika R.', rating: 4, date: '5 kun oldin', text: 'Hammasi yaxshi, faqat bitta qop shikastlangan ekan. Sklad almashtirib berdi.', reply: 'Uzr, keyingi safar qadoqlashni kuchaytiramiz. Xaridingiz uchun rahmat!' },
      { id: 3, author: 'Bobur A.', rating: 5, date: '1 hafta oldin', text: 'Gipsokarton tekis, sanab berishdi. Narxi ham yaxshi.', reply: '' },
      { id: 4, author: 'Javlon M.', rating: 3, date: '2 hafta oldin', text: 'Buyurtmani qabul qilish uzoq bo‘ldi, operator qo‘ng‘iroq qildi.', reply: '' },
    ]
  }
}

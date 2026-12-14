import { MARKUP } from '../../products/domain/pricing'
import { Icon } from '../../../shared/ui/Icon'

const terms = [
  `Siz o‘z narxingizni qo‘yasiz. Xaridor unga ${Math.round(MARKUP * 100)}% platforma ustamasi qo‘shilgan narxni ko‘radi. Ustama sizning summangizdan ayirilmaydi.`,
  'Yangi buyurtmani ish vaqtida 15 daqiqa ichida qabul qilasiz yoki rad etasiz.',
  'Qabul qilingan tovarni ko‘rsatilgan muddatda bozordagi STROY skladiga olib borasiz. Sklad uni sanaydi va sifatini tekshiradi.',
  'Mijozga topshirilgan buyurtmalar uchun pul har dushanba to‘lanadi. Qaytarishlar uchun summa ushlab qolinadi.',
  'Ko‘p rad etish va kechikish reyting va katalogdagi o‘rinni pasaytiradi.',
]

export const OfferList = () => (
  <div className="offer">
    {terms.map((term) => <div key={term}><Icon name="check" size={18} stroke={2.4} /><span>{term}</span></div>)}
  </div>
)

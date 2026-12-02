export interface Usta {
  id: string
  name: string
  category: string
  skills: string[]
  region: string
  district: string
  rating: number
  reviews: number
  experience: number
  price: number
  unit: string
  verified: boolean
  available: boolean
  jobsDone: number
  about: string
  hue: number
}

export const ustalar: Usta[] = [
  { id: 'u1', name: 'Bobur Karimov', category: 'plitkachi', skills: ['Kafel', 'Keramogranit', 'Hammom'], region: 'Toshkent shahri', district: 'Chilonzor', rating: 4.9, reviews: 128, experience: 12, price: 65000, unit: 'm²', verified: true, available: true, jobsDone: 214, about: "12 yildan beri hammom va oshxonalarni kafel bilan pardozlayman. Har bir ish uchun kafolat beraman, material hisobini bepul qilib beraman.", hue: 38 },
  { id: 'u2', name: 'Sardor Rahimov', category: 'elektrik', skills: ['Sim tortish', 'Shchit yig‘ish', "Aqlli uy"], region: 'Toshkent shahri', district: 'Yunusobod', rating: 4.8, reviews: 96, experience: 9, price: 180000, unit: 'kun', verified: true, available: true, jobsDone: 167, about: "Yangi qurilgan va ta'mirlanayotgan uylarda to'liq elektr montaji. GOST bo'yicha ishlayman, ish tugagach sxema topshiraman.", hue: 210 },
  { id: 'u3', name: "Jasur To'xtayev", category: 'malyar', skills: ['Shpaklyovka', "Bo'yash", 'Dekorativ suvoq'], region: 'Samarqand', district: 'Samarqand sh.', rating: 4.7, reviews: 84, experience: 8, price: 28000, unit: 'm²', verified: true, available: false, jobsDone: 140, about: "Devorlarni tekislash va sifatli bo'yash. Dekorativ suvoq (travertin, venetsian) bo'yicha ham tajribam bor.", hue: 340 },
  { id: 'u4', name: 'Otabek Yusupov', category: 'santexnik', skills: ['Quvur', 'Isitish', 'Kanalizatsiya'], region: "Farg'ona", district: "Farg'ona sh.", rating: 4.6, reviews: 61, experience: 7, price: 160000, unit: 'kun', verified: false, available: true, jobsDone: 98, about: "Suv, isitish va kanalizatsiya tizimlarini o'rnataman. Polipropilen va metall-plastik quvurlar bilan ishlayman.", hue: 190 },
  { id: 'u5', name: 'Dilshod Abdullayev', category: 'gipsokarton', skills: ['Shift', 'Arka', "Yashirin yoritish"], region: 'Toshkent viloyati', district: 'Chirchiq', rating: 4.9, reviews: 152, experience: 11, price: 48000, unit: 'm²', verified: true, available: true, jobsDone: 260, about: "Ikki pog'onali shiftlar, arkalar va yashirin LED yoritish. Murakkab geometriyali loyihalarni ham bajaraman.", hue: 160 },
  { id: 'u6', name: 'Aziz Nazarov', category: 'duradgor', skills: ['Eshik', 'Parket', 'Mebel'], region: 'Buxoro', district: 'Buxoro sh.', rating: 4.8, reviews: 73, experience: 15, price: 200000, unit: 'kun', verified: true, available: true, jobsDone: 189, about: "Yog'ochdan eshik, zinapoya va oshxona mebellari. An'anaviy o'ymakorlik elementlarini ham qo'shib beraman.", hue: 28 },
  { id: 'u7', name: 'Rustam Ergashev', category: 'payvandchi', skills: ['Darvoza', 'Panjara', 'Metall karkas'], region: 'Andijon', district: 'Asaka', rating: 4.5, reviews: 42, experience: 10, price: 230000, unit: 'kun', verified: false, available: true, jobsDone: 77, about: "Hovli darvozalari, zinapoya panjaralari va metall konstruksiyalar. Buyurtma bo'yicha eskiz chizib beraman.", hue: 12 },
  { id: 'u8', name: "Behruz Mamatqulov", category: 'tom', skills: ['Metall profil', 'Shifer', 'Izolyatsiya'], region: 'Qashqadaryo', district: 'Qarshi', rating: 4.6, reviews: 38, experience: 9, price: 42000, unit: 'm²', verified: true, available: false, jobsDone: 64, about: "Tomni noldan yopish va ta'mirlash. Namlikdan himoya va issiqlik izolyatsiyasi bilan.", hue: 260 },
  { id: 'u9', name: 'Ulug‘bek Hamidov', category: 'dizayner', skills: ['3D loyiha', 'Planirovka', 'Smeta'], region: 'Toshkent shahri', district: "Mirzo Ulug'bek", rating: 5.0, reviews: 57, experience: 6, price: 90000, unit: 'm²', verified: true, available: true, jobsDone: 83, about: "Xonalarning 3D vizualizatsiyasi va ta'mirlash smetasi. Mijoz o'lchamlari bo'yicha qulay planirovka tuzaman.", hue: 285 },
  { id: 'u10', name: 'Nodir Qodirov', category: 'kondisioner', skills: ["O'rnatish", 'Tozalash', 'Freon'], region: 'Namangan', district: 'Namangan sh.', rating: 4.7, reviews: 91, experience: 6, price: 260000, unit: 'dona', verified: true, available: true, jobsDone: 305, about: "Split-tizimlarni o'rnatish va xizmat ko'rsatish. Bir kunda tezkor chiqaman, ish uchun 1 yil kafolat.", hue: 200 },
  { id: 'u11', name: 'Shoxrux Ismoilov', category: 'gisht', skills: ['Devor', "To'siq", 'Poydevor'], region: 'Xorazm', district: 'Urganch', rating: 4.4, reviews: 29, experience: 14, price: 240000, unit: 'kun', verified: false, available: true, jobsDone: 52, about: "Uy va hovli devorlarini g'isht va blokdan teraman. Brigada bilan ishlayman, muddatga rioya qilaman.", hue: 18 },
  { id: 'u12', name: 'Farhod Sultonov', category: 'pol', skills: ['Laminat', 'Styajka', 'Linoleum'], region: 'Toshkent shahri', district: 'Sergeli', rating: 4.8, reviews: 110, experience: 8, price: 32000, unit: 'm²', verified: true, available: true, jobsDone: 232, about: "Pol styajkasi va laminat yotqizish. Lazerli nivelir bilan tekis pol kafolati.", hue: 95 },
  { id: 'u13', name: 'Mansur Aliyev', category: 'santexnik', skills: ['Vanna', 'Unitaz', 'Suv isitgich'], region: 'Samarqand', district: 'Urgut', rating: 4.9, reviews: 105, experience: 13, price: 170000, unit: 'kun', verified: true, available: true, jobsDone: 198, about: "Hammom va sanuzellarni komplekt o'rnatish. Qadimiy quvurlarni almashtirish bo'yicha mutaxassisman.", hue: 175 },
  { id: 'u14', name: 'Ilyos Normatov', category: 'elektrik', skills: ["Yoritish", 'Rozetka', 'Kamera'], region: 'Buxoro', district: "G'ijduvon", rating: 4.5, reviews: 33, experience: 5, price: 150000, unit: 'kun', verified: false, available: true, jobsDone: 61, about: "Kvartira va ofislarda elektr ishlari, yoritish va videokuzatuv tizimlari.", hue: 225 },
  { id: 'u15', name: 'Ravshan Davlatov', category: 'malyar', skills: ['Oboy', "Bo'yash", 'Fasad'], region: 'Andijon', district: 'Andijon sh.', rating: 4.6, reviews: 47, experience: 10, price: 26000, unit: 'm²', verified: true, available: true, jobsDone: 121, about: "Ichki va tashqi bo'yoq ishlari, oboy yelimlash. Fasadlarni balandlikda ham bajaraman.", hue: 320 },
  { id: 'u16', name: "Azamat Xolmatov", category: 'plitkachi', skills: ['Mozaika', 'Katta format', 'Pol'], region: "Farg'ona", district: "Marg'ilon", rating: 4.7, reviews: 58, experience: 9, price: 60000, unit: 'm²', verified: true, available: false, jobsDone: 109, about: "Katta formatli keramogranit va mozaika yotqizish bo'yicha tajribali ustaman.", hue: 55 },
]

export const ustaById = (id: string) => ustalar.find((u) => u.id === id)

export interface Review { author: string; rating: number; text: string; date: string }
export const sampleReviews: Review[] = [
  { author: 'Gulnora A.', rating: 5, text: "Aytilgan muddatda va juda toza ishladi. Albatta yana murojaat qilaman.", date: '2 hafta oldin' },
  { author: 'Timur S.', rating: 5, text: "Narx kelishilgandek bo'ldi, qo'shimcha to'lov so'ramadi. Tavsiya qilaman!", date: '1 oy oldin' },
  { author: 'Madina K.', rating: 4, text: "Sifat yaxshi, faqat bir kun kechikdi. Umuman mamnunman.", date: '2 oy oldin' },
]

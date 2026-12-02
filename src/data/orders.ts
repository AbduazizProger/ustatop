export interface Order {
  id: string
  title: string
  category: string
  region: string
  district: string
  budgetMin: number
  budgetMax: number
  description: string
  area?: number
  posted: string
  offers: number
  urgent: boolean
}

export const orders: Order[] = [
  { id: 'o1', title: "Hammomga kafel yotqizish", category: 'plitkachi', region: 'Toshkent shahri', district: 'Chilonzor', budgetMin: 1800000, budgetMax: 2600000, description: "Hammom 6 m², devor va pol. Kafel o'zimizda bor, faqat ish haqi.", area: 28, posted: '25 daqiqa oldin', offers: 3, urgent: true },
  { id: 'o2', title: "3 xonali kvartirada elektr montaji", category: 'elektrik', region: 'Toshkent shahri', district: 'Yunusobod', budgetMin: 5000000, budgetMax: 7500000, description: "Yangi uy, \"kombinatsiya\" (kalit bilan) ta'mir. Sim, rozetka, shchit, yoritish.", area: 78, posted: '1 soat oldin', offers: 5, urgent: false },
  { id: 'o3', title: "Mehmonxona shiftini gipsokartondan qilish", category: 'gipsokarton', region: 'Samarqand', district: 'Samarqand sh.', budgetMin: 2200000, budgetMax: 3200000, description: "5×4 m xona, ikki pog'onali shift, yashirin LED yoritish bilan.", area: 20, posted: '3 soat oldin', offers: 2, urgent: false },
  { id: 'o4', title: "Hovli darvozasi va panjara", category: 'payvandchi', region: 'Andijon', district: 'Asaka', budgetMin: 4000000, budgetMax: 6000000, description: "Avtomatik ochiladigan darvoza 4 m va past panjara 12 m.", posted: '5 soat oldin', offers: 4, urgent: false },
  { id: 'o5', title: "Yotoqxona devorlarini bo'yash", category: 'malyar', region: "Farg'ona", district: "Farg'ona sh.", budgetMin: 900000, budgetMax: 1400000, description: "Shpaklyovka tayyor, 2 qavat bo'yash. Maydoni 45 m² devor.", area: 45, posted: 'Kecha', offers: 6, urgent: false },
  { id: 'o6', title: "Oshxona uchun santexnika o'rnatish", category: 'santexnik', region: 'Buxoro', district: 'Buxoro sh.', budgetMin: 600000, budgetMax: 1000000, description: "Rakovina, aralashtirgich, idish yuvish mashinasi ulanishi.", posted: 'Kecha', offers: 1, urgent: true },
  { id: 'o7', title: "Konditsioner o'rnatish (2 ta)", category: 'kondisioner', region: 'Namangan', district: 'Namangan sh.', budgetMin: 700000, budgetMax: 1000000, description: "Ikki xonaga split-tizim o'rnatish, trassa 4 m dan.", posted: '2 kun oldin', offers: 7, urgent: false },
  { id: 'o8', title: "Bolalar xonasiga laminat", category: 'pol', region: 'Toshkent shahri', district: 'Sergeli', budgetMin: 700000, budgetMax: 1100000, description: "14 m² xona, laminat 33-sinf, tagiga podlojka solinadi.", area: 14, posted: '2 kun oldin', offers: 4, urgent: false },
]

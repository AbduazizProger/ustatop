import type { Banner, Promotion, Review, Faq } from '../domain/content'

export const banners: Banner[] = [
  {
    tone: "n",
    label: "Reklama · Bo‘yoq Olami",
    title: "Kuzgi ta’mir: akril bo‘yoqlar −16%",
    text: "30-noyabrgacha · Sergeli skladidan bugun",
    art: "bucket:#FFC800",
    to: "/mahsulot/24",
    action: "Ko‘rish"
  },
  {
    tone: "yel",
    label: "Reklama · ishlab chiqaruvchi",
    title: "Sement M500 zavod narxida, 100 qopdan",
    text: "Qo‘yliq va Yangiobod skladlarida",
    art: "bag:#E8604C",
    to: "/mahsulot/2",
    action: "Narxni ko‘rish"
  },
  {
    tone: "l",
    label: "Reklama · Kafel House",
    title: "Keramogranit 60×60: yangi kolleksiya",
    text: "Yangiobod skladida, 1 m² dan",
    art: "tile",
    to: "/mahsulot/28",
    action: "Tanlash"
  }
]

export const promotions: Promotion[] = [
  {
    kind: "chegirma",
    tone: "n",
    label: "Reklama · Bo‘yoq Olami",
    title: "Akril bo‘yoqlarga −16%",
    text: "459 000 emas, 385 000 so‘m",
    art: "bucket:#FFC800",
    to: "/mahsulot/24"
  },
  {
    kind: "chegirma",
    tone: "l",
    label: "Reklama · Usta Asboblar",
    title: "Perforator 800 Vt −14%",
    text: "Keys va 3 ta parma sovg‘a",
    art: "drill",
    to: "/mahsulot/37"
  },
  {
    kind: "chegirma",
    tone: "yel",
    label: "Aksiya · Stroydom",
    title: "Sement M400: 100 qopdan 49 900 so‘m",
    text: "Qo‘yliq skladi · hajmli narx",
    art: "bag:#FFC800",
    to: "/mahsulot/1"
  },
  {
    kind: "aksiya",
    tone: "n",
    label: "Aksiya · Kafel House",
    title: "Keramogranit olsangiz, kley 50% arzon",
    text: "20 m² dan · Yangiobod skladi",
    art: "tile",
    to: "/mahsulot/28"
  },
  {
    kind: "aksiya",
    tone: "l",
    label: "Aksiya · STROY",
    title: "Birinchi buyurtmaga yetkazish bepul",
    text: "Promokod: BEPUL · 1 marta",
    art: "bag:#A9BCD2",
    to: "/katalog"
  },
  {
    kind: "yangi",
    tone: "yel",
    label: "Yangi · ishlab chiqaruvchi",
    title: "Gipsokarton 12,5 mm",
    text: "Shift va devorlar uchun · 78 000 so‘m / list",
    art: "gkl",
    to: "/mahsulot/38"
  },
  {
    kind: "yangi",
    tone: "l",
    label: "Yangi",
    title: "Laminat 32-sinf, kulrang eman",
    text: "89 000 so‘m / m²",
    art: "lam:#A8A39A",
    to: "/mahsulot/31"
  },
  {
    kind: "mavsum",
    tone: "n",
    label: "Mavsumiy · kuz",
    title: "Kuzgi ta’mir: oboi va kley",
    text: "Flizelin oboi, 10,6 m² rulon",
    art: "rollm:#D9C7E8",
    to: "/mahsulot/40"
  },
  {
    kind: "mavsum",
    tone: "l",
    label: "Mavsumiy",
    title: "Hammomni qishgacha yangilang",
    text: "Devor kafeli 25×40, 98 000 so‘m / m²",
    art: "tilew",
    to: "/mahsulot/29"
  }
]

export const reviews: Review[] = [
  {
    author: "Sardor T.",
    stars: 5,
    text: "Sifati yaxshi, skladdan o‘zim olib ketdim. Kodni ko‘rsatdim, 5 daqiqada berishdi.",
    when: "3 kun oldin"
  },
  {
    author: "Malika R.",
    stars: 5,
    text: "Narxi bozordagidan arzon chiqdi, yetkazish aytilgan vaqtda keldi.",
    when: "1 hafta oldin"
  },
  {
    author: "Bobur A.",
    stars: 4,
    text: "Mahsulot zo‘r, lekin skladga olib kelish bir kunga cho‘zildi.",
    when: "2 hafta oldin"
  },
  {
    author: "Dilnoza K.",
    stars: 5,
    text: "Smetadan to‘g‘ridan-to‘g‘ri savatga qo‘shdim, miqdori aynan yetdi.",
    when: "2 hafta oldin"
  },
  {
    author: "Javlon M.",
    stars: 4,
    text: "Bitta qadoq shikastlangan edi, sklad xodimlari joyida almashtirib berishdi.",
    when: "3 hafta oldin"
  },
  {
    author: "Kamola S.",
    stars: 5,
    text: "Usta ham maqtadi, keyingi xona uchun yana shu yerdan olaman.",
    when: "1 oy oldin"
  }
]

export const faq: Faq[] = [
  {
    question: "Baza (sklad) nima va nega uni tanlash kerak?",
    answer: "Har bir qurilish bozorida STROY skladi bor. Siz tanlagan bozordagi do‘kon tovarni shu skladga olib keladi, u yerda miqdor va sifat tekshiriladi. Keyin tovarni skladdan olib ketasiz yoki biz yetkazamiz."
  },
  {
    question: "Tovar qachon tayyor bo‘ladi?",
    answer: "Mahsulot sahifasida har bir baza uchun tayyor bo‘lish vaqti ko‘rsatiladi. Odatda 2–8 soat, katta hajmlar 1–2 kun."
  },
  {
    question: "Yetkazish narxi qanday hisoblanadi?",
    answer: "Yuk og‘irligiga qarab mashina tanlanadi (Labo, Porter, Isuzu, Kamaz) va skladdan manzilingizgacha masofa qo‘shiladi. Yuk tushirish alohida xizmat."
  },
  {
    question: "Qanday to‘lash mumkin?",
    answer: "Click, Payme, Uzcard yoki Humo orqali onlayn, yoki olishda naqd va terminal orqali. Onlayn to‘lovda pul tovar topshirilgandan keyin do‘konga o‘tadi."
  },
  {
    question: "Tovarni qaytarsa bo‘ladimi?",
    answer: "Ochilmagan qadoqdagi tovarni 14 kun ichida skladga qaytarish mumkin. Pul 3 ish kunida kartaga qaytadi. Kesilgan yoki aralashtirilgan materiallar qaytarilmaydi."
  },
  {
    question: "Smeta qanchalik aniq?",
    answer: "Smeta ichki pardoz ishlari uchun o‘rtacha sarf me’yorlari bo‘yicha hisoblanadi, aniqligi ±10–15%. Aniq hajmni usta o‘lchovdan keyin aytadi."
  },
  {
    question: "Kompaniya sifatida hisob-faktura olsam bo‘ladimi?",
    answer: "Ha. Profil → Kompaniya ma’lumotlari bo‘limida STIR va bank rekvizitlarini kiriting. Har bir buyurtma uchun elektron hisob-faktura yuboriladi."
  }
]

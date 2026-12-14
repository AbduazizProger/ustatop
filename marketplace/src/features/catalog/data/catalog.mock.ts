import type { Base, Category, District, Product, Store } from '../domain/entities'

export const bases: Base[] = [
  {
    id: "qoyliq",
    name: "Qo‘yliq qurilish bozori",
    short: "Qo‘yliq",
    address: "Bektemir tumani, Qo‘yliq bozori, 3-darvoza yonida",
    hours: "Har kuni 8:00–19:00",
    x: 9,
    y: -6,
    storeCount: 42
  },
  {
    id: "yangiobod",
    name: "Yangiobod bozori",
    short: "Yangiobod",
    address: "Yashnobod tumani, Yangiobod bozori, B-blok",
    hours: "Du–Sha 8:00–18:00",
    x: 10,
    y: 2,
    storeCount: 36
  },
  {
    id: "sergeli",
    name: "Sergeli qurilish bozori",
    short: "Sergeli",
    address: "Sergeli tumani, Yangi Sergeli ko‘chasi",
    hours: "Har kuni 8:00–19:00",
    x: 0,
    y: -10,
    storeCount: 28
  },
  {
    id: "farhod",
    name: "Farhod bozori",
    short: "Farhod",
    address: "Chilonzor tumani, Farhod bozori, qurilish rastasi",
    hours: "Du–Sha 9:00–19:00",
    x: -6,
    y: -3,
    storeCount: 24
  }
]

export const stores: Store[] = [
  {
    id: 1,
    name: "Stroydom",
    baseId: "qoyliq",
    rating: 4.8,
    reviewCount: 1260,
    since: 2014
  },
  {
    id: 2,
    name: "Metall Savdo",
    baseId: "qoyliq",
    rating: 4.7,
    reviewCount: 640,
    since: 2011
  },
  {
    id: 3,
    name: "Yangiobod Qurilish Markazi",
    baseId: "yangiobod",
    rating: 4.9,
    reviewCount: 980,
    since: 2016
  },
  {
    id: 4,
    name: "Kafel House",
    baseId: "yangiobod",
    rating: 4.9,
    reviewCount: 860,
    since: 2017
  },
  {
    id: 5,
    name: "Sergeli G‘isht Savdo",
    baseId: "sergeli",
    rating: 4.6,
    reviewCount: 410,
    since: 2009
  },
  {
    id: 6,
    name: "Bo‘yoq Olami",
    baseId: "sergeli",
    rating: 4.8,
    reviewCount: 1310,
    since: 2012
  },
  {
    id: 7,
    name: "Santex Pro",
    baseId: "farhod",
    rating: 4.7,
    reviewCount: 1020,
    since: 2016
  },
  {
    id: 8,
    name: "ElektroMarket",
    baseId: "farhod",
    rating: 4.6,
    reviewCount: 930,
    since: 2015
  }
]

export const districts: District[] = [
  {
    id: "chilonzor",
    name: "Chilonzor",
    x: -5,
    y: -2
  },
  {
    id: "yunusobod",
    name: "Yunusobod",
    x: 1,
    y: 8
  },
  {
    id: "mirzo",
    name: "Mirzo Ulug‘bek",
    x: 6,
    y: 5
  },
  {
    id: "yashnobod",
    name: "Yashnobod",
    x: 8,
    y: 1
  },
  {
    id: "sergeli",
    name: "Sergeli",
    x: 0,
    y: -9
  },
  {
    id: "yakkasaroy",
    name: "Yakkasaroy",
    x: 1,
    y: -1
  },
  {
    id: "shayx",
    name: "Shayxontohur",
    x: -2,
    y: 2
  },
  {
    id: "olmazor",
    name: "Olmazor",
    x: -4,
    y: 5
  },
  {
    id: "uchtepa",
    name: "Uchtepa",
    x: -8,
    y: 0
  },
  {
    id: "bektemir",
    name: "Bektemir",
    x: 11,
    y: -6
  },
  {
    id: "mirobod",
    name: "Mirobod",
    x: 3,
    y: 0
  },
  {
    id: "yangihayot",
    name: "Yangihayot",
    x: -3,
    y: -11
  }
]

export const categories: Category[] = [
  {
    id: "sement",
    name: "Sement va aralashmalar",
    short: "Sement",
    art: "bag:#FFC800"
  },
  {
    id: "boyoq",
    name: "Bo‘yoq va grunt",
    short: "Bo‘yoq",
    art: "bucket:#FFC800"
  },
  {
    id: "kafel",
    name: "Kafel va pol qoplamalari",
    short: "Kafel, pol",
    art: "tile"
  },
  {
    id: "eshik",
    name: "Eshik va derazalar",
    short: "Eshik, deraza",
    art: "window"
  },
  {
    id: "santex",
    name: "Santexnika",
    short: "Santexnika",
    art: "faucet"
  },
  {
    id: "elektr",
    name: "Elektr jihozlari",
    short: "Elektr",
    art: "cable"
  },
  {
    id: "asbob",
    name: "Asbob-uskunalar",
    short: "Asboblar",
    art: "drill"
  },
  {
    id: "gkl",
    name: "Gipsokarton va profil",
    short: "Gipsokarton",
    art: "gkl"
  },
  {
    id: "oboi",
    name: "Oboi va plintus",
    short: "Oboi",
    art: "rollm:#D9C7E8"
  }
]

export const products: Product[] = [
  {
    id: 1,
    categoryId: "sement",
    name: "Portlandsement M400 D20",
    spec: "50 kg qop",
    price: 52000,
    oldPrice: 56000,
    unit: "qop",
    weight: 50,
    art: "bag:#FFC800",
    weeklyOrders: 1240,
    rating: 4.8,
    reviewCount: 312,
    step: 1
  },
  {
    id: 2,
    categoryId: "sement",
    name: "Portlandsement M500 D0",
    spec: "50 kg qop · tez qotuvchi",
    price: 58000,
    unit: "qop",
    weight: 50,
    art: "bag:#E8604C",
    weeklyOrders: 610,
    rating: 4.8,
    reviewCount: 140,
    step: 1
  },
  {
    id: 3,
    categoryId: "sement",
    name: "Qum, yuvilgan",
    spec: "1 m³ · fraksiya 0–2,5 mm",
    price: 185000,
    unit: "m³",
    weight: 1500,
    art: "pile:#E3C58E",
    weeklyOrders: 820,
    rating: 4.7,
    reviewCount: 208,
    step: 1
  },
  {
    id: 5,
    categoryId: "sement",
    name: "Gipsli shtukaturka, qo‘lda",
    spec: "30 kg qop · 9 kg/m² (1 sm)",
    price: 68000,
    unit: "qop",
    weight: 30,
    art: "bag:#A9BCD2",
    weeklyOrders: 700,
    rating: 4.7,
    reviewCount: 189,
    step: 1
  },
  {
    id: 6,
    categoryId: "sement",
    name: "Shpaklyovka, finish",
    spec: "20 kg qop · oq",
    price: 72000,
    unit: "qop",
    weight: 20,
    art: "bag:#EDEFF2",
    weeklyOrders: 380,
    rating: 4.6,
    reviewCount: 96,
    step: 1
  },
  {
    id: 7,
    categoryId: "sement",
    name: "Kafel kleyi C1",
    spec: "25 kg qop · 4–5 kg/m²",
    price: 58000,
    unit: "qop",
    weight: 25,
    art: "bag:#7FB77E",
    weeklyOrders: 460,
    rating: 4.8,
    reviewCount: 120,
    step: 1
  },
  {
    id: 9,
    categoryId: "sement",
    name: "Sement shtukaturka",
    spec: "25 kg qop · nam xonalar uchun",
    price: 46000,
    unit: "qop",
    weight: 25,
    art: "bag:#E59A4B",
    weeklyOrders: 210,
    rating: 4.6,
    reviewCount: 54,
    step: 1
  },
  {
    id: 24,
    categoryId: "boyoq",
    name: "Akril bo‘yoq, ichki devor",
    spec: "10 L · oq mat · ~80 m²",
    price: 385000,
    oldPrice: 459000,
    unit: "chelak",
    weight: 13,
    art: "bucket:#FFC800",
    weeklyOrders: 330,
    rating: 4.8,
    reviewCount: 156,
    step: 1,
    sponsor: "Bo‘yoq Olami"
  },
  {
    id: 25,
    categoryId: "boyoq",
    name: "Akril bo‘yoq, ekonom",
    spec: "10 L · oq · ~60 m²",
    price: 265000,
    unit: "chelak",
    weight: 13,
    art: "bucket:#9FC3E7",
    weeklyOrders: 210,
    rating: 4.4,
    reviewCount: 61,
    step: 1
  },
  {
    id: 26,
    categoryId: "boyoq",
    name: "Grunt, chuqur singuvchi",
    spec: "10 L · 0,1–0,2 L/m²",
    price: 115000,
    unit: "kanistr",
    weight: 10,
    art: "bucket:#7FB77E",
    weeklyOrders: 260,
    rating: 4.7,
    reviewCount: 84,
    step: 1
  },
  {
    id: 28,
    categoryId: "kafel",
    name: "Keramogranit «Beton», 60×60",
    spec: "1,44 m² qutida · mat",
    price: 145000,
    unit: "m²",
    weight: 22,
    art: "tile",
    weeklyOrders: 290,
    rating: 4.9,
    reviewCount: 87,
    step: 1,
    sponsor: "Kafel House"
  },
  {
    id: 29,
    categoryId: "kafel",
    name: "Devor kafeli 25×40, oq",
    spec: "1,5 m² qutida · glyanes",
    price: 98000,
    unit: "m²",
    weight: 15,
    art: "tilew",
    weeklyOrders: 240,
    rating: 4.7,
    reviewCount: 66,
    step: 1
  },
  {
    id: 30,
    categoryId: "kafel",
    name: "Laminat 33-sinf, 8 mm",
    spec: "eman · 2,13 m² qutida",
    price: 118000,
    unit: "m²",
    weight: 7.5,
    art: "lam:#C49A6C",
    weeklyOrders: 310,
    rating: 4.8,
    reviewCount: 102,
    step: 1
  },
  {
    id: 31,
    categoryId: "kafel",
    name: "Laminat 32-sinf, 7 mm",
    spec: "kulrang eman · 2,4 m² qutida",
    price: 89000,
    unit: "m²",
    weight: 6.8,
    art: "lam:#A8A39A",
    weeklyOrders: 190,
    rating: 4.5,
    reviewCount: 47,
    step: 1,
    isNew: true
  },
  {
    id: 32,
    categoryId: "eshik",
    name: "Plastik deraza 1500×1500",
    spec: "2 tabaqali · 5 kamerali profil",
    price: 1850000,
    unit: "dona",
    weight: 45,
    art: "window",
    weeklyOrders: 85,
    rating: 4.7,
    reviewCount: 39,
    step: 1
  },
  {
    id: 33,
    categoryId: "eshik",
    name: "Metall kirish eshigi",
    spec: "960×2050 mm · izolyatsiyali",
    price: 3400000,
    unit: "dona",
    weight: 70,
    art: "door:#4B5563",
    weeklyOrders: 60,
    rating: 4.8,
    reviewCount: 28,
    step: 1
  },
  {
    id: 34,
    categoryId: "eshik",
    name: "Ichki eshik MDF, komplekt",
    spec: "800×2000 mm · korobka bilan",
    price: 1250000,
    unit: "dona",
    weight: 25,
    art: "door:#E7DCCB",
    weeklyOrders: 110,
    rating: 4.6,
    reviewCount: 45,
    step: 1
  },
  {
    id: 35,
    categoryId: "santex",
    name: "Oshxona aralashtirgichi, xrom",
    spec: "keramik kartrij · 5 yil kafolat",
    price: 689000,
    unit: "dona",
    weight: 2,
    art: "faucet",
    weeklyOrders: 140,
    rating: 4.6,
    reviewCount: 64,
    step: 1
  },
  {
    id: 36,
    categoryId: "elektr",
    name: "Mis kabel VVG-ng 3×2,5",
    spec: "100 m o‘ram",
    price: 1450000,
    unit: "o‘ram",
    weight: 13,
    art: "cable",
    weeklyOrders: 230,
    rating: 4.7,
    reviewCount: 233,
    step: 1
  },
  {
    id: 37,
    categoryId: "asbob",
    name: "Perforator SDS-plus, 800 Vt",
    spec: "2,8 J · 3 rejim · keys bilan",
    price: 1190000,
    oldPrice: 1390000,
    unit: "dona",
    weight: 3,
    art: "drill",
    weeklyOrders: 120,
    rating: 4.8,
    reviewCount: 142,
    step: 1
  },
  {
    id: 38,
    categoryId: "gkl",
    name: "Gipsokarton 12,5 mm, oddiy",
    spec: "2500×1200 mm · 3 m²",
    price: 78000,
    unit: "list",
    weight: 25,
    art: "gkl",
    weeklyOrders: 380,
    rating: 4.7,
    reviewCount: 118,
    step: 1
  },
  {
    id: 39,
    categoryId: "gkl",
    name: "Profil CD-60, 3 m",
    spec: "0,55 mm · rux qoplamali",
    price: 28000,
    unit: "dona",
    weight: 1.6,
    art: "prof",
    weeklyOrders: 300,
    rating: 4.6,
    reviewCount: 74,
    step: 1
  },
  {
    id: 40,
    categoryId: "oboi",
    name: "Flizelin oboi, bo‘yaladigan",
    spec: "1,06×10 m rulon · 10,6 m²",
    price: 185000,
    unit: "rulon",
    weight: 2.6,
    art: "rollm:#D9C7E8",
    weeklyOrders: 240,
    rating: 4.7,
    reviewCount: 92,
    step: 1,
    isNew: true
  },
  {
    id: 41,
    categoryId: "oboi",
    name: "Oboi kleyi, flizelin uchun",
    spec: "300 g · ~35 m²",
    price: 45000,
    unit: "qadoq",
    weight: 0.3,
    art: "bag:#D9C7E8",
    weeklyOrders: 210,
    rating: 4.8,
    reviewCount: 57,
    step: 1
  },
  {
    id: 42,
    categoryId: "kafel",
    name: "Laminat ostiga podlojka 3 mm",
    spec: "10 m² rulon",
    price: 45000,
    unit: "rulon",
    weight: 1,
    art: "rollm:#9BC7A4",
    weeklyOrders: 260,
    rating: 4.6,
    reviewCount: 49,
    step: 1
  },
  {
    id: 43,
    categoryId: "oboi",
    name: "Plintus PVX, eman",
    spec: "2,5 m · kabel kanali bilan",
    price: 18000,
    unit: "dona",
    weight: 0.5,
    art: "lam:#C49A6C",
    weeklyOrders: 330,
    rating: 4.6,
    reviewCount: 81,
    step: 1
  }
]

export const alternativeGroups: number[][] = [
  [
    1,
    2
  ],
  [
    24,
    25
  ],
  [
    30,
    31
  ]
]

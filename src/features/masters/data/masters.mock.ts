import type { Master, SpecId } from '../domain/entities'

export const specialties: Record<SpecId, string> = {
  elektrik: "Elektrik",
  santexnik: "Santexnik",
  kafel: "Kafel ustasi",
  suvoqchi: "Suvoqchi",
  boyoqchi: "Bo‘yoqchi",
  brigada: "Ta’mir brigadasi",
  gkl: "Gipsokarton ustasi"
}

export const masters: Master[] = [
  {
    id: 1,
    name: "Jasur Toshmatov",
    spec: "elektrik",
    rating: 4.9,
    reviewCount: 126,
    years: 8,
    jobs: 310,
    district: "Chilonzor",
    priceFrom: "nuqta 35 000 so‘mdan",
    initials: "JT",
    verified: true,
    about: "Kvartira va xususiy uylarda elektr montaji, shchit yig‘ish, yoritish.",
    services: [
      {
        name: "Rozetka yoki viklyuchatel o‘rnatish",
        price: "35 000 / nuqta"
      },
      {
        name: "Kabel tortish, shtroba bilan",
        price: "18 000 / m"
      },
      {
        name: "Elektr shchit yig‘ish",
        price: "450 000 dan"
      }
    ]
  },
  {
    id: 2,
    name: "Sardor Rahimov",
    spec: "santexnik",
    rating: 4.8,
    reviewCount: 98,
    years: 11,
    jobs: 420,
    district: "Yunusobod",
    priceFrom: "nuqta 120 000 so‘mdan",
    initials: "SR",
    verified: true,
    about: "Quvur almashtirish, unitaz va vanna o‘rnatish, isitish tizimlari.",
    services: [
      {
        name: "Unitaz o‘rnatish",
        price: "250 000"
      },
      {
        name: "Aralashtirgich o‘rnatish",
        price: "120 000"
      },
      {
        name: "Polipropilen quvur tortish",
        price: "35 000 / m"
      }
    ]
  },
  {
    id: 3,
    name: "Bekzod Aliyev",
    spec: "kafel",
    rating: 4.9,
    reviewCount: 74,
    years: 9,
    jobs: 180,
    district: "Mirzo Ulug‘bek",
    priceFrom: "m² 90 000 so‘mdan",
    initials: "BA",
    verified: true,
    about: "Hammom va oshxona, keramogranit 60×60 va 120×60, mozaika.",
    services: [
      {
        name: "Devor kafeli",
        price: "90 000 / m²"
      },
      {
        name: "Pol keramograniti",
        price: "100 000 / m²"
      },
      {
        name: "Zatirka va germetik",
        price: "15 000 / m²"
      }
    ]
  },
  {
    id: 4,
    name: "Aziz brigadasi, 5 kishi",
    spec: "brigada",
    rating: 4.7,
    reviewCount: 52,
    years: 15,
    jobs: 64,
    district: "Sergeli",
    priceFrom: "kalitgacha m² 1 200 000 so‘mdan",
    initials: "AB",
    verified: true,
    about: "Kvartira va uylarni kalitgacha ta’mirlash: suvoq, styajka, pardoz. Ishni kelishilgan narxda topshiramiz.",
    services: [
      {
        name: "Ta’mir kalitgacha",
        price: "1 200 000 / m²"
      },
      {
        name: "Styajka",
        price: "38 000 / m²"
      },
      {
        name: "Gipsokarton devor",
        price: "110 000 / m²"
      }
    ]
  },
  {
    id: 5,
    name: "Dilshod Karimov",
    spec: "suvoqchi",
    rating: 4.8,
    reviewCount: 61,
    years: 7,
    jobs: 150,
    district: "Olmazor",
    priceFrom: "m² 45 000 so‘mdan",
    initials: "DK",
    verified: false,
    about: "Gipsli va sement shtukaturka, mayaklar bo‘yicha.",
    services: [
      {
        name: "Gipsli shtukaturka",
        price: "45 000 / m²"
      },
      {
        name: "Sement shtukaturka",
        price: "50 000 / m²"
      },
      {
        name: "Shpaklyovka",
        price: "25 000 / m²"
      }
    ]
  },
  {
    id: 6,
    name: "Nodira Usmonova",
    spec: "boyoqchi",
    rating: 4.9,
    reviewCount: 83,
    years: 6,
    jobs: 210,
    district: "Yakkasaroy",
    priceFrom: "m² 38 000 so‘mdan",
    initials: "NU",
    verified: true,
    about: "Devor va shiftni bo‘yash, dekorativ suvoq.",
    services: [
      {
        name: "Bo‘yash, 2 qatlam",
        price: "22 000 / m²"
      },
      {
        name: "Shpaklyovka + bo‘yash",
        price: "38 000 / m²"
      },
      {
        name: "Dekorativ suvoq",
        price: "85 000 / m²"
      }
    ]
  },
  {
    id: 7,
    name: "Rustam Xolmatov",
    spec: "gkl",
    rating: 4.6,
    reviewCount: 40,
    years: 12,
    jobs: 95,
    district: "Bektemir",
    priceFrom: "m² 110 000 so‘mdan",
    initials: "RX",
    verified: true,
    about: "Gipsokarton shift va devorlar, ko‘p darajali shiftlar, yoritish uchun nishalar.",
    services: [
      {
        name: "Gipsokarton shift",
        price: "120 000 / m²"
      },
      {
        name: "Gipsokarton devor",
        price: "110 000 / m²"
      },
      {
        name: "Ko‘p darajali shift",
        price: "180 000 / m²"
      }
    ]
  },
  {
    id: 8,
    name: "Otabek Yusupov",
    spec: "kafel",
    rating: 4.7,
    reviewCount: 45,
    years: 5,
    jobs: 88,
    district: "Chilonzor",
    priceFrom: "m² 80 000 so‘mdan",
    initials: "OY",
    verified: false,
    about: "Kafel va keramogranit, hammomni to‘liq ta’mirlash.",
    services: [
      {
        name: "Devor kafeli",
        price: "80 000 / m²"
      },
      {
        name: "Pol kafeli",
        price: "85 000 / m²"
      }
    ]
  },
  {
    id: 9,
    name: "Shohruh Nazarov",
    spec: "elektrik",
    rating: 4.6,
    reviewCount: 33,
    years: 4,
    jobs: 70,
    district: "Yashnobod",
    priceFrom: "nuqta 30 000 so‘mdan",
    initials: "SN",
    verified: true,
    about: "Kvartiralarda elektr montaji, LED yoritish.",
    services: [
      {
        name: "Nuqta o‘rnatish",
        price: "30 000 / nuqta"
      },
      {
        name: "Lyustra osish",
        price: "80 000"
      }
    ]
  }
]

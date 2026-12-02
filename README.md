# UstaTop — ustalar bozori (UI only)

O'zbekistondagi quruvchilar ("usta"lar) uchun marketplace frontend + **3D interyer dizayn** moduli.
Backend, admin panel yo'q — barcha ma'lumotlar `src/data` ichidagi namunaviy (mock) ma'lumotlar.

## Ishga tushirish
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build (dist/)
```

## Stack
Vite · React 18 · TypeScript · Tailwind CSS 3 · React Router · Zustand · three.js (react-three-fiber + drei) · lucide-react

## Tillar (i18n)
Uz (lotin) va Rus tillari. Sarlavhadagi UZ/RU tugmasi tilni almashtiradi (`localStorage` da saqlanadi). Manba matnlar o'zbekcha, `src/i18n/ru.ts` lug'atida ruscha tarjima; `t('matn')` / `tr('matn')` — topilmasa o'zbekcha matn ko'rsatiladi. Yangi til qo'shish uchun yangi lug'at yarating.

## Sahifalar
`/` bosh sahifa · `/ustalar` katalog + filtr · `/ustalar/:id` usta profili · `/buyurtmalar` ochiq ishlar ·
`/buyurtma/yangi` buyurtma formasi · `/dizayn` 3D interyer dizayn (lazy-loaded)

## 3D dizayn qanday ishlaydi (`src/planner`)
1. `parser.ts` — erkin matnni (uz/ru/en) tahlil qiladi: xona turi, `5x4`/uzunlik-eni/kv.m, shift, deraza/eshik soni, uslub, pol.
2. `geometry.ts` — xona devorlari koordinatalari, eshik/deraza avtomatik joylashuvi.
3. `layout.ts` — qoidalarga asoslangan avto-joylashtirish: eshik ochilish zonasi, deraza ostidagi balandlik, to'qnashuvlar, xona turiga xos tartib (krovat→tumba→shkaf, TV→divan→stol, oshxona qatori, hammom).
4. `Scene.tsx` / `Furniture.tsx` — protsedurali 3D (tashqi model fayllarsiz): devorlar teshiklar bilan, pol teksturasi, 30 ga yaqin mebel modeli, sudrab ko'chirish, aylantirish, rang tanlash, 3 ko'rinish (3D / reja / ichkaridan), PNG saqlash.
5. `estimate.ts` — taxminiy material + usta xizmati + mebel smetasi; `ROOM_TRADES` orqali kerakli ustalarga havola.

Holat `localStorage` da saqlanadi (`ustatop-planner-v1`).

## Keyingi qadamlar
Haqiqiy GLB mebel modellari, API ulash, autentifikatsiya.

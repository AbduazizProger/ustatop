# STROY — qurilish bozori (UI prototip)

Mobil-birinchi ilova: katalog, savat, smeta (kalkulyator + 3D), ustalar, buyurtmalar. Backend yo‘q, barcha ma’lumotlar namunaviy.

## Ishga tushirish
```bash
npm install
npm run dev
npm run build
```

## Tuzilishi
- `index.html`, `src/styles.css`, `src/app.js` — ilova (vanilla JS, `V.<sahifa>` render funksiyalari, hash router).
- `src/smeta3d` — «Smeta → 3D smeta» bo‘limi (React, faqat ochilganda yuklanadi).
- `src/planner` — 3D reja mantiqi: matnni tahlil qilish, avto-joylashtirish, 3D sahna, `estimate.ts`.

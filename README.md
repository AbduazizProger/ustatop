# STROY — qurilish bozori (frontend)

Mobil-birinchi ilova: katalog, savat, buyurtmalar, smeta (kalkulyator + 3D), ustalar, profil. Backend hali yo‘q: ma’lumotlar `data` qatlamidagi namunaviy (mock) repozitoriylardan keladi.

## Ishga tushirish
```bash
npm install
npm run dev
npm run build
```

## Arxitektura
Feature-based Clean Architecture. Bog‘liqlik yo‘nalishi: `presentation → domain ← data`.

```
src/
  app/        kirish nuqtasi, marshrutlar, umumiy qobiq, container.ts (DI)
  shared/     UI primitivlari, formatlash, uslublar
  features/<nomi>/
    domain/        entity, repozitoriy interfeysi, biznes qoidalar (sof TypeScript)
    data/          repozitoriy implementatsiyasi va namunaviy ma’lumotlar
    presentation/  sahifalar, komponentlar, zustand store’lar
```

Featurelar: `catalog`, `cart`, `orders`, `estimate`, `planner` (3D), `masters`, `account`.

Backend ulanganda har bir `Mock…Repository` o‘rniga HTTP implementatsiya yoziladi va faqat `src/app/container.ts` o‘zgaradi.

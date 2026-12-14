# STROY Seller — sotuvchi kabineti (frontend)

Buyurtmalar, tovarlar, moliya, reklama, sharhlar, xodimlar va ro‘yxatdan o‘tish. Keng ekranda yon menyu, telefonda pastki tablar. Backend hali yo‘q: ma’lumotlar `data` qatlamidagi namunaviy (mock) repozitoriylardan keladi va sahifa yangilanganda qayta tiklanadi.

## Ishga tushirish
```bash
npm install
npm run dev
npm run build
```

## Arxitektura
React, TypeScript, Vite, React Router, Zustand. Feature-based Clean Architecture, `marketplace` bilan bir xil: `presentation → domain ← data`.

```
src/
  app/        kirish nuqtasi, marshrutlar, umumiy qobiq, container.ts (DI)
  shared/     UI primitivlari, formatlash, uslublar
  features/<nomi>/
    domain/        entity, repozitoriy interfeysi, biznes qoidalar (sof TypeScript)
    data/          repozitoriy implementatsiyasi va namunaviy ma’lumotlar
    presentation/  sahifalar, komponentlar, zustand store’lar
```

Backend ulanganda har bir `Mock…Repository` o‘rniga HTTP implementatsiya yoziladi va faqat `src/app/container.ts` o‘zgaradi.

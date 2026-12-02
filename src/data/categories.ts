export interface Category {
  id: string
  name: string
  icon: string // lucide icon name, resolved in components/CategoryIcon
  hint: string
  from: number // approximate starting price, so'm
  unit: string
}

export const categories: Category[] = [
  { id: 'santexnik', name: 'Santexnik', icon: 'Droplets', hint: "Quvur, vanna, kanalizatsiya", from: 150000, unit: 'kun' },
  { id: 'elektrik', name: 'Elektrik', icon: 'Zap', hint: "Sim tortish, rozetka, shchit", from: 160000, unit: 'kun' },
  { id: 'plitkachi', name: 'Plitkachi', icon: 'Grid3x3', hint: "Kafel, keramogranit, mozaika", from: 55000, unit: 'm²' },
  { id: 'malyar', name: 'Malyar / Shpaklyovkachi', icon: 'PaintRoller', hint: "Bo'yash, shpaklyovka, oboy", from: 25000, unit: 'm²' },
  { id: 'gipsokarton', name: 'Gipsokartonchi', icon: 'Layers', hint: "Shift, devor, arka", from: 45000, unit: 'm²' },
  { id: 'duradgor', name: 'Duradgor', icon: 'Hammer', hint: "Eshik, mebel, parket", from: 180000, unit: 'kun' },
  { id: 'payvandchi', name: 'Payvandchi', icon: 'Flame', hint: "Darvoza, panjara, konstruksiya", from: 200000, unit: 'kun' },
  { id: 'tom', name: 'Tom yopuvchi', icon: 'Home', hint: "Shifer, metall profil, izolyatsiya", from: 40000, unit: 'm²' },
  { id: 'gisht', name: "G'isht teruvchi", icon: 'BrickWall', hint: "Devor, to'siq, poydevor", from: 220000, unit: 'kun' },
  { id: 'kondisioner', name: 'Konditsioner ustasi', icon: 'Wind', hint: "O'rnatish va ta'mirlash", from: 250000, unit: 'dona' },
  { id: 'dizayner', name: 'Interyer dizayner', icon: 'Ruler', hint: "Loyiha, 3D vizualizatsiya", from: 80000, unit: 'm²' },
  { id: 'pol', name: 'Pol ustasi', icon: 'Square', hint: "Laminat, styajka, linoleum", from: 30000, unit: 'm²' },
]

export const categoryById = (id: string) => categories.find((c) => c.id === id)

import type { Product } from '../domain/entities'
import type { ProductRepository } from '../domain/ProductRepository'

export class MockProductRepository implements ProductRepository {
  async list(): Promise<Product[]> {
    return [
      { id: 1, category: 'sement', name: 'Portlandsement M400 D20, 50 kg', price: 48000, unit: 'qop', stock: 18, minOrder: 1, weight: 50, status: 'sale', hasNorm: true, norm: { type: 'kgm2', value: '0,4', note: 'styajka: 0,4 qop/m² (5 sm)' }, art: { kind: 'bag', color: '#FFC800' } },
      { id: 2, category: 'sement', name: 'Qum yuvilgan, 1 m³', price: 170000, unit: 'm³', stock: 42, minOrder: 1, weight: 1500, status: 'sale', hasNorm: true, art: { kind: 'pile', color: '#E3C58E' } },
      { id: 3, category: 'sement', name: 'Gipsli shtukaturka, 30 kg', price: 63000, unit: 'qop', stock: 240, minOrder: 1, weight: 30, status: 'sale', hasNorm: true, norm: { type: 'kgm2', value: '9', note: '' }, art: { kind: 'bag', color: '#A9BCD2' } },
      { id: 4, category: 'sement', name: 'Shpaklyovka finish, 20 kg', price: 66000, unit: 'qop', stock: 96, minOrder: 1, weight: 20, status: 'sale', hasNorm: false, art: { kind: 'bag', color: '#EDEFF2' } },
      { id: 5, category: 'sement', name: 'Kafel kleyi C1, 25 kg', price: 52000, unit: 'qop', stock: 6, minOrder: 1, weight: 25, status: 'sale', hasNorm: true, norm: { type: 'kgm2', value: '4,5', note: '' }, art: { kind: 'bag', color: '#7FB77E' } },
      { id: 6, category: 'boyoq', name: 'Grunt chuqur singuvchi, 10 L', price: 106000, unit: 'kanistr', stock: 30, minOrder: 1, weight: 10, status: 'sale', hasNorm: false, art: { kind: 'bucket', color: '#7FB77E' } },
      { id: 7, category: 'gkl', name: 'Gipsokarton 12,5 mm, 2500×1200', price: 72000, unit: 'list', stock: 120, minOrder: 1, weight: 25, status: 'sale', hasNorm: true, norm: { type: 'kgm2', value: '0,37', note: '' }, art: { kind: 'gkl' } },
      { id: 8, category: 'gkl', name: 'Profil CD-60, 3 m', price: 26000, unit: 'dona', stock: 0, minOrder: 10, weight: 1.6, status: 'stop', hasNorm: true, norm: { type: 'kgm2', value: '1,1', note: '' }, art: { kind: 'prof' } },
      { id: 9, category: 'boyoq', name: 'Akril bo‘yoq, ichki devor, 10 L', price: 356000, unit: 'chelak', stock: 14, minOrder: 1, weight: 13, status: 'moderation', hasNorm: true, art: { kind: 'bucket', color: '#FFC800' } },
      { id: 10, category: 'oboi', name: 'Plintus PVX, eman, 2,5 m', price: 16500, unit: 'dona', stock: 300, minOrder: 10, weight: 0.5, status: 'rejected', rejectReason: 'Rasm sifatsiz: mahsulot to‘liq ko‘rinmayapti', hasNorm: true, art: { kind: 'lam', color: '#C49A6C' } },
      { id: 11, category: 'kafel', name: 'Laminat ostiga podlojka 3 mm, 10 m²', price: 41000, unit: 'rulon', stock: 55, minOrder: 1, weight: 1, status: 'sale', hasNorm: true, norm: { type: 'kgm2', value: '0,105', note: '' }, art: { kind: 'rollm', color: '#9BC7A4' } },
      { id: 12, category: 'asbob', name: 'Shurupovert akkumulyatorli, 18 V', price: 890000, unit: 'dona', stock: 8, minOrder: 1, weight: 2, status: 'sale', hasNorm: null, art: { kind: 'drill' } },
    ]
  }
}

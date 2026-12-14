import { useState } from 'react'
import { useCatalog } from '../../../app/services'
import { Icon } from '../../../shared/ui/Icon'
import { Sheet } from '../../../shared/ui/Sheet'
import { Chip, PageHeader } from '../../../shared/ui/primitives'
import { activeFilterCount, searchProducts, type CatalogFilter, type SortId } from '../domain/search'
import { CategoryRail, ProductCard } from './components'
import { useCatalogFilter } from './catalogStore'
import { AdSell, OffersSection } from './offers'

const SUGGESTIONS = ['laminat', 'kafel kleyi', 'gipsokarton', 'oboi', 'akril bo‘yoq', 'aralashtirgich']
const SORTS: [SortId, string][] = [['pop', 'Ommabop'], ['cheap', 'Arzonroq'], ['dear', 'Qimmatroq'], ['rate', 'Reyting']]

function FilterSheet({ onClose }: { onClose: () => void }) {
  const catalog = useCatalog()
  const { filter, patch, reset } = useCatalogFilter()
  const [draft, setDraft] = useState<CatalogFilter>(filter)
  const edit = (change: Partial<CatalogFilter>) => setDraft((d) => ({ ...d, ...change }))
  return (
    <Sheet title="Filtrlar" onClose={onClose}>
      <div className="sm-form">
        <div className="field"><span>Baza</span>
          <div className="chips" style={{ margin: 0, padding: 0, flexWrap: 'wrap' }}>
            <Chip on={draft.baseId === 'all'} onClick={() => edit({ baseId: 'all' })}>Hammasi</Chip>
            {catalog.bases.map((b) => <Chip key={b.id} on={draft.baseId === b.id} onClick={() => edit({ baseId: b.id })}>{b.short}</Chip>)}
          </div>
        </div>
        <label className="field"><span>Narx, gacha (so‘m)</span>
          <input className="inp num" type="number" inputMode="numeric" value={draft.maxPrice} placeholder="masalan, 200000" onChange={(e) => edit({ maxPrice: e.target.value })} />
        </label>
        <label className="chk"><input type="checkbox" checked={draft.inStockOnly} onChange={(e) => edit({ inStockOnly: e.target.checked })} /> Faqat omborda borlari</label>
        <div className="field"><span>Saralash</span>
          <div className="optg">{SORTS.map(([id, name]) => <button type="button" key={id} className="ob" aria-pressed={draft.sort === id} onClick={() => edit({ sort: id })}><b>{name}</b></button>)}</div>
        </div>
        <div className="g2">
          <button type="button" className="btn sec" onClick={() => { reset(); onClose() }}>Tozalash</button>
          <button type="button" className="btn pri" onClick={() => { patch(draft); onClose() }}>Ko‘rsatish</button>
        </div>
      </div>
    </Sheet>
  )
}

export default function CatalogPage() {
  const catalog = useCatalog()
  const { filter, patch, reset } = useCatalogFilter()
  const [filtering, setFiltering] = useState(false)
  const products = searchProducts(catalog, filter)
  const count = activeFilterCount(filter)
  const browsing = !filter.query.trim() && filter.categoryId === 'all'
  const caption = [
    `${products.length} ta mahsulot`,
    filter.categoryId !== 'all' && catalog.category(filter.categoryId).name,
    filter.query.trim() && `“${filter.query.trim()}” bo‘yicha`,
  ].filter(Boolean).join(' · ')

  return (
    <>
      <PageHeader title="Katalog" subtitle="Narxlar bazalar bo‘yicha eng arzonidan" />
      <div style={{ marginBottom: 14 }}><CategoryRail withAll selected={filter.categoryId} onSelect={(categoryId) => patch({ categoryId })} /></div>
      <div className="chips" style={{ marginBottom: 14 }}>
        <Chip on={count > 0} onClick={() => setFiltering(true)}><Icon name="filter" size={16} stroke={2} /> Filtrlar{count ? ` · ${count}` : ''}</Chip>
        <Chip on={filter.baseId === 'all'} onClick={() => patch({ baseId: 'all' })}>Barcha bazalar</Chip>
        {catalog.bases.map((b) => <Chip key={b.id} on={filter.baseId === b.id} onClick={() => patch({ baseId: b.id })}><Icon name="wh" size={14} /> {b.short}</Chip>)}
      </div>
      {browsing && (
        <div className="chips" style={{ marginBottom: 12 }}>
          <span className="small muted" style={{ alignSelf: 'center', whiteSpace: 'nowrap' }}>Ko‘p qidiriladi:</span>
          {SUGGESTIONS.map((query) => <Chip key={query} onClick={() => patch({ query })}>{query}</Chip>)}
        </div>
      )}
      {browsing && !count && <OffersSection />}
      <p className="small muted" style={{ margin: '0 0 12px' }}>{caption}</p>
      <div className="grid">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
        {!products.length && (
          <div className="empty" style={{ gridColumn: '1/-1' }}>
            <b>Hech narsa topilmadi</b>So‘rovni qisqartiring yoki filtrlarni tozalang.<br />
            <button type="button" className="btn sec sm" onClick={reset}>Filtrlarni tozalash</button>
          </div>
        )}
      </div>
      {browsing && !count && <AdSell />}
      {filtering && <FilterSheet onClose={() => setFiltering(false)} />}
    </>
  )
}

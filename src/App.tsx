import { useT } from './i18n'
import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import Buyurtmalar from './pages/Buyurtmalar'
import Home from './pages/Home'
import Ustalar from './pages/Ustalar'
import UstaDetail from './pages/UstaDetail'
import YangiBuyurtma from './pages/YangiBuyurtma'

const Dizayn = lazy(() => import('./pages/Dizayn'))

const Loading = () => { const t = useT(); return <div className="grid min-h-[60vh] place-items-center text-sm text-ink-400">{t('3D dizayn yuklanmoqda…')}</div> }

export default function App() {
  const t = useT()
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="ustalar" element={<Ustalar />} />
        <Route path="ustalar/:id" element={<UstaDetail />} />
        <Route path="buyurtmalar" element={<Buyurtmalar />} />
        <Route path="buyurtma/yangi" element={<YangiBuyurtma />} />
        <Route path="dizayn" element={<Suspense fallback={<Loading />}><Dizayn /></Suspense>} />
        <Route path="*" element={<div className="px-4 py-32 text-center text-xl font-bold">{t("404 — sahifa topilmadi")}</div>} />
      </Route>
    </Routes>
  )
}

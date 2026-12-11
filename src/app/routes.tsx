import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AuthPage from '../features/account/presentation/AuthPage'
import { RequireAuth } from '../features/account/presentation/auth'
import { AddressesPage, CardsPage, CompanyPage, ProfileEditPage } from '../features/account/presentation/pages'
import ProfilePage from '../features/account/presentation/ProfilePage'
import { HelpPage, NotificationsPage, SettingsPage } from '../features/account/presentation/service-pages'
import CartPage from '../features/cart/presentation/CartPage'
import CheckoutPage from '../features/cart/presentation/CheckoutPage'
import { BasesPage, FavoritesPage, StorePage, TopPage } from '../features/catalog/presentation/browse'
import CatalogPage from '../features/catalog/presentation/CatalogPage'
import HomePage from '../features/catalog/presentation/HomePage'
import OffersPage from '../features/catalog/presentation/OffersPage'
import ProductPage from '../features/catalog/presentation/ProductPage'
import { EstimatePage, SavedEstimatesPage } from '../features/estimate/presentation/pages'
import { JobPostPage, MastersPage } from '../features/masters/presentation/pages'
import { OrderPage, OrdersPage, SuccessPage } from '../features/orders/presentation/pages'
import { Layout } from './layout/Layout'

const guarded = (title: string, page: ReactNode) => <RequireAuth title={title}>{page}</RequireAuth>

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="katalog" element={<CatalogPage />} />
        <Route path="mahsulot/:id" element={<ProductPage />} />
        <Route path="dokon/:id" element={<StorePage />} />
        <Route path="top" element={<TopPage />} />
        <Route path="takliflar" element={<OffersPage />} />
        <Route path="bazalar" element={<BasesPage />} />
        <Route path="sevimlilar" element={<FavoritesPage />} />
        <Route path="smeta" element={<EstimatePage />} />
        <Route path="smetalarim" element={guarded('Saqlangan smetalar', <SavedEstimatesPage />)} />
        <Route path="ustalar" element={<MastersPage />} />
        <Route path="elon" element={<JobPostPage />} />
        <Route path="savat" element={<CartPage />} />
        <Route path="rasmiylashtirish" element={<CheckoutPage />} />
        <Route path="tayyor" element={<SuccessPage />} />
        <Route path="buyurtmalar" element={guarded('Buyurtmalarim', <OrdersPage />)} />
        <Route path="buyurtma/:no" element={guarded('Buyurtma', <OrderPage />)} />
        <Route path="kirish" element={<AuthPage />} />
        <Route path="profil" element={<ProfilePage />} />
        <Route path="profil-tahrir" element={guarded('Profilni tahrirlash', <ProfileEditPage />)} />
        <Route path="manzillar" element={guarded('Manzillarim', <AddressesPage />)} />
        <Route path="kartalar" element={guarded('To‘lov kartalari', <CardsPage />)} />
        <Route path="bildirishnomalar" element={guarded('Bildirishnomalar', <NotificationsPage />)} />
        <Route path="kompaniya" element={guarded('Kompaniya ma’lumotlari', <CompanyPage />)} />
        <Route path="sozlamalar" element={<SettingsPage />} />
        <Route path="yordam" element={<HelpPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

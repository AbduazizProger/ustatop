import { Navigate, Route, Routes } from 'react-router-dom'
import AdsPage from '../features/ads/presentation/AdsPage'
import RegisterPage from '../features/auth/presentation/RegisterPage'
import DashboardPage from '../features/dashboard/presentation/DashboardPage'
import FinancePage from '../features/finance/presentation/FinancePage'
import NotificationsPage from '../features/notifications/presentation/NotificationsPage'
import OrderPage from '../features/orders/presentation/OrderPage'
import OrdersPage from '../features/orders/presentation/OrdersPage'
import ProductFormPage from '../features/products/presentation/ProductFormPage'
import ProductsPage from '../features/products/presentation/ProductsPage'
import ReviewsPage from '../features/reviews/presentation/ReviewsPage'
import StaffPage from '../features/staff/presentation/StaffPage'
import { HelpPage, OfferPage, StoreEditPage } from '../features/store/presentation/pages'
import ProfilePage from '../features/store/presentation/ProfilePage'
import { Layout } from './layout/Layout'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="kirish" element={<Layout bare />}>
        <Route index element={<RegisterPage />} />
      </Route>
      <Route element={<Layout />}>
        <Route index element={<DashboardPage />} />
        <Route path="buyurtmalar" element={<OrdersPage />} />
        <Route path="buyurtma/:no" element={<OrderPage />} />
        <Route path="tovarlar" element={<ProductsPage />} />
        <Route path="tovar/:id" element={<ProductFormPage />} />
        <Route path="moliya" element={<FinancePage />} />
        <Route path="reklama" element={<AdsPage />} />
        <Route path="sharhlar" element={<ReviewsPage />} />
        <Route path="xodimlar" element={<StaffPage />} />
        <Route path="profil" element={<ProfilePage />} />
        <Route path="dokon" element={<StoreEditPage />} />
        <Route path="shartnoma" element={<OfferPage />} />
        <Route path="yordam" element={<HelpPage />} />
        <Route path="bildirishnomalar" element={<NotificationsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

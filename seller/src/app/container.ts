// composition root: the only place that knows which data implementations are used
import { MockAdRepository } from '../features/ads/data/MockAdRepository'
import { useAds } from '../features/ads/presentation/adStore'
import { MockFinanceRepository } from '../features/finance/data/MockFinanceRepository'
import { useFinance } from '../features/finance/presentation/financeStore'
import { MockNotificationRepository } from '../features/notifications/data/MockNotificationRepository'
import { useNotifications } from '../features/notifications/presentation/notificationStore'
import { MockOrderRepository } from '../features/orders/data/MockOrderRepository'
import { useOrders } from '../features/orders/presentation/orderStore'
import { MockProductRepository } from '../features/products/data/MockProductRepository'
import { useProducts } from '../features/products/presentation/productStore'
import { MockReviewRepository } from '../features/reviews/data/MockReviewRepository'
import { useReviews } from '../features/reviews/presentation/reviewStore'
import { MockStaffRepository } from '../features/staff/data/MockStaffRepository'
import { useStaff } from '../features/staff/presentation/staffStore'
import { MockStoreRepository } from '../features/store/data/MockStoreRepository'
import { useStore } from '../features/store/presentation/storeStore'

const repositories = {
  store: new MockStoreRepository(),
  orders: new MockOrderRepository(),
  products: new MockProductRepository(),
  finance: new MockFinanceRepository(),
  ads: new MockAdRepository(),
  reviews: new MockReviewRepository(),
  staff: new MockStaffRepository(),
  notifications: new MockNotificationRepository(),
}

/** loads the cabinet's data into the stores before the first render */
export async function hydrate() {
  const [store, orders, products, finance, ads, reviews, staff, notifications] = await Promise.all([
    repositories.store.get(),
    repositories.orders.list(),
    repositories.products.list(),
    repositories.finance.get(),
    repositories.ads.get(),
    repositories.reviews.list(),
    repositories.staff.list(),
    repositories.notifications.list(),
  ])
  useStore.setState(store)
  useOrders.setState({ orders })
  useProducts.setState({ products })
  useFinance.setState(finance)
  useAds.setState(ads)
  useReviews.setState({ reviews })
  useStaff.setState({ staff })
  useNotifications.setState({ items: notifications })
}

import { BookingModal } from './components/BookingModal';
import { QuickViewModal } from './components/QuickViewModal';
import { StoreFooter } from './components/StoreFooter';
import { StoreHeader } from './components/StoreHeader';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import {
  AdminAnalyticsPage,
  AdminCustomersPage,
  AdminSettingsPage,
} from './pages/admin/AdminSubPages';
import { OrderManagementPage } from './pages/admin/OrderManagementPage';
import { ProductManagementPage } from './pages/admin/ProductManagementPage';

function AppContent() {
  const { route } = useStore();

  const isAdminRoute = route.startsWith('admin-');

  const renderContent = () => {
    if (isAdminRoute) {
      return (
        <AdminLayout>
          {route === 'admin-dashboard' && <AdminDashboardPage />}
          {route === 'admin-products' && <ProductManagementPage />}
          {route === 'admin-orders' && <OrderManagementPage />}
          {route === 'admin-customers' && <AdminCustomersPage />}
          {route === 'admin-analytics' && <AdminAnalyticsPage />}
          {route === 'admin-settings' && <AdminSettingsPage />}
        </AdminLayout>
      );
    }

    if (route === 'checkout') {
      return <CheckoutPage />;
    }

    return (
      <div className="min-h-screen flex flex-col bg-transparent text-on-surface">
        <StoreHeader />
        {route === 'home' && <HomePage />}
        {route === 'shop' && <ShopPage />}
        {route === 'product' && <ProductDetailPage />}
        {route === 'cart' && <CartPage />}
        {route === 'confirmation' && <OrderConfirmationPage />}
        <StoreFooter />
      </div>
    );
  };

  return (
    <>
      {renderContent()}
      <QuickViewModal />
      <BookingModal />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}

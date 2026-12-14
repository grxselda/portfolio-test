import React from 'react';
import { MaMartProvider, useMaMart } from './store/MaMartContext';
import Header from './components/Header';
import ToastRegion from './components/Toast';
import { HomePage, ProductDetailPage, SearchCategoryPage, WishlistPage } from './pages/StorefrontPages';
import { LoginPage, RegisterPage, RoleSelectionPage, ProfilePage, EditProfilePage } from './pages/AuthProfilePages';
import { DashboardBuyer, CartPage, CheckoutPage, OrdersPage, WalletPage } from './pages/BuyerPages';
import { DashboardSeller, EditTokoPage, ProdukSayaPage, TambahEditProdukPage, PesananMasukPage, LaporanPendapatanPage } from './pages/SellerPages';
import { DashboardDriver, PesananTersediaPage, KelolaPengirimanPage, RiwayatDriverPage } from './pages/DriverPages';
import {
  DashboardAdmin,
  ManajemenPenggunaPage,
  ManajemenTokoPage,
  ManajemenProdukPage,
  ManajemenPesananPage,
  ManajemenVoucherPage,
  PengirimanSlaPage
} from './pages/AdminPages';

function RouteView() {
  const { route } = useMaMart();

  switch (route) {
    case 'home':
    case 'landing':
    case 'listing':
      return <HomePage />;
    case 'detail':
      return <ProductDetailPage />;
    case 'search':
      return <SearchCategoryPage />;
    case 'wishlist':
      return <WishlistPage />;
    case 'login':
      return <LoginPage />;
    case 'register':
      return <RegisterPage />;
    case 'role-login':
    case 'role-register':
      return <RoleSelectionPage />;
    case 'profile':
      return <ProfilePage />;
    case 'edit-profile':
      return <EditProfilePage />;
    case 'buyer-dashboard':
      return <DashboardBuyer />;
    case 'cart':
      return <CartPage />;
    case 'checkout':
      return <CheckoutPage />;
    case 'orders':
      return <OrdersPage />;
    case 'wallet':
      return <WalletPage />;
    case 'seller-dashboard':
      return <DashboardSeller />;
    case 'edit-toko':
      return <EditTokoPage />;
    case 'seller-products':
      return <ProdukSayaPage />;
    case 'seller-product-form':
      return <TambahEditProdukPage />;
    case 'seller-orders':
      return <PesananMasukPage />;
    case 'seller-report':
      return <LaporanPendapatanPage />;
    case 'driver-dashboard':
      return <DashboardDriver />;
    case 'driver-available':
      return <PesananTersediaPage />;
    case 'driver-manage':
      return <KelolaPengirimanPage />;
    case 'driver-history':
      return <RiwayatDriverPage />;
    case 'admin-dashboard':
      return <DashboardAdmin />;
    case 'admin-users':
      return <ManajemenPenggunaPage />;
    case 'admin-stores':
      return <ManajemenTokoPage />;
    case 'admin-products':
      return <ManajemenProdukPage />;
    case 'admin-orders':
      return <ManajemenPesananPage />;
    case 'admin-vouchers':
      return <ManajemenVoucherPage />;
    case 'admin-sla':
      return <PengirimanSlaPage />;
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <MaMartProvider>
      <Header />
      <main id="main-content">
        <RouteView />
      </main>
      <ToastRegion />
    </MaMartProvider>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { formatRupiah } from '../data/initialData';

const WORKSPACE_MENUS = {
  buyer: {
    backLabel: 'Kembali ke Beranda',
    tabs: [
      { route: 'buyer-dashboard', label: 'Ringkasan Buyer' },
      { route: 'cart', label: 'Keranjang' },
      { route: 'orders', label: 'Pesanan Saya' },
      { route: 'wallet', label: 'Dompet' },
      { route: 'wishlist', label: 'Favorit' },
      { route: 'profile', label: 'Profil Akun' }
    ]
  },
  seller: {
    backLabel: 'Beranda Belanja',
    tabs: [
      { route: 'seller-dashboard', label: 'Ringkasan Toko' },
      { route: 'seller-products', label: 'Produk Saya' },
      { route: 'seller-product-form', label: 'Tambah Produk' },
      { route: 'seller-orders', label: 'Pesanan Masuk' },
      { route: 'seller-report', label: 'Laporan' },
      { route: 'edit-toko', label: 'Edit Toko' }
    ]
  },
  driver: {
    backLabel: 'Beranda Belanja',
    tabs: [
      { route: 'driver-dashboard', label: 'Ringkasan Driver' },
      { route: 'driver-available', label: 'Pesanan Tersedia' },
      { route: 'driver-manage', label: 'Pengiriman Aktif' },
      { route: 'driver-history', label: 'Riwayat & Laporan' }
    ]
  },
  admin: {
    backLabel: 'Beranda Belanja',
    tabs: [
      { route: 'admin-dashboard', label: 'Ringkasan' },
      { route: 'admin-users', label: 'Pengguna' },
      { route: 'admin-stores', label: 'Toko' },
      { route: 'admin-products', label: 'Produk' },
      { route: 'admin-orders', label: 'Pesanan' },
      { route: 'admin-vouchers', label: 'Voucher' },
      { route: 'admin-sla', label: 'Pengiriman & SLA' }
    ]
  }
};

const WORKSPACE_ROLES = [
  { role: 'Buyer', label: 'Belanja (Buyer)', desc: 'Beranda & transaksi belanja', dotColor: '#16a34a' },
  { role: 'Seller', label: 'Seller Centre', desc: 'Kelola toko & pesanan masuk', dotColor: '#ea580c' },
  { role: 'Driver', label: 'Mitra Driver', desc: 'Ambil & antar pesanan lokal', dotColor: '#ca8a04' },
  { role: 'Admin', label: 'Panel Admin', desc: 'Kelola pengguna, toko & SLA', dotColor: '#0284c7' }
];

export default function Header() {
  const {
    route,
    navigate,
    switchRole,
    logout,
    isLoggedIn,
    user,
    cartCount,
    wishlistCount,
    activeOrderCount,
    searchQuery,
    setSearchQuery,
    setSelectedCategory
  } = useMaMart();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const menuRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = e => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  useEffect(() => {
    if (!accountMenuOpen) return undefined;
    const onMouseDown = e => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setAccountMenuOpen(false);
      }
    };
    const onKeyDown = e => {
      if (e.key === 'Escape') {
        setAccountMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [accountMenuOpen]);

  const isStorefrontRoute = ['home', 'landing', 'listing', 'detail', 'search', 'wishlist'].includes(route);

  const roleTheme = (() => {
    if (isStorefrontRoute) return 'header-storefront';
    if (route.startsWith('seller') || route === 'edit-toko') return 'role-seller';
    if (route.startsWith('driver')) return 'role-driver';
    if (route.startsWith('admin')) return 'role-admin';
    if (route === 'profile' || route === 'edit-profile') {
      return `role-${user.activeRole.toLowerCase()}`;
    }
    return 'role-buyer';
  })();

  const activeWorkspace = (() => {
    if (route.startsWith('seller') || route === 'edit-toko') return 'seller';
    if (route.startsWith('driver')) return 'driver';
    if (route.startsWith('admin')) return 'admin';
    if (['buyer-dashboard', 'cart', 'checkout', 'orders', 'wallet', 'profile', 'edit-profile'].includes(route)) {
      return 'buyer';
    }
    return null;
  })();

  const roleLabel =
    roleTheme === 'role-seller'
      ? 'Seller'
      : roleTheme === 'role-driver'
      ? 'Driver'
      : roleTheme === 'role-admin'
      ? 'Admin'
      : roleTheme === 'role-buyer'
      ? 'Buyer'
      : null;

  const handleSearch = e => {
    e.preventDefault();
    setSearchQuery(localSearch.trim());
    setSelectedCategory('Semua');
    navigate('search');
    setDrawerOpen(false);
    setAccountMenuOpen(false);
  };

  const goPopoverRoute = nextRoute => {
    navigate(nextRoute);
    setAccountMenuOpen(false);
  };

  const chooseRole = roleName => {
    switchRole(roleName, true);
    setAccountMenuOpen(false);
    setDrawerOpen(false);
  };

  const workspaceConfig = activeWorkspace ? WORKSPACE_MENUS[activeWorkspace] : null;
  const userInitial = (user.username || 'G').charAt(0).toUpperCase();

  return (
    <>
      <header className={`site-header ${roleTheme}`}>
        <div className="container header-inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              navigate('home');
              setAccountMenuOpen(false);
            }}
            aria-label="Beranda MaMart"
          >
            <span className="brand-mark-wrap">
              <img src="./assets/logo-white.png" alt="" width="34" height="40" />
            </span>
            <span className="brand-text-group">
              <span className="brand-wordmark">MaMart</span>
              {roleLabel && <span className="brand-role-sub">{roleLabel}</span>}
            </span>
          </button>

          <form className="header-search" role="search" onSubmit={handleSearch}>
            <label htmlFor="global-search" className="sr-only">
              Cari produk di MaMart
            </label>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="#595959" strokeWidth="2" />
              <path d="M20 20l-3.5-3.5" stroke="#595959" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              id="global-search"
              type="search"
              placeholder="Cari di MaMart"
              value={localSearch}
              onChange={e => setLocalSearch(e.target.value)}
            />
            <button type="submit" className="header-search-submit">
              Cari
            </button>
          </form>

          <nav className="header-nav" aria-label="Navigasi utama">
            <button type="button" className="nav-pill-btn" onClick={() => navigate('wishlist')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 20.5s-7-4.5-9-8.8C1.4 8.2 3.6 4.5 7.3 4.5c2 0 3.6 1 4.7 2.5 1.1-1.5 2.7-2.5 4.7-2.5 3.7 0 5.9 3.7 4.3 7.2-2 4.3-9 8.8-9 8.8z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Favorit</span>
              {wishlistCount > 0 && <span className="count-pill-subtle">{wishlistCount}</span>}
            </button>

            <button type="button" className="nav-pill-btn" onClick={() => navigate('cart')} aria-label="Keranjang Belanja">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 8h12l1 12H5L6 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span>Keranjang</span>
              <span className="count-pill">{cartCount}</span>
            </button>

            {isLoggedIn ? (
              <>
                <button type="button" className="nav-pill-btn" onClick={() => navigate('orders')}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                    <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  <span>Pesanan</span>
                  {activeOrderCount > 0 && <span className="count-pill-subtle">{activeOrderCount}</span>}
                </button>

                <div className="account-menu-wrap" ref={menuRef}>
                  <button
                    ref={triggerRef}
                    type="button"
                    className="account-menu-trigger"
                    aria-haspopup="menu"
                    aria-expanded={accountMenuOpen}
                    aria-controls="account-menu-popover"
                    onClick={() => setAccountMenuOpen(o => !o)}
                  >
                    <span className="account-avatar-sm" aria-hidden="true">
                      {userInitial}
                    </span>
                    <span className="account-trigger-name">{user.username}</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d={accountMenuOpen ? 'M18 15l-6-6-6 6' : 'M6 9l6 6 6-6'}
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {accountMenuOpen && (
                    <div id="account-menu-popover" className="account-popover" role="menu" aria-label="Menu akun dan ruang kerja">
                      <div className="popover-header">
                        <span className="popover-avatar-lg" aria-hidden="true">
                          {userInitial}
                        </span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <strong style={{ display: 'block', fontSize: 15 }}>{user.username}</strong>
                          <span className="field-helper" style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {user.email}
                          </span>
                        </div>
                        <span className="badge badge-blue">Peran: {user.activeRole}</span>
                      </div>

                      <button
                        type="button"
                        role="menuitem"
                        className="popover-wallet-btn"
                        onClick={() => goPopoverRoute('wallet')}
                      >
                        <span>Dompet MaMart</span>
                        <strong>{formatRupiah(user.walletBalance)}</strong>
                      </button>

                      <div className="popover-divider" />

                      <div className="popover-section">
                        <span className="popover-section-label">Aktivitas Belanja</span>
                        <button type="button" role="menuitem" className="popover-item" onClick={() => goPopoverRoute('buyer-dashboard')}>
                          <span>Dashboard Buyer</span>
                        </button>
                        <button type="button" role="menuitem" className="popover-item" onClick={() => goPopoverRoute('orders')}>
                          <span>Pesanan Saya</span>
                          {activeOrderCount > 0 && <span className="badge badge-blue">{activeOrderCount}</span>}
                        </button>
                        <button type="button" role="menuitem" className="popover-item" onClick={() => goPopoverRoute('wishlist')}>
                          <span>Produk Favorit</span>
                          <span className="badge badge-neutral">{wishlistCount}</span>
                        </button>
                      </div>

                      <div className="popover-divider" />

                      <div className="popover-section">
                        <span className="popover-section-label">Pindah Ruang Kerja</span>
                        {WORKSPACE_ROLES.map(item => {
                          const isCurrent = user.activeRole === item.role;
                          return (
                            <button
                              key={item.role}
                              type="button"
                              role="menuitem"
                              className={`popover-role-item ${isCurrent ? 'active' : ''}`}
                              onClick={() => chooseRole(item.role)}
                            >
                              <span className="role-dot" style={{ background: item.dotColor }} aria-hidden="true" />
                              <span className="popover-role-text">
                                <strong>{item.label}</strong>
                                <span>{item.desc}</span>
                              </span>
                              {isCurrent && <span className="badge badge-green">Aktif</span>}
                            </button>
                          );
                        })}
                      </div>

                      <div className="popover-divider" />

                      <div className="popover-section">
                        <span className="popover-section-label">Pengaturan Akun</span>
                        <button type="button" role="menuitem" className="popover-item" onClick={() => goPopoverRoute('profile')}>
                          <span>Profil & Pengaturan</span>
                        </button>
                        <button type="button" role="menuitem" className="popover-item" onClick={() => goPopoverRoute('edit-profile')}>
                          <span>Edit Profil</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          className="popover-item popover-danger"
                          onClick={() => {
                            setAccountMenuOpen(false);
                            logout();
                          }}
                        >
                          <span>Keluar</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <button type="button" className="nav-pill-btn nav-pill-outline" onClick={() => navigate('login')}>
                  Masuk
                </button>
                <button type="button" className="nav-pill-btn nav-pill-solid" onClick={() => navigate('register')}>
                  Daftar
                </button>
              </>
            )}
          </nav>

          <div className="mobile-header-actions">
            <button
              type="button"
              className="mobile-cart-btn"
              aria-label={`Keranjang Belanja (${cartCount} barang)`}
              onClick={() => navigate('cart')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 8h12l1 12H5L6 8z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <path d="M9 8V6a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              {cartCount > 0 && <span className="mobile-cart-badge">{cartCount}</span>}
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Buka menu navigasi"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {isStorefrontRoute && (
        <div className="mobile-search-bar">
          <div className="container">
            <form className="mobile-search-form" role="search" onSubmit={handleSearch}>
              <label htmlFor="mobile-top-search" className="sr-only">
                Cari produk di MaMart
              </label>
              <input
                id="mobile-top-search"
                className="field-input"
                type="search"
                placeholder="Cari di MaMart"
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Cari
              </button>
            </form>
          </div>
        </div>
      )}

      {workspaceConfig && (
        <nav className="workspace-subnav" aria-label="Navigasi workspace peran">
          <div className="container workspace-subnav-inner">
            <div className="workspace-tabs">
              {workspaceConfig.tabs.map(tab => (
                <button
                  key={tab.route}
                  type="button"
                  className={`workspace-tab ${route === tab.route ? 'active' : ''}`}
                  onClick={() => navigate(tab.route)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button type="button" className="workspace-home-link" onClick={() => navigate('home')}>
              {workspaceConfig.backLabel}
            </button>
          </div>
        </nav>
      )}

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi seluler"
          onClick={e => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="mobile-drawer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Menu MaMart</strong>
              <button type="button" className="btn btn-sm btn-outline" onClick={() => setDrawerOpen(false)}>
                Tutup
              </button>
            </div>

            {isLoggedIn && (
              <div className="surface-soft" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="popover-avatar-lg" aria-hidden="true">
                    {userInitial}
                  </span>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <strong style={{ display: 'block' }}>{user.username}</strong>
                    <span className="field-helper">Peran: {user.activeRole}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="popover-wallet-btn"
                  onClick={() => {
                    navigate('wallet');
                    setDrawerOpen(false);
                  }}
                >
                  <span>Dompet MaMart</span>
                  <strong>{formatRupiah(user.walletBalance)}</strong>
                </button>
              </div>
            )}

            <div className="popover-section">
              <span className="popover-section-label">Aktivitas Belanja</span>
              <button
                type="button"
                className="popover-item"
                onClick={() => {
                  navigate('home');
                  setDrawerOpen(false);
                }}
              >
                <span>Beranda MaMart</span>
              </button>
              <button
                type="button"
                className="popover-item"
                onClick={() => {
                  navigate('wishlist');
                  setDrawerOpen(false);
                }}
              >
                <span>Produk Favorit</span>
                <span className="badge badge-neutral">{wishlistCount}</span>
              </button>
              <button
                type="button"
                className="popover-item"
                onClick={() => {
                  navigate('cart');
                  setDrawerOpen(false);
                }}
              >
                <span>Keranjang</span>
                <span className="badge badge-blue">{cartCount}</span>
              </button>
              <button
                type="button"
                className="popover-item"
                onClick={() => {
                  navigate('orders');
                  setDrawerOpen(false);
                }}
              >
                <span>Pesanan Saya</span>
                {activeOrderCount > 0 && <span className="badge badge-blue">{activeOrderCount}</span>}
              </button>
            </div>

            <div className="popover-divider" />

            <div className="popover-section">
              <span className="popover-section-label">Ruang Kerja</span>
              {WORKSPACE_ROLES.map(item => {
                const isCurrent = user.activeRole === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    className={`popover-role-item ${isCurrent ? 'active' : ''}`}
                    onClick={() => chooseRole(item.role)}
                  >
                    <span className="role-dot" style={{ background: item.dotColor }} aria-hidden="true" />
                    <span className="popover-role-text">
                      <strong>{item.label}</strong>
                      <span>{item.desc}</span>
                    </span>
                    {isCurrent && <span className="badge badge-green">Aktif</span>}
                  </button>
                );
              })}
            </div>

            <div className="popover-divider" />

            {isLoggedIn ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-full"
                  onClick={() => {
                    navigate('profile');
                    setDrawerOpen(false);
                  }}
                >
                  Profil & Pengaturan
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-full"
                  onClick={() => {
                    setDrawerOpen(false);
                    logout();
                  }}
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-full"
                  onClick={() => {
                    navigate('login');
                    setDrawerOpen(false);
                  }}
                >
                  Masuk Akun
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-full"
                  onClick={() => {
                    navigate('register');
                    setDrawerOpen(false);
                  }}
                >
                  Daftar Akun
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import {
  INITIAL_PRODUCTS,
  INITIAL_USER,
  INITIAL_CART,
  INITIAL_WISHLIST,
  INITIAL_ORDERS,
  INITIAL_AVAILABLE_JOBS,
  INITIAL_LEDGER,
  INITIAL_STORES,
  INITIAL_USERS,
  INITIAL_VOUCHERS
} from '../data/initialData';

const MaMartContext = createContext(null);

const ROUTE_TITLES = {
  home: 'MaMart - Belanja Kebutuhan Harian',
  landing: 'MaMart - Belanja Kebutuhan Harian',
  listing: 'MaMart - Belanja Kebutuhan Harian',
  detail: 'Detail Produk - MaMart',
  search: 'Pencarian & Kategori - MaMart',
  wishlist: 'Produk Favorit - MaMart',
  login: 'Masuk - MaMart',
  register: 'Daftar - MaMart',
  'role-login': 'Pilih Peran - MaMart',
  'role-register': 'Pilih Peran Pendaftaran - MaMart',
  profile: 'Profil Akun - MaMart',
  'edit-profile': 'Edit Profil - MaMart',
  'buyer-dashboard': 'Dashboard Buyer - MaMart',
  cart: 'Keranjang Saya - MaMart',
  checkout: 'Checkout & Pembayaran - MaMart',
  orders: 'Pesanan Saya - MaMart',
  wallet: 'Dompet MaMart - MaMart',
  'seller-dashboard': 'Dashboard Seller - MaMart',
  'edit-toko': 'Edit Toko - MaMart',
  'seller-products': 'Produk Saya - MaMart',
  'seller-product-form': 'Tambah / Edit Produk - MaMart',
  'seller-orders': 'Pesanan Masuk Seller - MaMart',
  'seller-report': 'Laporan Pendapatan Seller - MaMart',
  'driver-dashboard': 'Dashboard Driver - MaMart',
  'driver-available': 'Pesanan Tersedia Driver - MaMart',
  'driver-manage': 'Kelola Pengiriman Driver - MaMart',
  'driver-history': 'Riwayat & Laporan Driver - MaMart',
  'admin-dashboard': 'Dashboard Admin - MaMart',
  'admin-users': 'Manajemen Pengguna - MaMart',
  'admin-stores': 'Manajemen Toko - MaMart',
  'admin-products': 'Manajemen Produk - MaMart',
  'admin-orders': 'Manajemen Pesanan - MaMart',
  'admin-vouchers': 'Manajemen Diskon & Voucher - MaMart',
  'admin-sla': 'Pengiriman & SLA - MaMart'
};

export function MaMartProvider({ children }) {
  const [route, setRoute] = useState('home');
  const [routeParams, setRouteParams] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [user, setUser] = useState(INITIAL_USER);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [cart, setCart] = useState(INITIAL_CART);
  const [wishlist, setWishlist] = useState(INITIAL_WISHLIST);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [availableJobs, setAvailableJobs] = useState(INITIAL_AVAILABLE_JOBS);
  const [ledger, setLedger] = useState(INITIAL_LEDGER);
  const [stores, setStores] = useState(INITIAL_STORES);
  const [usersList, setUsersList] = useState(INITIAL_USERS);
  const [vouchers, setVouchers] = useState(INITIAL_VOUCHERS);
  const [appliedVoucherCode, setAppliedVoucherCode] = useState('HEMAT10K');
  const [reviewsByProduct, setReviewsByProduct] = useState({});
  const [toasts, setToasts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  useEffect(() => {
    document.title = ROUTE_TITLES[route] || 'MaMart';
  }, [route]);

  const dismissToast = useCallback(id => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const notify = useCallback((message, type = 'info', action = null) => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type, action }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, action ? 4800 : 3600);
  }, []);

  const navigate = useCallback((nextRoute, params = {}) => {
    setRoute(nextRoute);
    setRouteParams(params);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openDashboardForRole = useCallback(
    (roleName = user.activeRole) => {
      const targetMap = {
        Buyer: 'buyer-dashboard',
        Seller: 'seller-dashboard',
        Driver: 'driver-dashboard',
        Admin: 'admin-dashboard'
      };
      navigate(targetMap[roleName] || 'buyer-dashboard');
    },
    [navigate, user.activeRole]
  );

  const login = useCallback(
    email => {
      setIsLoggedIn(true);
      if (email) setUser(prev => ({ ...prev, email }));
      notify('Berhasil masuk ke akun MaMart.');
      navigate('role-login');
    },
    [navigate, notify]
  );

  const register = useCallback(
    (username, email) => {
      setIsLoggedIn(true);
      setUser(prev => ({
        ...prev,
        username: username || prev.username,
        email: email || prev.email
      }));
      notify('Akun MaMart berhasil dibuat.');
      navigate('role-register');
    },
    [navigate, notify]
  );

  const logout = useCallback(() => {
    setIsLoggedIn(false);
    notify('Anda telah keluar dari akun.');
    navigate('login');
  }, [navigate, notify]);

  const switchRole = useCallback(
    (roleName, goDestination = true) => {
      setIsLoggedIn(true);
      setUser(prev => ({ ...prev, activeRole: roleName }));
      notify(`Mode aktif: ${roleName}.`);
      if (goDestination) {
        const targetMap = {
          Buyer: 'home',
          Seller: 'seller-dashboard',
          Driver: 'driver-dashboard',
          Admin: 'admin-dashboard'
        };
        navigate(targetMap[roleName] || 'home');
      } else {
        navigate('profile');
      }
    },
    [navigate, notify]
  );

  const updateProfile = useCallback(
    patch => {
      setUser(prev => ({ ...prev, ...patch }));
      notify('Perubahan profil tersimpan.');
      navigate('profile');
    },
    [navigate, notify]
  );

  const addToCart = useCallback(
    (productId, qty = 1, goToRoute = null) => {
      const prod = products.find(p => p.id === productId);
      if (!prod) return;
      setCart(prev => {
        const existing = prev.find(c => c.productId === productId);
        if (existing) {
          return prev.map(c =>
            c.productId === productId ? { ...c, qty: Math.min(prod.stock, c.qty + qty), selected: true } : c
          );
        }
        return [...prev, { productId, qty, selected: true }];
      });
      if (goToRoute) {
        notify(`${prod.name} ditambahkan ke keranjang.`);
        navigate(goToRoute);
      } else {
        notify(`${prod.name} ditambahkan ke keranjang.`, 'info', {
          label: 'Lihat Keranjang',
          onClick: () => navigate('cart')
        });
      }
    },
    [products, navigate, notify]
  );

  const updateCartQty = useCallback((productId, delta) => {
    setCart(prev =>
      prev.map(item => (item.productId === productId ? { ...item, qty: Math.max(1, item.qty + delta) } : item))
    );
  }, []);

  const toggleCartItem = useCallback(productId => {
    setCart(prev => prev.map(item => (item.productId === productId ? { ...item, selected: !item.selected } : item)));
  }, []);

  const toggleAllCart = useCallback(checked => {
    setCart(prev => prev.map(item => ({ ...item, selected: checked })));
  }, []);

  const removeCartItem = useCallback(
    productId => {
      setCart(prev => prev.filter(item => item.productId !== productId));
      notify('Produk dihapus dari keranjang.');
    },
    [notify]
  );

  const removeSelectedCart = useCallback(() => {
    setCart(prev => prev.filter(item => !item.selected));
    notify('Produk terpilih dihapus dari keranjang.');
  }, [notify]);

  const toggleWishlist = useCallback(
    productId => {
      const exists = wishlist.includes(productId);
      setWishlist(prev => (exists ? prev.filter(id => id !== productId) : [...prev, productId]));
      if (exists) {
        notify('Dihapus dari daftar favorit.');
      } else {
        notify('Disimpan ke daftar favorit.', 'info', {
          label: 'Lihat Favorit',
          onClick: () => navigate('wishlist')
        });
      }
    },
    [wishlist, navigate, notify]
  );

  const moveAllWishlistToCart = useCallback(() => {
    if (!wishlist.length) return;
    setCart(prev => {
      const next = [...prev];
      wishlist.forEach(pid => {
        const idx = next.findIndex(c => c.productId === pid);
        if (idx >= 0) next[idx] = { ...next[idx], qty: next[idx].qty + 1, selected: true };
        else next.push({ productId: pid, qty: 1, selected: true });
      });
      return next;
    });
    notify(`${wishlist.length} produk favorit dipindahkan ke keranjang.`);
    navigate('cart');
  }, [wishlist, navigate, notify]);

  const applyVoucher = useCallback(
    code => {
      const normalized = (code || '').trim().toUpperCase();
      if (!normalized) {
        setAppliedVoucherCode('');
        notify('Kode voucher dilepas.');
        return { ok: true };
      }
      const found = vouchers.find(v => v.code === normalized && v.active);
      if (!found) {
        notify('Kode voucher tidak ditemukan atau sudah berakhir.', 'error');
        return { ok: false, error: 'Kode voucher tidak berlaku.' };
      }
      setAppliedVoucherCode(found.code);
      notify(`Voucher ${found.code} diterapkan.`);
      return { ok: true };
    },
    [vouchers, notify]
  );

  const checkoutOrder = useCallback(
    ({ shippingMethod, paymentMethod }) => {
      const selectedItems = cart.filter(c => c.selected);
      if (!selectedItems.length) {
        notify('Pilih minimal satu produk di keranjang.', 'error');
        return { ok: false };
      }
      const subtotal = selectedItems.reduce((sum, item) => {
        const p = products.find(pr => pr.id === item.productId);
        return sum + (p ? p.price * item.qty : 0);
      }, 0);
      const shippingFee = shippingMethod === 'driver' ? 12000 : 8000;
      const voucherObj = vouchers.find(v => v.code === appliedVoucherCode && v.active && subtotal >= v.minSpend);
      const discount = voucherObj ? voucherObj.discount : 0;
      const grandTotal = Math.max(0, subtotal + shippingFee - discount);

      if (paymentMethod === 'wallet' && user.walletBalance < grandTotal) {
        notify('Saldo Dompet MaMart tidak mencukupi untuk pesanan ini.', 'error');
        return { ok: false, error: 'Saldo tidak mencukupi. Silakan isi saldo atau pilih Transfer Bank.' };
      }

      const firstProd = products.find(p => p.id === selectedItems[0].productId);
      const totalQty = selectedItems.reduce((s, i) => s + i.qty, 0);
      const orderId = `#MM-${Math.floor(2045 + Math.random() * 500)}`;

      const newOrder = {
        id: orderId,
        date: '14 Des 2026',
        buyer: user.username,
        storeId: firstProd?.storeId || 'store-eli',
        storeName: firstProd?.storeName || 'Eli Sehat Bugar',
        pickupAddress: 'Eli Sehat Bugar, Jakarta Timur',
        dropoffAddress: `${user.address}, Kota Jakarta`,
        itemsSummary: `${firstProd?.name || 'Produk MaMart'} (${totalQty} pcs)`,
        image: firstProd?.image || './assets/raw-honey.png',
        total: subtotal,
        shippingFee,
        status: 'Diproses',
        driver: 'Belum ditugaskan',
        slaMinutes: 1,
        slaStatus: 'Sesuai SLA',
        step: 2
      };

      setOrders(prev => [newOrder, ...prev]);
      setCart(prev => prev.filter(c => !c.selected));
      if (paymentMethod === 'wallet') {
        setUser(prev => ({ ...prev, walletBalance: prev.walletBalance - grandTotal }));
        setLedger(prev => [
          { id: `led-${Date.now()}`, desc: `Pembayaran Pesanan ${orderId}`, date: '14 Des 2026', type: 'Keluar', amount: grandTotal },
          ...prev
        ]);
      }
      notify(`Pesanan ${orderId} berhasil dibuat.`);
      navigate('orders');
      return { ok: true, orderId };
    },
    [cart, products, vouchers, appliedVoucherCode, user, navigate, notify]
  );

  const confirmOrderReceived = useCallback(
    orderId => {
      setOrders(prev =>
        prev.map(o => (o.id === orderId ? { ...o, status: 'Selesai', step: 4, slaStatus: 'Tepat Waktu' } : o))
      );
      notify(`Pesanan ${orderId} dikonfirmasi selesai.`);
    },
    [notify]
  );

  const topUpWallet = useCallback(
    (amount, methodLabel) => {
      const numeric = Number(amount);
      if (!numeric || numeric < 10000) {
        notify('Minimal top up adalah Rp 10.000.', 'error');
        return false;
      }
      setUser(prev => ({ ...prev, walletBalance: prev.walletBalance + numeric }));
      setLedger(prev => [
        { id: `led-${Date.now()}`, desc: `Top Up Saldo via ${methodLabel}`, date: '14 Des 2026', type: 'Masuk', amount: numeric },
        ...prev
      ]);
      notify(`Saldo bertambah Rp ${numeric.toLocaleString('id-ID')}.`);
      return true;
    },
    [notify]
  );

  const addReview = useCallback(
    (productId, text) => {
      const clean = (text || '').trim();
      if (!clean) return;
      setReviewsByProduct(prev => ({
        ...prev,
        [productId]: [{ id: Date.now(), author: user.username, date: '14 Des 2026', text: clean }, ...(prev[productId] || [])]
      }));
      notify('Ulasan Anda telah ditambahkan.');
    },
    [user.username, notify]
  );

  const saveStore = useCallback(
    (storeId, patch) => {
      setStores(prev => prev.map(s => (s.id === storeId ? { ...s, ...patch } : s)));
      notify('Informasi toko diperbarui.');
      navigate('seller-dashboard');
    },
    [navigate, notify]
  );

  const saveProduct = useCallback(
    productInput => {
      if (productInput.id) {
        setProducts(prev => prev.map(p => (p.id === productInput.id ? { ...p, ...productInput } : p)));
        notify(`${productInput.name} berhasil diperbarui.`);
      } else {
        const newProd = {
          ...productInput,
          id: `prod-${Date.now()}`,
          rating: 5.0,
          city: 'Jakarta Timur',
          storeId: 'store-eli',
          storeName: 'Eli Sehat Bugar',
          image: productInput.image || './assets/raw-honey.png'
        };
        setProducts(prev => [newProd, ...prev]);
        notify(`${newProd.name} ditambahkan ke etalase.`);
      }
      navigate('seller-products');
    },
    [navigate, notify]
  );

  const deleteProduct = useCallback(
    productId => {
      setProducts(prev => prev.filter(p => p.id !== productId));
      notify('Produk dihapus dari etalase.');
    },
    [notify]
  );

  const processSellerOrder = useCallback(
    (orderId, action) => {
      setOrders(prev =>
        prev.map(o => {
          if (o.id !== orderId) return o;
          if (action === 'accept') return { ...o, status: 'Siap Dijemput', step: 2 };
          return { ...o, status: 'Dibatalkan', step: 1 };
        })
      );
      notify(action === 'accept' ? `Pesanan ${orderId} siap dijemput Driver.` : `Pesanan ${orderId} ditolak.`);
    },
    [notify]
  );

  const claimDriverJob = useCallback(
    jobId => {
      const job = availableJobs.find(j => j.id === jobId);
      if (!job) return;
      setAvailableJobs(prev => prev.filter(j => j.id !== jobId));
      setOrders(prev => [
        {
          id: job.id,
          date: '14 Des 2026',
          buyer: 'Pembeli MaMart',
          storeId: 'store-eli',
          storeName: 'Eli Sehat Bugar',
          pickupAddress: job.pickup,
          dropoffAddress: job.dropoff,
          itemsSummary: job.itemsSummary,
          image: './assets/raw-honey.png',
          total: 32000,
          shippingFee: job.fee,
          status: 'Siap Dijemput',
          driver: 'driver_jakarta01',
          slaMinutes: 5,
          slaStatus: 'Sesuai SLA',
          step: 2
        },
        ...prev
      ]);
      notify(`Pesanan ${jobId} berhasil diambil.`);
      navigate('driver-manage');
    },
    [availableJobs, navigate, notify]
  );

  const updateDriverStatus = useCallback(
    (orderId, nextStatus) => {
      setOrders(prev =>
        prev.map(o => {
          if (o.id !== orderId) return o;
          if (nextStatus === 'Dikirim') {
            return { ...o, status: 'Dikirim', step: 3, driver: 'driver_jakarta01', slaStatus: 'Sesuai SLA' };
          }
          return { ...o, status: 'Selesai', step: 4, driver: 'driver_jakarta01', slaStatus: 'Tepat Waktu' };
        })
      );
      notify(
        nextStatus === 'Dikirim'
          ? `Paket ${orderId} ditandai sudah dijemput.`
          : `Pengantaran ${orderId} selesai.`
      );
    },
    [notify]
  );

  const toggleUserActive = useCallback(
    userId => {
      setUsersList(prev => prev.map(u => (u.id === userId ? { ...u, active: !u.active } : u)));
      notify('Status akun pengguna diperbarui.');
    },
    [notify]
  );

  const addUser = useCallback(
    userInput => {
      setUsersList(prev => [{ id: `u-${Date.now()}`, ...userInput, active: true }, ...prev]);
      notify(`Pengguna ${userInput.username} ditambahkan.`);
    },
    [notify]
  );

  const updateStoreStatus = useCallback(
    (storeId, status) => {
      setStores(prev => prev.map(s => (s.id === storeId ? { ...s, status } : s)));
      notify(`Status toko diubah menjadi ${status}.`);
    },
    [notify]
  );

  const toggleProductStatus = useCallback(
    productId => {
      setProducts(prev =>
        prev.map(p => (p.id === productId ? { ...p, status: p.status === 'Tayang' ? 'Disembunyikan' : 'Tayang' } : p))
      );
      notify('Status tayang produk diperbarui.');
    },
    [notify]
  );

  const createVoucher = useCallback(
    vInput => {
      const code = vInput.code.trim().toUpperCase();
      if (!code) return false;
      const newV = {
        code,
        discount: Number(vInput.discount) || 10000,
        minSpend: Number(vInput.minSpend) || 50000,
        expiry: vInput.expiry || '31 Des 2026',
        active: true,
        summary: `Potongan Rp ${Number(vInput.discount).toLocaleString('id-ID')}  |  Min. belanja Rp ${Number(vInput.minSpend).toLocaleString('id-ID')}  |  Berlaku s.d. ${vInput.expiry}`
      };
      setVouchers(prev => [newV, ...prev]);
      notify(`Voucher ${code} aktif dan siap digunakan.`);
      return true;
    },
    [notify]
  );

  const toggleVoucher = useCallback(
    code => {
      setVouchers(prev => prev.map(v => (v.code === code ? { ...v, active: !v.active } : v)));
      notify(`Status voucher ${code} diperbarui.`);
    },
    [notify]
  );

  const reassignDriver = useCallback(
    orderId => {
      setOrders(prev =>
        prev.map(o =>
          o.id === orderId ? { ...o, driver: 'driver_jakarta01', slaStatus: 'Sesuai SLA', status: 'Dikirim', step: 3 } : o
        )
      );
      notify(`Driver baru ditugaskan untuk ${orderId}.`);
    },
    [notify]
  );

  const exportCsv = useCallback(
    (filename, headers, rows) => {
      const csv = [headers.join(','), ...rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify(`File ${filename} diunduh.`);
    },
    [notify]
  );

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);
  const wishlistCount = wishlist.length;
  const activeOrderCount = useMemo(() => orders.filter(o => o.status !== 'Selesai').length, [orders]);

  const value = {
    route,
    routeParams,
    navigate,
    openDashboardForRole,
    isLoggedIn,
    user,
    products,
    cart,
    cartCount,
    wishlist,
    wishlistCount,
    orders,
    activeOrderCount,
    availableJobs,
    ledger,
    stores,
    usersList,
    vouchers,
    appliedVoucherCode,
    reviewsByProduct,
    toasts,
    dismissToast,
    notify,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    login,
    register,
    logout,
    switchRole,
    updateProfile,
    addToCart,
    updateCartQty,
    toggleCartItem,
    toggleAllCart,
    removeCartItem,
    removeSelectedCart,
    toggleWishlist,
    moveAllWishlistToCart,
    applyVoucher,
    checkoutOrder,
    confirmOrderReceived,
    topUpWallet,
    addReview,
    saveStore,
    saveProduct,
    deleteProduct,
    processSellerOrder,
    claimDriverJob,
    updateDriverStatus,
    toggleUserActive,
    addUser,
    updateStoreStatus,
    toggleProductStatus,
    createVoucher,
    toggleVoucher,
    reassignDriver,
    exportCsv
  };

  return <MaMartContext.Provider value={value}>{children}</MaMartContext.Provider>;
}

export function useMaMart() {
  const ctx = useContext(MaMartContext);
  if (!ctx) throw new Error('useMaMart must be used inside MaMartProvider');
  return ctx;
}

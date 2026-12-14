import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { formatRupiah } from '../data/initialData';

function BuyerFlowSteps({ activeStep, canCheckout = true }) {
  const { navigate } = useMaMart();
  const steps = [
    { num: 1, label: '1. Keranjang', route: 'cart', disabled: false },
    { num: 2, label: '2. Checkout & Pembayaran', route: 'checkout', disabled: !canCheckout },
    { num: 3, label: '3. Pesanan & Lacak', route: 'orders', disabled: false }
  ];

  return (
    <nav className="checkout-flow-steps" aria-label="Tahapan belanja">
      {steps.map(s => (
        <button
          key={s.num}
          type="button"
          className={`flow-step-btn ${activeStep === s.num ? 'active' : activeStep > s.num ? 'done' : ''}`}
          disabled={s.disabled}
          onClick={() => navigate(s.route)}
        >
          {s.label}
        </button>
      ))}
    </nav>
  );
}

export function DashboardBuyer() {
  const { cartCount, orders, user, navigate } = useMaMart();
  const badgeClass = st =>
    st === 'Selesai' ? 'badge-green' : st === 'Dikirim' ? 'badge-blue' : 'badge-amber';

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('profile')}>
        Kembali
      </button>
      <h1 className="page-title" style={{ marginBottom: 24 }}>
        Dashboard <span style={{ color: '#166534' }}>Buyer</span>
      </h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Keranjang Saya</h2>
          <strong style={{ fontSize: 28, color: '#166534' }}>{cartCount}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('cart')}>
            Lihat Keranjang
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Pesanan Saya</h2>
          <strong style={{ fontSize: 28, color: '#166534' }}>{orders.length}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('orders')}>
            Lihat Pesanan
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Dompet</h2>
          <strong style={{ fontSize: 28, color: '#166534' }}>{formatRupiah(user.walletBalance)}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('wallet')}>
            Kelola Dompet
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Riwayat Transaksi</h2>
          <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('orders')}>
            Lihat Semua Pesanan
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produk & Toko</th>
                <th>Tanggal</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 3).map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.itemsSummary}</strong>
                    <div className="field-helper">{o.storeName}</div>
                  </td>
                  <td>{o.date}</td>
                  <td>
                    <strong>{formatRupiah(o.total)}</strong>
                  </td>
                  <td>
                    <span className={`badge ${badgeClass(o.status)}`}>{o.status}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('orders')}>
                      Detail Pesanan
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function CartPage() {
  const {
    cart,
    products,
    vouchers,
    appliedVoucherCode,
    applyVoucher,
    toggleCartItem,
    toggleAllCart,
    updateCartQty,
    removeCartItem,
    removeSelectedCart,
    navigate
  } = useMaMart();

  const [voucherInput, setVoucherInput] = useState(appliedVoucherCode);
  const [voucherErr, setVoucherErr] = useState('');

  const enriched = cart
    .map(c => ({ ...c, product: products.find(p => p.id === c.productId) }))
    .filter(c => Boolean(c.product));

  const allSelected = enriched.length > 0 && enriched.every(i => i.selected);
  const selectedItems = enriched.filter(i => i.selected);
  const selectedCount = selectedItems.reduce((s, i) => s + i.qty, 0);
  const normalSum = selectedItems.reduce((s, i) => s + i.product.normalPrice * i.qty, 0);
  const saleSum = selectedItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const productDiscount = Math.max(0, normalSum - saleSum);
  const activeVoucherObj = vouchers.find(v => v.code === appliedVoucherCode && v.active);
  const voucherDiscount = activeVoucherObj && saleSum >= activeVoucherObj.minSpend ? activeVoucherObj.discount : 0;
  const finalCartTotal = Math.max(0, saleSum - voucherDiscount);

  const storesMap = enriched.reduce((acc, item) => {
    const key = item.product.storeName;
    if (!acc[key]) acc[key] = { city: item.product.city, items: [] };
    acc[key].items.push(item);
    return acc;
  }, {});

  const handleApplyVoucher = e => {
    e.preventDefault();
    const res = applyVoucher(voucherInput);
    if (!res.ok) setVoucherErr(res.error);
    else setVoucherErr('');
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('home')}>
        Kembali ke Beranda
      </button>
      <h1 className="page-title">Keranjang Saya</h1>
      <p className="page-subtitle" style={{ marginBottom: 16 }}>
        {enriched.length} produk dari {Object.keys(storesMap).length} toko
      </p>
      <BuyerFlowSteps activeStep={1} canCheckout={selectedCount > 0} />

      {enriched.length === 0 ? (
        <div className="state-box">
          <h2 style={{ margin: 0 }}>Keranjang Anda masih kosong</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Tambahkan produk dari beranda MaMart untuk mulai checkout.</p>
          <button type="button" className="btn btn-primary" onClick={() => navigate('home')}>
            Belanja di Beranda
          </button>
        </div>
      ) : (
        <div className="split-layout">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card card-compact" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
                <input type="checkbox" checked={allSelected} onChange={e => toggleAllCart(e.target.checked)} />
                Pilih Semua ({enriched.length})
              </label>
              <button type="button" className="btn btn-sm btn-danger" onClick={removeSelectedCart}>
                Hapus Terpilih
              </button>
            </div>

            {Object.entries(storesMap).map(([storeName, group]) => (
              <div key={storeName} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <strong>{storeName}</strong> <span className="field-helper">{group.city}</span>
                </div>
                {group.items.map(({ product, qty, selected }) => (
                  <div
                    key={product.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 12,
                      paddingTop: 12,
                      borderTop: '1px solid var(--border-light)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <input
                        type="checkbox"
                        aria-label={`Pilih ${product.name}`}
                        checked={selected}
                        onChange={() => toggleCartItem(product.id)}
                      />
                      <img src={product.image} alt={product.name} width="72" height="72" style={{ borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <strong>{product.name}</strong>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span className="product-price">{formatRupiah(product.price)}</span>
                          {product.normalPrice > product.price && (
                            <span className="product-strike">{formatRupiah(product.normalPrice)}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div className="stepper">
                        <button type="button" aria-label={`Kurangi ${product.name}`} onClick={() => updateCartQty(product.id, -1)}>
                          -
                        </button>
                        <span>{qty}</span>
                        <button type="button" aria-label={`Tambah ${product.name}`} onClick={() => updateCartQty(product.id, 1)}>
                          +
                        </button>
                      </div>
                      <button type="button" className="btn btn-sm btn-danger" onClick={() => removeCartItem(product.id)}>
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 20 }}>Ringkasan Belanja</h2>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="field-helper">Harga Normal ({selectedCount} barang)</span>
              <strong>{formatRupiah(normalSum)}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="field-helper">Hemat Diskon Produk</span>
              <strong style={{ color: 'var(--status-green-text)' }}>- {formatRupiah(productDiscount)}</strong>
            </div>
            {voucherDiscount > 0 && activeVoucherObj && (
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="field-helper">Diskon Voucher ({activeVoucherObj.code})</span>
                <strong style={{ color: 'var(--status-green-text)' }}>- {formatRupiah(voucherDiscount)}</strong>
              </div>
            )}
            <hr style={{ border: 0, borderTop: '1px solid var(--border-light)', width: '100%' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Total Tagihan</strong>
              <strong className="product-price" style={{ fontSize: 22 }}>
                {formatRupiah(finalCartTotal)}
              </strong>
            </div>

            <form onSubmit={handleApplyVoucher} style={{ display: 'flex', gap: 8 }}>
              <label htmlFor="voucher-code" className="sr-only">
                Kode voucher
              </label>
              <input
                id="voucher-code"
                className="field-input"
                placeholder="Masukkan kode voucher"
                value={voucherInput}
                onChange={e => setVoucherInput(e.target.value)}
              />
              <button type="submit" className="btn btn-outline-blue">
                Pakai
              </button>
            </form>
            {voucherErr && <span className="field-error">{voucherErr}</span>}
            {appliedVoucherCode && vouchers.some(v => v.code === appliedVoucherCode && v.active) && (
              <span className="badge badge-green">Voucher {appliedVoucherCode} aktif</span>
            )}

            <button
              type="button"
              className="btn btn-primary btn-full"
              disabled={selectedCount === 0}
              onClick={() => navigate('checkout')}
            >
              Lanjut ke Checkout ({selectedCount})
            </button>
            <button type="button" className="btn btn-outline btn-full" onClick={() => navigate('home')}>
              Lanjut Belanja di Beranda
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function CheckoutPage() {
  const { cart, products, user, vouchers, appliedVoucherCode, checkoutOrder, navigate } = useMaMart();
  const [shippingMethod, setShippingMethod] = useState('driver');
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const [checkoutErr, setCheckoutErr] = useState('');

  const selectedItems = cart
    .filter(c => c.selected)
    .map(c => ({ ...c, product: products.find(p => p.id === c.productId) }))
    .filter(c => Boolean(c.product));

  const subtotal = selectedItems.reduce((s, i) => s + i.product.price * i.qty, 0);
  const totalQty = selectedItems.reduce((s, i) => s + i.qty, 0);
  const shippingFee = shippingMethod === 'driver' ? 12000 : 8000;
  const activeVoucher = vouchers.find(v => v.code === appliedVoucherCode && v.active && subtotal >= v.minSpend);
  const voucherDiscount = activeVoucher ? activeVoucher.discount : 0;
  const grandTotal = Math.max(0, subtotal + shippingFee - voucherDiscount);
  const remainingWallet = user.walletBalance - grandTotal;

  const handlePay = () => {
    const res = checkoutOrder({ shippingMethod, paymentMethod });
    if (!res.ok && res.error) setCheckoutErr(res.error);
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('cart')}>
        Kembali ke Keranjang
      </button>
      <h1 className="page-title" style={{ marginBottom: 16 }}>
        Checkout & Pembayaran
      </h1>
      <BuyerFlowSteps activeStep={2} canCheckout={selectedItems.length > 0} />

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <h2 style={{ margin: 0, fontSize: 18 }}>Alamat Pengiriman</h2>
              <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('edit-profile')}>
                Ubah Alamat
              </button>
            </div>
            <strong>{user.username} | Alamat Utama</strong>
            <p className="field-helper" style={{ margin: '4px 0 0' }}>
              {user.address}, Kota Jakarta
            </p>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Pesanan Anda ({totalQty} barang)</h2>
            {selectedItems.map(({ product, qty }) => (
              <div key={product.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span>
                  {product.name} ({qty} pcs) - {product.storeName}
                </span>
                <strong>{formatRupiah(product.price * qty)}</strong>
              </div>
            ))}
            <hr style={{ border: 0, borderTop: '1px solid var(--border-light)', width: '100%' }} />
            <h3 style={{ margin: 0, fontSize: 16 }}>Pilih Pengiriman</h3>
            <label
              className="surface-soft"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: shippingMethod === 'driver' ? '2px solid var(--brand-blue)' : '1px solid var(--border-input)',
                background: shippingMethod === 'driver' ? 'var(--brand-blue-soft)' : '#ffffff'
              }}
            >
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="radio" name="ship" checked={shippingMethod === 'driver'} onChange={() => setShippingMethod('driver')} />
                <span>
                  <strong>Driver MaMart (Pengantaran Langsung)</strong>
                  <span className="field-helper" style={{ display: 'block' }}>
                    Diantar langsung oleh Driver lokal MaMart
                  </span>
                </span>
              </span>
              <strong>Rp 12.000,00</strong>
            </label>
            <label
              className="surface-soft"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: shippingMethod === 'regular' ? '2px solid var(--brand-blue)' : '1px solid var(--border-input)',
                background: shippingMethod === 'regular' ? 'var(--brand-blue-soft)' : '#ffffff'
              }}
            >
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="radio" name="ship" checked={shippingMethod === 'regular'} onChange={() => setShippingMethod('regular')} />
                <span>
                  <strong>Pengiriman Reguler</strong>
                  <span className="field-helper" style={{ display: 'block' }}>
                    Estimasi tiba 1 sampai 2 hari kerja
                  </span>
                </span>
              </span>
              <strong>Rp 8.000,00</strong>
            </label>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Metode Pembayaran</h2>
            <label
              className="surface-soft"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: paymentMethod === 'wallet' ? '2px solid var(--brand-blue)' : '1px solid var(--border-input)',
                background: paymentMethod === 'wallet' ? 'var(--brand-blue-soft)' : '#ffffff'
              }}
            >
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="radio" name="pay" checked={paymentMethod === 'wallet'} onChange={() => setPaymentMethod('wallet')} />
                <span>
                  <strong>Dompet MaMart</strong>
                  <span className="field-helper" style={{ display: 'block' }}>
                    Saldo tersedia: {formatRupiah(user.walletBalance)}
                  </span>
                </span>
              </span>
              <span className={`badge ${remainingWallet >= 0 ? 'badge-green' : 'badge-red'}`}>
                {remainingWallet >= 0 ? 'Saldo Cukup' : 'Saldo Kurang'}
              </span>
            </label>
            <label
              className="surface-soft"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: paymentMethod === 'va' ? '2px solid var(--brand-blue)' : '1px solid var(--border-input)',
                background: paymentMethod === 'va' ? 'var(--brand-blue-soft)' : '#ffffff'
              }}
            >
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input type="radio" name="pay" checked={paymentMethod === 'va'} onChange={() => setPaymentMethod('va')} />
                <span>
                  <strong>Transfer Bank Virtual Account</strong>
                  <span className="field-helper" style={{ display: 'block' }}>
                    Verifikasi otomatis setelah transfer
                  </span>
                </span>
              </span>
            </label>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Ringkasan Pembayaran</h2>
          {activeVoucher && (
            <div className="badge badge-green" style={{ padding: '8px 12px', whiteSpace: 'normal' }}>
              Voucher {activeVoucher.code} aktif (- {formatRupiah(activeVoucher.discount)})
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="field-helper">Subtotal Produk ({totalQty} barang)</span>
            <strong>{formatRupiah(subtotal)}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span className="field-helper">Ongkos Kirim</span>
            <strong>{formatRupiah(shippingFee)}</strong>
          </div>
          {voucherDiscount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span className="field-helper">Potongan Voucher</span>
              <strong style={{ color: 'var(--status-green-text)' }}>- {formatRupiah(voucherDiscount)}</strong>
            </div>
          )}
          <hr style={{ border: 0, borderTop: '1px solid var(--border-light)', width: '100%' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong>Total Pembayaran</strong>
            <strong className="product-price" style={{ fontSize: 22 }}>
              {formatRupiah(grandTotal)}
            </strong>
          </div>
          {checkoutErr && (
            <p className="field-error" role="alert">
              {checkoutErr}
            </p>
          )}
          <button type="button" className="btn btn-primary btn-full" onClick={handlePay}>
            Bayar Sekarang
          </button>
          {paymentMethod === 'wallet' && (
            <p className="field-helper" style={{ margin: 0 }}>
              {remainingWallet >= 0
                ? `Sisa saldo Dompet MaMart setelah pembayaran: ${formatRupiah(remainingWallet)}`
                : 'Saldo Dompet MaMart kurang. Isi saldo atau pilih Transfer Bank Virtual Account.'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function OrdersPage() {
  const { orders, confirmOrderReceived, navigate, notify } = useMaMart();
  const [filter, setFilter] = useState('Semua');

  const counts = {
    Semua: orders.length,
    Diproses: orders.filter(o => o.status === 'Diproses' || o.status === 'Siap Dijemput').length,
    Dikirim: orders.filter(o => o.status === 'Dikirim').length,
    Selesai: orders.filter(o => o.status === 'Selesai').length
  };

  const list = orders.filter(o => {
    if (filter === 'Semua') return true;
    if (filter === 'Diproses') return o.status === 'Diproses' || o.status === 'Siap Dijemput';
    return o.status === filter;
  });

  const stepLabels = ['Pesanan Dibuat', 'Dikemas Seller', 'Diantar Driver', 'Pesanan Tiba'];

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('home')}>
        Kembali ke Beranda
      </button>
      <h1 className="page-title" style={{ marginBottom: 16 }}>
        Pesanan Saya
      </h1>
      <BuyerFlowSteps activeStep={3} canCheckout={false} />

      <div className="tab-row" style={{ marginBottom: 20 }}>
        {['Semua', 'Diproses', 'Dikirim', 'Selesai'].map(tab => (
          <button key={tab} type="button" className={`tab-btn ${filter === tab ? 'active' : ''}`} onClick={() => setFilter(tab)}>
            {tab} ({counts[tab]})
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="state-box">
          <h2 style={{ margin: 0 }}>Belum ada pesanan di tab {filter}</h2>
          <button type="button" className="btn btn-primary" onClick={() => navigate('home')}>
            Belanja Sekarang
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {list.map(o => (
            <div key={o.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <strong>
                  {o.id} | {o.date} | {o.storeName}
                </strong>
                <span className={`badge ${o.status === 'Selesai' ? 'badge-green' : o.status === 'Dikirim' ? 'badge-blue' : 'badge-amber'}`}>
                  {o.status}
                </span>
              </div>

              {o.status === 'Dikirim' && (
                <div className="track-stepper" aria-label="Status pengantaran">
                  {stepLabels.map((lbl, idx) => {
                    const num = idx + 1;
                    const state = num < o.step ? 'done' : num === o.step ? 'current' : '';
                    return (
                      <React.Fragment key={lbl}>
                        <div className={`track-step ${state}`}>
                          <span className="track-circle">{num}</span>
                          <span style={{ fontSize: 13, fontWeight: 600 }}>{lbl}</span>
                        </div>
                        {idx < stepLabels.length - 1 && <div className={`track-line ${state}`} />}
                      </React.Fragment>
                    );
                  })}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                  <img src={o.image} alt={o.itemsSummary} width="60" height="60" style={{ borderRadius: 8, objectFit: 'cover' }} />
                  <div>
                    <strong>{o.itemsSummary}</strong>
                    <div className="field-helper">Total: {formatRupiah(o.total)}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {o.status === 'Dikirim' && (
                    <>
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => notify(`Pesan dikirim ke driver ${o.driver}.`)}>
                        Hubungi Driver
                      </button>
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => confirmOrderReceived(o.id)}>
                        Konfirmasi Diterima
                      </button>
                    </>
                  )}
                  {o.status === 'Selesai' && (
                    <button type="button" className="btn btn-sm btn-primary" onClick={() => navigate('listing')}>
                      Beli Lagi
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function WalletPage() {
  const { user, ledger, topUpWallet, navigate } = useMaMart();
  const [amount, setAmount] = useState(100000);
  const [method, setMethod] = useState('Transfer Bank Virtual Account');

  const handleTopUp = e => {
    e.preventDefault();
    topUpWallet(amount, method);
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('buyer-dashboard')}>
        Kembali ke Dashboard
      </button>
      <h1 className="page-title" style={{ marginBottom: 24 }}>
        Dompet MaMart
      </h1>

      <div className="grid-2" style={{ marginBottom: 24, alignItems: 'start' }}>
        <div className="card" style={{ background: 'var(--brand-blue)', color: '#ffffff', border: 'none' }}>
          <div style={{ fontSize: 14 }}>Saldo Dompet Aktif</div>
          <strong style={{ fontSize: 34, display: 'block', margin: '8px 0' }}>{formatRupiah(user.walletBalance)}</strong>
          <div style={{ fontSize: 14, color: '#ebf2ff' }}>Pemilik Akun: {user.username}</div>
          <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,0.3)', margin: '16px 0' }} />
          <div style={{ fontSize: 14 }}>Total mutasi tercatat: {ledger.length} transaksi</div>
        </div>

        <form className="card" onSubmit={handleTopUp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Isi Saldo Dompet</h2>
          <div className="tab-row">
            {[50000, 100000, 250000, 500000].map(val => (
              <button
                key={val}
                type="button"
                className={`tab-btn ${Number(amount) === val ? 'active' : ''}`}
                onClick={() => setAmount(val)}
              >
                Rp {val.toLocaleString('id-ID')}
              </button>
            ))}
          </div>
          <div className="field-group">
            <label htmlFor="topup-amt" className="field-label">
              Nominal Top Up (Rp)
            </label>
            <input
              id="topup-amt"
              type="number"
              className="field-input"
              min="10000"
              step="10000"
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>
          <div className="tab-row">
            {['Transfer Bank Virtual Account', 'Minimarket / Gerai Tunai'].map(m => (
              <button key={m} type="button" className={`tab-btn ${method === m ? 'active' : ''}`} onClick={() => setMethod(m)}>
                {m}
              </button>
            ))}
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Lanjutkan Top Up Rp {Number(amount || 0).toLocaleString('id-ID')}
          </button>
        </form>
      </div>

      <div className="card">
        <h2 style={{ margin: '0 0 14px', fontSize: 20 }}>Riwayat Mutasi Saldo</h2>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Keterangan</th>
                <th>Tanggal</th>
                <th>Tipe</th>
                <th style={{ textAlign: 'right' }}>Nominal</th>
              </tr>
            </thead>
            <tbody>
              {ledger.map(item => (
                <tr key={item.id}>
                  <td>
                    <strong>{item.desc}</strong>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <span className={`badge ${item.type === 'Masuk' ? 'badge-green' : 'badge-red'}`}>{item.type}</span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700, color: item.type === 'Masuk' ? 'var(--status-green-text)' : 'var(--status-red-text)' }}>
                    {item.type === 'Masuk' ? '+ ' : '- '}
                    {formatRupiah(item.amount)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

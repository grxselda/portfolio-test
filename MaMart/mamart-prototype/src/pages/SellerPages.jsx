import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { CATEGORIES, formatRupiah } from '../data/initialData';

export function DashboardSeller() {
  const { products, orders, stores, navigate } = useMaMart();
  const store = stores.find(s => s.id === 'store-eli') || stores[0];
  const myProducts = products.filter(p => p.storeId === 'store-eli');
  const incoming = orders.filter(o => o.storeId === 'store-eli' && o.status !== 'Selesai' && o.status !== 'Dibatalkan');

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('profile')}>
        Kembali
      </button>
      <h1 className="page-title" style={{ marginBottom: 24 }}>
        Dashboard <span style={{ color: '#9a4d00' }}>Seller</span>
      </h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Produk Saya</h2>
          <strong style={{ fontSize: 28, color: '#9a4d00' }}>{myProducts.length}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('seller-products')}>
            Kelola Produk
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Pesanan Masuk</h2>
          <strong style={{ fontSize: 28, color: '#9a4d00' }}>{incoming.length}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('seller-orders')}>
            Kelola Pesanan
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Total Penjualan</h2>
          <strong style={{ fontSize: 28, color: '#9a4d00' }}>Rp 1.500.000,00</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('seller-report')}>
            Laporan Pendapatan
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Toko Saya</h2>
          <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('edit-toko')}>
            Edit Toko
          </button>
        </div>
        <div className="surface-soft" style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '8px 14px' }}>
          <strong>Nama Toko:</strong>
          <span>{store.name}</span>
          <strong>Deskripsi Toko:</strong>
          <span>{store.description}</span>
          <strong>Alamat Toko:</strong>
          <span>{store.address}</span>
        </div>
      </div>
    </div>
  );
}

export function EditTokoPage() {
  const { stores, saveStore, navigate } = useMaMart();
  const store = stores.find(s => s.id === 'store-eli') || stores[0];
  const [form, setForm] = useState({ name: store.name, description: store.description, address: store.address });
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name.trim() || !form.address.trim()) {
      setError('Nama toko dan alamat wajib diisi.');
      return;
    }
    setError('');
    saveStore(store.id, form);
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('seller-dashboard')}>
        Kembali
      </button>
      <div className="card">
        <h1 className="page-title" style={{ marginBottom: 20 }}>
          Edit Toko
        </h1>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="field-group">
            <label htmlFor="store-name" className="field-label">
              Nama Toko
            </label>
            <input id="store-name" className="field-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="field-group">
            <label htmlFor="store-desc" className="field-label">
              Deskripsi Toko
            </label>
            <input id="store-desc" className="field-input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          </div>
          <div className="field-group">
            <label htmlFor="store-addr" className="field-label">
              Alamat Toko
            </label>
            <input id="store-addr" className="field-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
          </div>
          {error && <p className="field-error" role="alert">{error}</p>}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <button type="button" className="btn btn-outline" onClick={() => navigate('seller-dashboard')}>
              Batal
            </button>
            <button type="submit" className="btn btn-primary">
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function ProdukSayaPage() {
  const { products, deleteProduct, navigate } = useMaMart();
  const myProducts = products.filter(p => p.storeId === 'store-eli');

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('seller-dashboard')}>
        Kembali
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Produk Saya ({myProducts.length} Produk)</h1>
          <p className="page-subtitle">Kelola harga, stok, dan status tayang etalase Eli Sehat Bugar</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => navigate('seller-product-form', { productId: null })}>
          Tambah Produk
        </button>
      </div>

      <div className="grid-4">
        {myProducts.map(item => (
          <article key={item.id} className="product-card">
            <div>
              <div className="product-thumb-wrap" style={{ marginBottom: 10 }}>
                <img className="product-thumb" src={item.image} alt={item.name} width="240" height="240" />
              </div>
              <span className={`badge ${item.status === 'Tayang' ? 'badge-green' : 'badge-amber'}`}>{item.status}</span>
              <h2 className="product-title" style={{ marginTop: 6 }}>
                {item.name}
              </h2>
              <span className="product-price">{formatRupiah(item.price)}</span>
              <p className="field-helper" style={{ margin: '4px 0 0' }}>
                Stok: {item.stock} pcs | Rating {item.rating}
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn btn-sm btn-outline-blue"
                style={{ flex: 1 }}
                onClick={() => navigate('seller-product-form', { productId: item.id })}
              >
                Edit
              </button>
              <button type="button" className="btn btn-sm btn-danger" onClick={() => deleteProduct(item.id)}>
                Hapus
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function TambahEditProdukPage() {
  const { products, routeParams, saveProduct, navigate } = useMaMart();
  const editing = products.find(p => p.id === routeParams.productId);
  const [form, setForm] = useState({
    id: editing?.id || null,
    name: editing?.name || '',
    category: editing?.category || 'Home',
    stock: editing?.stock ?? 100,
    normalPrice: editing?.normalPrice ?? 28000,
    price: editing?.price ?? 16000,
    description: editing?.description || '',
    image: editing?.image || './assets/raw-honey.png'
  });
  const [error, setError] = useState('');

  const discountPct =
    form.normalPrice > form.price && form.normalPrice > 0
      ? Math.round(((form.normalPrice - form.price) / form.normalPrice) * 100)
      : 0;

  const submitWithStatus = status => {
    if (!form.name.trim()) {
      setError('Nama produk wajib diisi.');
      return;
    }
    setError('');
    saveProduct({
      ...form,
      stock: Number(form.stock) || 0,
      normalPrice: Number(form.normalPrice) || Number(form.price),
      price: Number(form.price) || 0,
      discountPercent: discountPct,
      status
    });
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('seller-products')}>
        Kembali ke Produk Saya
      </button>
      <h1 className="page-title">Tambah / Edit Produk</h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        Lengkapi detail produk untuk etalase Eli Sehat Bugar.
      </p>

      <div className="card">
        <div className="grid-2" style={{ gap: 32, alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Foto Produk</h2>
            <img src={form.image} alt={form.name || 'Pratinjau produk'} width="340" height="240" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 12 }} />
            <div className="field-group">
              <label htmlFor="prod-img" className="field-label">
                Pilih Foto dari Aset MaMart
              </label>
              <select id="prod-img" className="field-select" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })}>
                <option value="./assets/raw-honey.png">Raw Honey Multiflora</option>
                <option value="./assets/emina.png">Emina Sun Battle Bright</option>
                <option value="./assets/kecap-bango.png">Kecap Bango 685G x 6</option>
                <option value="./assets/presto.png">Presto Baja Tahan Karat</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="field-group">
              <label htmlFor="prod-name" className="field-label">
                Nama Produk
              </label>
              <input id="prod-name" className="field-input" placeholder="Contoh: Madu Hutan Asli 500ml" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="grid-2">
              <div className="field-group">
                <label htmlFor="prod-cat" className="field-label">
                  Kategori
                </label>
                <select id="prod-cat" className="field-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.filter(c => c !== 'Semua').map(c => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-group">
                <label htmlFor="prod-stock" className="field-label">
                  Stok Tersedia (pcs)
                </label>
                <input id="prod-stock" type="number" className="field-input" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} />
              </div>
            </div>
            <div className="grid-2">
              <div className="field-group">
                <label htmlFor="prod-norm" className="field-label">
                  Harga Normal (Rp)
                </label>
                <input id="prod-norm" type="number" className="field-input" value={form.normalPrice} onChange={e => setForm({ ...form, normalPrice: Number(e.target.value) })} />
              </div>
              <div className="field-group">
                <label htmlFor="prod-sale" className="field-label">
                  Harga Jual / Diskon (Rp)
                </label>
                <input id="prod-sale" type="number" className="field-input" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
                {discountPct > 0 && (
                  <span className="field-helper" style={{ color: 'var(--status-green-text)', fontWeight: 600 }}>
                    Diskon otomatis: {discountPct}% (Hemat Rp {(form.normalPrice - form.price).toLocaleString('id-ID')})
                  </span>
                )}
              </div>
            </div>
            <div className="field-group">
              <label htmlFor="prod-desc" className="field-label">
                Deskripsi Produk
              </label>
              <textarea id="prod-desc" className="field-textarea" placeholder="Tulis deskripsi singkat produk..." value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <button type="button" className="btn btn-outline" onClick={() => submitWithStatus('Draft')}>
                Simpan sebagai Draft
              </button>
              <div style={{ display: 'flex', gap: 10 }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate('seller-products')}>
                  Batal
                </button>
                <button type="button" className="btn btn-primary" onClick={() => submitWithStatus('Tayang')}>
                  Simpan & Tayangkan Produk
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PesananMasukPage() {
  const { orders, processSellerOrder, navigate, notify } = useMaMart();
  const [tab, setTab] = useState('Semua');
  const sellerOrders = orders.filter(o => o.storeId === 'store-eli');

  const list = sellerOrders.filter(o => {
    if (tab === 'Semua') return true;
    if (tab === 'Perlu Diproses') return o.status === 'Diproses';
    if (tab === 'Siap Dijemput') return o.status === 'Siap Dijemput';
    return o.status === 'Dikirim';
  });

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('seller-dashboard')}>
        Kembali ke Dashboard
      </button>
      <h1 className="page-title">Pesanan Masuk</h1>
      <p className="page-subtitle" style={{ marginBottom: 20 }}>
        Eli Sehat Bugar | Jakarta Timur
      </p>

      <div className="tab-row" style={{ marginBottom: 20 }}>
        {['Semua', 'Perlu Diproses', 'Siap Dijemput', 'Dalam Pengiriman'].map(t => (
          <button key={t} type="button" className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pesanan & Pembeli</th>
                <th>Produk</th>
                <th>Total</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {list.map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="field-helper">
                      {o.buyer} | {o.date}
                    </div>
                  </td>
                  <td>{o.itemsSummary}</td>
                  <td>
                    <strong>{formatRupiah(o.total)}</strong>
                  </td>
                  <td>
                    <span className={`badge ${o.status === 'Dikirim' ? 'badge-blue' : o.status === 'Selesai' ? 'badge-green' : o.status === 'Dibatalkan' ? 'badge-red' : 'badge-amber'}`}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {o.status === 'Diproses' ? (
                      <div style={{ display: 'inline-flex', gap: 8 }}>
                        <button type="button" className="btn btn-sm btn-danger" onClick={() => processSellerOrder(o.id, 'reject')}>
                          Tolak
                        </button>
                        <button type="button" className="btn btn-sm btn-primary" onClick={() => processSellerOrder(o.id, 'accept')}>
                          Proses Pesanan
                        </button>
                      </div>
                    ) : (
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => notify(`Resi ${o.id} siap dicetak.`)}>
                        Cetak Resi
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span className="field-helper">Konfirmasi pesanan berstatus Diproses agar Driver MaMart segera menjemput paket dari toko Anda.</span>
        <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('seller-products')}>
          Kelola Etalase Produk
        </button>
      </div>
    </div>
  );
}

export function LaporanPendapatanPage() {
  const { orders, exportCsv, navigate, notify } = useMaMart();
  const [period, setPeriod] = useState('Desember 2026');

  const bars = [
    { label: 'Minggu 1', val: 320000, h: 110, peak: false },
    { label: 'Minggu 2 (Tertinggi)', val: 410000, h: 142, peak: true },
    { label: 'Minggu 3', val: 390000, h: 135, peak: false },
    { label: 'Minggu 4', val: 380000, h: 131, peak: false }
  ];

  const handleDownload = () => {
    exportCsv(
      'laporan-pendapatan-seller.csv',
      ['Pesanan', 'Tanggal', 'Produk', 'Status', 'Pendapatan Bersih'],
      orders.filter(o => o.storeId === 'store-eli').map(o => [o.id, o.date, o.itemsSummary, o.status, Math.round(o.total * 0.95)])
    );
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('seller-dashboard')}>
        Kembali ke Dashboard
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Laporan Pendapatan</h1>
          <p className="page-subtitle">Eli Sehat Bugar | Periode {period}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <label htmlFor="seller-period" className="sr-only">
            Pilih periode
          </label>
          <select id="seller-period" className="field-select" style={{ width: 'auto' }} value={period} onChange={e => setPeriod(e.target.value)}>
            <option value="Desember 2026">Desember 2026</option>
            <option value="November 2026">November 2026</option>
          </select>
          <button type="button" className="btn btn-primary" onClick={handleDownload}>
            Unduh Laporan CSV
          </button>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="field-label">Pendapatan Selesai</div>
          <strong style={{ fontSize: 26, color: '#9a4d00', display: 'block', margin: '6px 0' }}>Rp 1.500.000,00</strong>
          <span className="field-helper">Dari pesanan berstatus Selesai</span>
        </div>
        <div className="card">
          <div className="field-label">Dana Dalam Proses</div>
          <strong style={{ fontSize: 26, color: 'var(--brand-blue)', display: 'block', margin: '6px 0' }}>Rp 96.000,00</strong>
          <span className="field-helper">Dari 3 pesanan aktif bulan ini</span>
        </div>
        <div className="card">
          <div className="field-label">Saldo Toko Siap Tarik</div>
          <strong style={{ fontSize: 26, color: 'var(--status-green-text)', display: 'block', margin: '6px 0' }}>Rp 1.425.000,00</strong>
          <span className="field-helper">Setelah biaya layanan 5% (Rp 75.000,00)</span>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 24 }}>
        <h2 style={{ margin: '0 0 4px', fontSize: 18 }}>Berapa pendapatan bersih Eli Sehat Bugar per minggu di {period}?</h2>
        <p className="field-helper" style={{ margin: '0 0 20px' }}>
          Total 4 minggu: Rp 1.500.000,00 (data contoh prototype MaMart)
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, alignItems: 'end', borderBottom: '1px solid var(--border-light)', paddingBottom: 0 }}>
          {bars.map(b => (
            <div key={b.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: b.peak ? '#9a4d00' : 'var(--text-primary)' }}>
                Rp {b.val.toLocaleString('id-ID')}
              </span>
              <div
                style={{
                  width: 'min(80px, 75%)',
                  height: b.h,
                  borderRadius: '8px 8px 0 0',
                  background: b.peak ? '#ff8c01' : 'var(--brand-blue)'
                }}
              />
            </div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16, paddingTop: 10 }}>
          {bars.map(b => (
            <div key={b.label} style={{ textAlign: 'center', fontSize: 13, fontWeight: b.peak ? 600 : 400, color: b.peak ? '#9a4d00' : 'var(--text-secondary)' }}>
              {b.label}
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Rincian Transaksi Pendapatan</h2>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => notify('Permintaan tarik saldo toko Rp 1.425.000,00 diproses.')}>
            Tarik Saldo Toko
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pesanan</th>
                <th>Produk</th>
                <th>Status Dana</th>
                <th style={{ textAlign: 'right' }}>Pendapatan Bersih</th>
              </tr>
            </thead>
            <tbody>
              {orders.filter(o => o.storeId === 'store-eli').map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong> <span className="field-helper">{o.date}</span>
                  </td>
                  <td>{o.itemsSummary}</td>
                  <td>
                    <span className={`badge ${o.status === 'Selesai' ? 'badge-green' : o.status === 'Dikirim' ? 'badge-blue' : 'badge-amber'}`}>
                      {o.status === 'Selesai' ? 'Siap Tarik' : `Tertahan (${o.status})`}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontWeight: 700 }}>{formatRupiah(Math.round(o.total * 0.95))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

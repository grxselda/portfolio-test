import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { formatRupiah } from '../data/initialData';
import Modal from '../components/Modal';

export function DashboardAdmin() {
  const { usersList, orders, stores, products, vouchers, navigate } = useMaMart();

  const panels = [
    { title: 'Manajemen Pengguna', desc: 'Lihat semua pengguna terdaftar dengan role masing-masing.', cta: 'Kelola Pengguna', route: 'admin-users' },
    { title: 'Manajemen Toko', desc: 'Pantau semua toko dan pemiliknya.', cta: 'Kelola Toko', route: 'admin-stores' },
    { title: 'Manajemen Produk', desc: 'Pantau semua produk yang terdaftar.', cta: 'Kelola Produk', route: 'admin-products' },
    { title: 'Manajemen Pesanan', desc: 'Pantau semua pesanan di platform.', cta: 'Kelola Pesanan', route: 'admin-orders' },
    { title: 'Manajemen Diskon', desc: 'Pantau voucher dan promo aktif.', cta: 'Kelola Diskon', route: 'admin-vouchers' },
    { title: 'Pengiriman & SLA', desc: 'Pantau pengiriman dan pesanan terlambat.', cta: 'Kelola Pengiriman', route: 'admin-sla' }
  ];

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('profile')}>
        Kembali
      </button>
      <h1 className="page-title" style={{ marginBottom: 24 }}>
        Dashboard <span style={{ color: '#0369a1' }}>Admin</span>
      </h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="field-label">Total Pengguna</div>
          <strong style={{ fontSize: 28, color: '#0369a1' }}>{usersList.length}</strong>
        </div>
        <div className="card">
          <div className="field-label">Total Pesanan</div>
          <strong style={{ fontSize: 28, color: '#0369a1' }}>{orders.length}</strong>
        </div>
        <div className="card">
          <div className="field-label">Toko Aktif</div>
          <strong style={{ fontSize: 28, color: '#0369a1' }}>{stores.filter(s => s.status === 'Terverifikasi').length}</strong>
        </div>
        <div className="card">
          <div className="field-label">Total Produk</div>
          <strong style={{ fontSize: 28, color: '#0369a1' }}>{products.length}</strong>
        </div>
        <div className="card">
          <div className="field-label">Total Voucher</div>
          <strong style={{ fontSize: 28, color: '#0369a1' }}>{vouchers.filter(v => v.active).length}</strong>
        </div>
        <div className="card">
          <div className="field-label">Keuangan Platform</div>
          <strong style={{ fontSize: 26, color: '#0369a1' }}>Rp 1.500.000,00</strong>
        </div>
      </div>

      <div className="grid-3">
        {panels.map(p => (
          <div key={p.route} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <h2 style={{ margin: '0 0 6px', fontSize: 20 }}>{p.title}</h2>
              <p className="field-helper" style={{ margin: 0 }}>
                {p.desc}
              </p>
            </div>
            <button type="button" className="btn btn-primary btn-full" onClick={() => navigate(p.route)}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ManajemenPenggunaPage() {
  const { usersList, toggleUserActive, addUser, navigate } = useMaMart();
  const [roleFilter, setRoleFilter] = useState('Semua');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', role: 'Buyer', location: 'Kota Jakarta' });

  const list = usersList
    .filter(u => roleFilter === 'Semua' || u.role === roleFilter)
    .filter(u => !query || u.username.toLowerCase().includes(query.toLowerCase()) || u.email.toLowerCase().includes(query.toLowerCase()));

  const handleAdd = e => {
    e.preventDefault();
    if (!newUser.username.trim() || !newUser.email.trim()) return;
    addUser(newUser);
    setNewUser({ username: '', email: '', role: 'Buyer', location: 'Kota Jakarta' });
    setModalOpen(false);
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Manajemen Pengguna</h1>
          <p className="page-subtitle">Kelola akun terdaftar dan hak akses peran di MaMart</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
          Tambah Pengguna
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div className="tab-row">
          {['Semua', 'Buyer', 'Seller', 'Driver', 'Admin'].map(r => (
            <button key={r} type="button" className={`tab-btn ${roleFilter === r ? 'active' : ''}`} onClick={() => setRoleFilter(r)}>
              {r}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="admin-user-search" className="sr-only">
            Cari username atau email
          </label>
          <input
            id="admin-user-search"
            className="field-input"
            style={{ width: 260 }}
            placeholder="Cari username atau email..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pengguna & Email</th>
                <th>Peran Aktif</th>
                <th>Lokasi</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {list.map(u => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.username}</strong>
                    <div className="field-helper">{u.email}</div>
                  </td>
                  <td>
                    <span className="badge badge-blue">{u.role}</span>
                  </td>
                  <td>{u.location}</td>
                  <td>
                    <span className={`badge ${u.active ? 'badge-green' : 'badge-red'}`}>{u.active ? 'Aktif' : 'Nonaktif'}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {u.role !== 'Admin' && (
                      <button type="button" className={`btn btn-sm ${u.active ? 'btn-danger' : 'btn-outline-blue'}`} onClick={() => toggleUserActive(u.id)}>
                        {u.active ? 'Nonaktifkan' : 'Aktifkan'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={modalOpen} title="Tambah Pengguna Baru" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="field-group">
            <label htmlFor="nu-name" className="field-label">
              Username
            </label>
            <input id="nu-name" className="field-input" value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} required />
          </div>
          <div className="field-group">
            <label htmlFor="nu-email" className="field-label">
              Email
            </label>
            <input id="nu-email" type="email" className="field-input" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} required />
          </div>
          <div className="field-group">
            <label htmlFor="nu-role" className="field-label">
              Peran
            </label>
            <select id="nu-role" className="field-select" value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
              <option value="Driver">Driver</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Simpan Pengguna
          </button>
        </form>
      </Modal>
    </div>
  );
}

export function ManajemenTokoPage() {
  const { stores, products, updateStoreStatus, navigate } = useMaMart();
  const [tab, setTab] = useState('Semua');

  const list = stores.filter(s => {
    if (tab === 'Semua') return true;
    if (tab === 'Aktif') return s.status === 'Terverifikasi';
    return s.status === 'Menunggu Verifikasi';
  });

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <h1 className="page-title">Manajemen Toko</h1>
      <p className="page-subtitle" style={{ marginBottom: 20 }}>
        Verifikasi toko baru dan pantau toko aktif di platform
      </p>

      <div className="tab-row" style={{ marginBottom: 20 }}>
        {['Semua', 'Aktif', 'Menunggu Verifikasi'].map(t => (
          <button key={t} type="button" className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Toko & Lokasi</th>
                <th>Pemilik</th>
                <th>Produk</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {list.map(s => (
                <tr key={s.id}>
                  <td>
                    <strong>{s.name}</strong>
                    <div className="field-helper">{s.address}</div>
                  </td>
                  <td>{s.owner}</td>
                  <td>{products.filter(p => p.storeId === s.id).length} produk</td>
                  <td>
                    <span className={`badge ${s.status === 'Terverifikasi' ? 'badge-green' : s.status === 'Ditangguhkan' ? 'badge-red' : 'badge-amber'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {s.status === 'Menunggu Verifikasi' ? (
                      <div style={{ display: 'inline-flex', gap: 8 }}>
                        <button type="button" className="btn btn-sm btn-danger" onClick={() => updateStoreStatus(s.id, 'Ditolak')}>
                          Tolak
                        </button>
                        <button type="button" className="btn btn-sm btn-primary" onClick={() => updateStoreStatus(s.id, 'Terverifikasi')}>
                          Setujui Toko
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className={`btn btn-sm ${s.status === 'Terverifikasi' ? 'btn-danger' : 'btn-outline-blue'}`}
                        onClick={() => updateStoreStatus(s.id, s.status === 'Terverifikasi' ? 'Ditangguhkan' : 'Terverifikasi')}
                      >
                        {s.status === 'Terverifikasi' ? 'Tangguhkan' : 'Aktifkan'}
                      </button>
                    )}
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

export function ManajemenProdukPage() {
  const { products, toggleProductStatus, navigate } = useMaMart();
  const [cat, setCat] = useState('Semua');
  const [query, setQuery] = useState('');

  const list = products
    .filter(p => cat === 'Semua' || p.category === cat)
    .filter(p => !query || p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <h1 className="page-title">Manajemen Produk</h1>
      <p className="page-subtitle" style={{ marginBottom: 20 }}>
        Audit katalog produk, harga diskon, dan ketersediaan stok
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 20 }}>
        <div className="tab-row">
          {['Semua', 'Home', 'Beauty', 'Electronics', 'Fashion'].map(c => (
            <button key={c} type="button" className={`tab-btn ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
        <div>
          <label htmlFor="admin-prod-search" className="sr-only">
            Cari nama produk
          </label>
          <input
            id="admin-prod-search"
            className="field-input"
            style={{ width: 250 }}
            placeholder="Cari nama produk..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th>Toko</th>
                <th>Kategori</th>
                <th>Harga & Stok</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {list.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <img src={p.image} alt={p.name} width="44" height="44" style={{ borderRadius: 8, objectFit: 'cover' }} />
                      <div>
                        <strong>{p.name}</strong>
                        <div className="field-helper">{p.discountPercent > 0 ? `Diskon ${p.discountPercent}%` : 'Harga Normal'}</div>
                      </div>
                    </div>
                  </td>
                  <td>{p.storeName}</td>
                  <td>{p.category}</td>
                  <td>
                    Rp {p.price.toLocaleString('id-ID')} | {p.stock} pcs
                  </td>
                  <td>
                    <span className={`badge ${p.status === 'Tayang' ? 'badge-green' : p.status === 'Tinjau' ? 'badge-amber' : 'badge-neutral'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className={`btn btn-sm ${p.status === 'Tayang' ? 'btn-danger' : 'btn-primary'}`}
                      onClick={() => toggleProductStatus(p.id)}
                    >
                      {p.status === 'Tayang' ? 'Sembunyikan' : 'Setujui'}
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

export function ManajemenPesananPage() {
  const { orders, exportCsv, navigate, notify } = useMaMart();
  const [tab, setTab] = useState('Semua');

  const list = orders.filter(o => tab === 'Semua' || o.status === tab);

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Manajemen Pesanan</h1>
          <p className="page-subtitle">Pantau alur transaksi lintas pembeli, toko, dan driver</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            exportCsv(
              'rekap-pesanan-admin.csv',
              ['Kode', 'Tanggal', 'Pembeli', 'Toko', 'Total', 'Status'],
              orders.map(o => [o.id, o.date, o.buyer, o.storeName, o.total, o.status])
            )
          }
        >
          Unduh Rekap CSV
        </button>
      </div>

      <div className="tab-row" style={{ marginBottom: 20 }}>
        {['Semua', 'Diproses', 'Siap Dijemput', 'Dikirim', 'Selesai'].map(t => (
          <button key={t} type="button" className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Kode & Tanggal</th>
                <th>Pembeli & Toko</th>
                <th>Total Bayar</th>
                <th>Status Alur</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {list.map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="field-helper">{o.date}</div>
                  </td>
                  <td>
                    {o.buyer} ke {o.storeName}
                  </td>
                  <td>
                    <strong>{formatRupiah(o.total)}</strong>
                  </td>
                  <td>
                    <span className={`badge ${o.status === 'Selesai' ? 'badge-green' : o.status === 'Dikirim' ? 'badge-blue' : 'badge-amber'}`}>
                      {o.status}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => notify(`Alur ${o.id}: ${o.itemsSummary} (${o.status}).`)}>
                      Detail Alur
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

export function ManajemenVoucherPage() {
  const { vouchers, createVoucher, toggleVoucher, navigate } = useMaMart();
  const [form, setForm] = useState({ code: 'BELANJA15K', discount: 15000, minSpend: 75000, expiry: '31 Des 2026' });

  const handleSubmit = e => {
    e.preventDefault();
    if (createVoucher(form)) {
      setForm({ code: '', discount: 10000, minSpend: 50000, expiry: '31 Des 2026' });
    }
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <h1 className="page-title">Manajemen Diskon & Voucher</h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        Kelola kode promo aktif dan buat voucher baru untuk pembeli MaMart
      </p>

      <div className="split-layout">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {vouchers.map(v => (
            <div key={v.code} className="card card-compact" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <strong style={{ fontSize: 18 }}>{v.code}</strong>
                  <span className={`badge ${v.active ? 'badge-green' : 'badge-neutral'}`}>{v.active ? 'Aktif' : 'Nonaktif'}</span>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${v.active ? 'btn-danger' : 'btn-outline-blue'}`}
                  onClick={() => toggleVoucher(v.code)}
                >
                  {v.active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
              </div>
              <p className="field-helper" style={{ margin: 0 }}>
                {v.summary}
              </p>
            </div>
          ))}
        </div>

        <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Buat Voucher Baru</h2>
          <div className="field-group">
            <label htmlFor="vc-code" className="field-label">
              Kode Voucher
            </label>
            <input id="vc-code" className="field-input" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} required />
          </div>
          <div className="field-group">
            <label htmlFor="vc-disc" className="field-label">
              Nilai Potongan (Rp)
            </label>
            <input id="vc-disc" type="number" className="field-input" value={form.discount} onChange={e => setForm({ ...form, discount: e.target.value })} />
          </div>
          <div className="field-group">
            <label htmlFor="vc-min" className="field-label">
              Minimal Belanja (Rp)
            </label>
            <input id="vc-min" type="number" className="field-input" value={form.minSpend} onChange={e => setForm({ ...form, minSpend: e.target.value })} />
          </div>
          <div className="field-group">
            <label htmlFor="vc-exp" className="field-label">
              Berlaku Hingga
            </label>
            <input id="vc-exp" className="field-input" value={form.expiry} onChange={e => setForm({ ...form, expiry: e.target.value })} />
          </div>
          <button type="submit" className="btn btn-primary btn-full">
            Simpan & Aktifkan Voucher
          </button>
        </form>
      </div>
    </div>
  );
}

export function PengirimanSlaPage() {
  const { orders, reassignDriver, navigate, notify } = useMaMart();
  const nearSla = orders.filter(o => o.slaStatus === 'Mendekati Batas');
  const inProgress = orders.filter(o => o.status === 'Dikirim');

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('admin-dashboard')}>
        Kembali ke Dashboard Admin
      </button>
      <h1 className="page-title">Pengiriman & SLA</h1>
      <p className="page-subtitle" style={{ marginBottom: 20 }}>
        Pantau ketepatan waktu penjemputan dan pengantaran aktif
      </p>

      {nearSla.length > 0 && (
        <div className="alert-banner" style={{ marginBottom: 20 }}>
          <strong>Perhatian: {nearSla.length} pengiriman ({nearSla[0].id}) mendekati batas SLA penjemputan 45 menit.</strong>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => reassignDriver(nearSla[0].id)}>
            Tugaskan Driver Segera
          </button>
        </div>
      )}

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="field-label">Dalam Pengantaran</div>
          <strong style={{ fontSize: 28, color: 'var(--brand-blue)', display: 'block', margin: '4px 0' }}>{inProgress.length}</strong>
          <span className="field-helper">Sesuai target waktu pengantaran</span>
        </div>
        <div className="card">
          <div className="field-label">Mendekati Batas SLA</div>
          <strong style={{ fontSize: 28, color: '#9a4d00', display: 'block', margin: '4px 0' }}>{nearSla.length}</strong>
          <span className="field-helper">Menunggu penjemputan driver</span>
        </div>
        <div className="card">
          <div className="field-label">Melewati SLA</div>
          <strong style={{ fontSize: 28, color: 'var(--status-green-text)', display: 'block', margin: '4px 0' }}>0</strong>
          <span className="field-helper">Tidak ada pengiriman terlambat saat ini</span>
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pesanan & Rute</th>
                <th>Driver</th>
                <th>Durasi</th>
                <th>Status SLA</th>
                <th style={{ textAlign: 'right' }}>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="field-helper">
                      {o.pickupAddress} ke {o.dropoffAddress}
                    </div>
                  </td>
                  <td>{o.driver}</td>
                  <td>{o.slaMinutes} menit</td>
                  <td>
                    <span className={`badge ${o.slaStatus === 'Mendekati Batas' ? 'badge-amber' : 'badge-green'}`}>{o.slaStatus}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {o.slaStatus === 'Mendekati Batas' ? (
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => reassignDriver(o.id)}>
                        Ganti Driver
                      </button>
                    ) : (
                      <button type="button" className="btn btn-sm btn-outline" onClick={() => notify(`Log SLA ${o.id}: ${o.slaStatus}.`)}>
                        Pantau
                      </button>
                    )}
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

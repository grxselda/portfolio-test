import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { formatRupiah } from '../data/initialData';

export function LoginPage() {
  const { login, navigate, user } = useMaMart();
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('********');
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }
    setError('');
    login(email.trim());
  };

  return (
    <div style={{ background: 'var(--brand-blue)', minHeight: 'calc(100vh - 76px)', padding: '48px 0' }}>
      <div className="container grid-2" style={{ alignItems: 'center', gap: 36 }}>
        <div style={{ color: '#ffffff' }}>
          <img src="./assets/logo-white.png" alt="Logo MaMart" width="64" height="76" style={{ marginBottom: 16 }} />
          <h1 style={{ margin: '0 0 12px', fontSize: 36, lineHeight: 1.25 }}>MaMart, platform belanja dan jualan lokal untuk Anda</h1>
          <p style={{ margin: 0, color: '#ebf2ff', fontSize: 16 }}>
            Masuk dengan satu akun untuk mengakses mode Buyer, Seller, Driver, atau Admin.
          </p>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 20px', fontSize: 28 }}>Login</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="field-group">
              <label htmlFor="login-email" className="field-label">
                Email
              </label>
              <input id="login-email" type="email" className="field-input" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="field-group">
              <label htmlFor="login-pass" className="field-label">
                Password
              </label>
              <input id="login-pass" type="password" className="field-input" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary btn-full">
              Login
            </button>
          </form>
          <p style={{ margin: '16px 0 0', textAlign: 'center', fontSize: 14 }}>
            Belum punya akun?{' '}
            <button
              type="button"
              onClick={() => navigate('register')}
              style={{ background: 'none', border: 'none', color: 'var(--brand-blue)', fontWeight: 600, fontFamily: 'inherit' }}
            >
              Daftar dulu!
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { register, navigate } = useMaMart();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('Semua kolom wajib diisi untuk mendaftar.');
      return;
    }
    setError('');
    register(username.trim(), email.trim());
  };

  return (
    <div style={{ background: 'var(--brand-blue)', minHeight: 'calc(100vh - 76px)', padding: '48px 0' }}>
      <div className="container grid-2" style={{ alignItems: 'center', gap: 36 }}>
        <div style={{ color: '#ffffff' }}>
          <img src="./assets/logo-white.png" alt="Logo MaMart" width="64" height="76" style={{ marginBottom: 16 }} />
          <h1 style={{ margin: '0 0 12px', fontSize: 36, lineHeight: 1.25 }}>Buat Akun MaMart</h1>
          <p style={{ margin: 0, color: '#ebf2ff', fontSize: 16 }}>
            Satu akun untuk belanja kebutuhan harian, membuka toko, atau mengantar pesanan lokal.
          </p>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 20px', fontSize: 28 }}>Register</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="field-group">
              <label htmlFor="reg-user" className="field-label">
                Username
              </label>
              <input id="reg-user" className="field-input" placeholder="griselda_maha" value={username} onChange={e => setUsername(e.target.value)} />
            </div>
            <div className="field-group">
              <label htmlFor="reg-email" className="field-label">
                Email
              </label>
              <input id="reg-email" type="email" className="field-input" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div className="field-group">
              <label htmlFor="reg-pass" className="field-label">
                Password
              </label>
              <input id="reg-pass" type="password" className="field-input" placeholder="Minimal 6 karakter" value={password} onChange={e => setPassword(e.target.value)} />
            </div>
            {error && <p className="field-error" role="alert">{error}</p>}
            <button type="submit" className="btn btn-primary btn-full">
              Register
            </button>
          </form>
          <p style={{ margin: '16px 0 0', textAlign: 'center', fontSize: 14 }}>
            Sudah punya akun?{' '}
            <button
              type="button"
              onClick={() => navigate('login')}
              style={{ background: 'none', border: 'none', color: 'var(--brand-blue)', fontWeight: 600, fontFamily: 'inherit' }}
            >
              Login aja!
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export function RoleSelectionPage() {
  const { switchRole } = useMaMart();
  const roles = [
    { role: 'Buyer', desc: 'Temukan dan beli produk dari toko lokal tepercaya.', icon: './assets/icon-buyer.png' },
    { role: 'Seller', desc: 'Kembangkan tokomu, kelola produk, dan pantau pendapatan.', icon: './assets/icon-seller.png' },
    { role: 'Driver', desc: 'Ambil pengantaran lokal dan perbarui status paket secara langsung.', icon: './assets/icon-driver.png' },
    { role: 'Admin', desc: 'Kelola seluruh ekosistem marketplace dari satu dashboard.', icon: './assets/icon-admin.png' }
  ];

  return (
    <div className="container page-main">
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <h1 className="page-title">Pilih Role Anda!</h1>
        <p className="page-subtitle">Anda selalu bisa mengganti peran nanti dari halaman Profil.</p>
      </div>
      <div className="grid-2">
        {roles.map(r => (
          <div key={r.role} className="card" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
            <img src={r.icon} alt={`Ikon ${r.role}`} width="84" height="84" style={{ borderRadius: 12, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: '0 0 6px', fontSize: 22 }}>{r.role}</h2>
              <p style={{ margin: '0 0 14px', color: 'var(--text-secondary)', fontSize: 14 }}>{r.desc}</p>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => switchRole(r.role, true)}>
                Masuk sebagai {r.role}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { user, navigate, switchRole, openDashboardForRole, logout } = useMaMart();
  const roles = ['Buyer', 'Seller', 'Driver', 'Admin'];

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('home')}>
        Kembali ke Beranda
      </button>
      <div className="card">
        <div className="grid-2" style={{ gap: 36, alignItems: 'start' }}>
          <div>
            <h1 style={{ margin: '0 0 20px', fontSize: 32 }}>Akun Anda</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24 }}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  background: 'var(--brand-blue-soft)',
                  border: '4px solid var(--brand-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 36,
                  fontWeight: 700,
                  color: 'var(--brand-blue)'
                }}
              >
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="field-helper">Role Aktif:</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6, flexWrap: 'wrap' }}>
                  <span className="badge badge-blue" style={{ fontSize: 14, padding: '6px 12px' }}>
                    {user.activeRole}
                  </span>
                  <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => openDashboardForRole(user.activeRole)}>
                    Lihat Dashboard
                  </button>
                </div>
              </div>
            </div>

            <div className="field-group">
              <span className="field-label">Ganti Role?</span>
              <div className="tab-row">
                {roles.map(r => (
                  <button
                    key={r}
                    type="button"
                    className={`tab-btn ${user.activeRole === r ? 'active' : ''}`}
                    onClick={() => switchRole(r, false)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="surface-soft" style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px 12px' }}>
              <strong>Username:</strong>
              <span>{user.username}</span>
              <strong>Email:</strong>
              <span>{user.email}</span>
              <strong>Nama Toko:</strong>
              <span>{user.storeName}</span>
              <strong>Alamat:</strong>
              <span>{user.address}</span>
              <strong>Saldo:</strong>
              <span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{formatRupiah(user.walletBalance)}</span>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline-blue" style={{ flex: 1 }} onClick={() => navigate('edit-profile')}>
                Edit Profil
              </button>
              <button type="button" className="btn btn-danger" style={{ flex: 1 }} onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EditProfilePage() {
  const { user, updateProfile, navigate } = useMaMart();
  const [form, setForm] = useState({
    username: user.username,
    email: user.email,
    storeName: user.storeName,
    address: user.address
  });
  const [error, setError] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.username.trim() || !form.email.trim() || !form.address.trim()) {
      setError('Username, email, dan alamat tidak boleh kosong.');
      return;
    }
    setError('');
    updateProfile(form);
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('profile')}>
        Kembali
      </button>
      <div className="card">
        <h1 style={{ margin: '0 0 4px', fontSize: 32 }}>Edit Profil</h1>
        <p className="page-subtitle" style={{ marginBottom: 24 }}>
          Perbarui informasi akun dan alamat pengiriman Anda.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="grid-2" style={{ gap: 32, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 140,
                  height: 140,
                  borderRadius: '50%',
                  background: 'var(--brand-blue-soft)',
                  border: '4px solid var(--brand-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 52,
                  fontWeight: 700,
                  color: 'var(--brand-blue)'
                }}
              >
                {form.username ? form.username.charAt(0).toUpperCase() : 'G'}
              </div>
              <span className="field-helper">Avatar inisial profil</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="field-group">
                <label htmlFor="ep-user" className="field-label">
                  Username
                </label>
                <input id="ep-user" className="field-input" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} />
              </div>
              <div className="field-group">
                <label htmlFor="ep-email" className="field-label">
                  Email
                </label>
                <input id="ep-email" type="email" className="field-input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="field-group">
                <label htmlFor="ep-store" className="field-label">
                  Nama Toko
                </label>
                <input id="ep-store" className="field-input" value={form.storeName} onChange={e => setForm({ ...form, storeName: e.target.value })} />
                <span className="field-helper">Opsional, ditampilkan saat role Seller aktif.</span>
              </div>
              <div className="field-group">
                <label htmlFor="ep-addr" className="field-label">
                  Alamat
                </label>
                <input id="ep-addr" className="field-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
              </div>
              {error && <p className="field-error" role="alert">{error}</p>}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate('profile')}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Perubahan
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

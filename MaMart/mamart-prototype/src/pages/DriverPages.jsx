import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { formatRupiah } from '../data/initialData';

export function DashboardDriver() {
  const { availableJobs, orders, navigate } = useMaMart();
  const activeDeliveries = orders.filter(o => o.status === 'Dikirim' || o.status === 'Siap Dijemput');

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('profile')}>
        Kembali
      </button>
      <h1 className="page-title" style={{ marginBottom: 24 }}>
        Dashboard <span style={{ color: '#92400e' }}>Driver</span>
      </h1>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Pesanan Tersedia</h2>
          <strong style={{ fontSize: 28, color: '#92400e' }}>{availableJobs.length}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('driver-available')}>
            Ambil Pesanan
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Dalam Pengiriman</h2>
          <strong style={{ fontSize: 28, color: '#92400e' }}>{activeDeliveries.length}</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('driver-manage')}>
            Kelola Pengiriman
          </button>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Riwayat Pesanan</h2>
          <strong style={{ fontSize: 28, color: '#92400e' }}>Rp 1.500.000,00</strong>
          <button type="button" className="btn btn-primary btn-full" onClick={() => navigate('driver-history')}>
            Laporan Pesanan
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 22 }}>Pengiriman Aktif</h2>
          <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('driver-manage')}>
            Lihat Semua Pengiriman
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pesanan</th>
                <th>Rute Pengantaran</th>
                <th>Status</th>
                <th>Ongkos</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {activeDeliveries.map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="field-helper">{o.itemsSummary}</div>
                  </td>
                  <td>
                    <div>Jemput: {o.pickupAddress}</div>
                    <div className="field-helper">Antar: {o.dropoffAddress}</div>
                  </td>
                  <td>
                    <span className={`badge ${o.status === 'Dikirim' ? 'badge-blue' : 'badge-amber'}`}>
                      {o.status === 'Dikirim' ? 'Menuju Pembeli' : o.status}
                    </span>
                  </td>
                  <td>
                    <strong>Rp {o.shippingFee.toLocaleString('id-ID')}</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button type="button" className="btn btn-sm btn-primary" onClick={() => navigate('driver-manage')}>
                      Update Status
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

export function PesananTersediaPage() {
  const { availableJobs, claimDriverJob, navigate } = useMaMart();
  const [area, setArea] = useState('Semua Area');

  const list = availableJobs.filter(j => area === 'Semua Area' || j.pickup.includes(area));

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('driver-dashboard')}>
        Kembali ke Dashboard
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Pesanan Tersedia</h1>
          <p className="page-subtitle">{list.length} pesanan siap dijemput di area Jakarta</p>
        </div>
        <div className="tab-row">
          {['Semua Area', 'Jakarta Timur', 'Kota Jakarta'].map(a => (
            <button key={a} type="button" className={`tab-btn ${area === a ? 'active' : ''}`} onClick={() => setArea(a)}>
              {a}
            </button>
          ))}
        </div>
      </div>

      {list.length === 0 ? (
        <div className="state-box">
          <h2 style={{ margin: 0 }}>Belum ada pesanan tersedia di area {area}</h2>
          <button type="button" className="btn btn-primary" onClick={() => setArea('Semua Area')}>
            Tampilkan Semua Area
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {list.map(job => (
            <div key={job.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <strong style={{ fontSize: 18 }}>{job.id}</strong>
                  <span className={`badge ${job.priority === 'Prioritas Cepat' ? 'badge-amber' : 'badge-green'}`}>{job.priority}</span>
                </div>
                <strong className="product-price" style={{ fontSize: 20 }}>
                  Ongkos: Rp {job.fee.toLocaleString('id-ID')}
                </strong>
              </div>
              <div className="surface-soft">
                <div>
                  <strong>Jemput: {job.pickup}</strong>
                </div>
                <div>Antar: {job.dropoff}</div>
                <div className="field-helper">Paket: {job.itemsSummary}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
                <span className="field-helper">Estimasi jarak: {job.distance} | Non-Tunai (Dompet MaMart)</span>
                <button type="button" className="btn btn-primary" onClick={() => claimDriverJob(job.id)}>
                  Ambil Pesanan
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function KelolaPengirimanPage() {
  const { orders, updateDriverStatus, navigate, notify } = useMaMart();
  const [proofName, setProofName] = useState('');
  const activeList = orders.filter(o => o.status === 'Dikirim' || o.status === 'Siap Dijemput');
  const current = activeList.find(o => o.status === 'Dikirim') || activeList[0];
  const queue = activeList.filter(o => current && o.id !== current.id);

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('driver-dashboard')}>
        Kembali ke Dashboard
      </button>
      <h1 className="page-title">Kelola Pengiriman Aktif</h1>
      <p className="page-subtitle" style={{ marginBottom: 24 }}>
        {activeList.length} pengantaran sedang Anda tangani
      </p>

      {!current ? (
        <div className="state-box">
          <h2 style={{ margin: 0 }}>Semua pengantaran telah selesai</h2>
          <button type="button" className="btn btn-primary" onClick={() => navigate('driver-available')}>
            Cari Pesanan Tersedia
          </button>
        </div>
      ) : (
        <div className="split-layout">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <strong style={{ fontSize: 20 }}>
                {current.id} | Ongkos Rp {current.shippingFee.toLocaleString('id-ID')}
              </strong>
              <span className="badge badge-blue">{current.status === 'Dikirim' ? 'Menuju Pembeli' : current.status}</span>
            </div>

            <div className="track-stepper">
              <div className="track-step done">
                <span className="track-circle">1</span>
                <strong>Paket Dijemput</strong>
              </div>
              <div className="track-line current" />
              <div className="track-step current">
                <span className="track-circle">2</span>
                <strong>Menuju Pembeli</strong>
              </div>
              <div className="track-line" />
              <div className="track-step">
                <span className="track-circle">3</span>
                <span>Pesanan Selesai</span>
              </div>
            </div>

            <div className="surface-soft">
              <span className="field-helper" style={{ color: 'var(--status-green-text)', fontWeight: 600 }}>
                Titik Jemput (Selesai)
              </span>
              <div>
                <strong>{current.pickupAddress}</strong>
              </div>
            </div>

            <div className="surface-soft" style={{ background: 'var(--brand-blue-soft)', border: '1.5px solid var(--brand-blue)' }}>
              <span className="field-helper" style={{ color: 'var(--brand-blue-dark)', fontWeight: 600 }}>
                Titik Antar (Tujuan Saat Ini)
              </span>
              <div>
                <strong>
                  {current.buyer} | {current.dropoffAddress}
                </strong>
              </div>
              <div className="field-helper">Paket: {current.itemsSummary} | Status Bayar: Lunas (Dompet MaMart)</div>
            </div>

            <div className="field-group">
              <label htmlFor="proof-upload" className="field-label">
                Unggah Foto Bukti Serah Terima
              </label>
              <input
                id="proof-upload"
                type="file"
                accept="image/*"
                className="field-input"
                onChange={e => setProofName(e.target.files?.[0]?.name || '')}
              />
              {proofName && <span className="field-helper">File dipilih: {proofName}</span>}
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-outline" onClick={() => notify(`Menghubungi pembeli ${current.buyer}.`)}>
                Hubungi Pembeli
              </button>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => updateDriverStatus(current.id, 'Selesai')}>
                Selesaikan Pengantaran
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 style={{ margin: 0, fontSize: 18 }}>Antrean Berikutnya ({queue.length})</h2>
              {queue.length === 0 ? (
                <p className="field-helper" style={{ margin: 0 }}>
                  Tidak ada antrean tambahan saat ini.
                </p>
              ) : (
                queue.map(q => (
                  <div key={q.id} className="surface-soft" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong>{q.id}</strong>
                      <span className="badge badge-amber">{q.status}</span>
                    </div>
                    <div style={{ fontSize: 14 }}>{q.itemsSummary}</div>
                    <div className="field-helper">Jemput: {q.pickupAddress}</div>
                    <div className="field-helper">Antar: {q.dropoffAddress}</div>
                    <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => updateDriverStatus(q.id, 'Dikirim')}>
                      Tandai Sudah Dijemput
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="card">
              <h3 style={{ margin: '0 0 6px', fontSize: 16 }}>Catatan Pengantaran</h3>
              <p className="field-helper" style={{ margin: 0 }}>
                Pastikan foto bukti serah terima jelas dan jumlah paket sesuai dengan rincian pesanan.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function RiwayatDriverPage() {
  const { orders, exportCsv, navigate, notify } = useMaMart();
  const activeCount = orders.filter(o => o.status === 'Dikirim' || o.status === 'Siap Dijemput').length;
  const activeFees = orders.filter(o => o.status === 'Dikirim' || o.status === 'Siap Dijemput').reduce((s, o) => s + o.shippingFee, 0);

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('driver-dashboard')}>
        Kembali ke Dashboard
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Riwayat & Laporan Pesanan</h1>
          <p className="page-subtitle">Ringkasan pengantaran dan penghasilan Driver periode Desember 2026</p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() =>
            exportCsv(
              'riwayat-pengantaran-driver.csv',
              ['Pesanan', 'Tanggal', 'Rute', 'Status', 'Ongkos'],
              orders.map(o => [o.id, o.date, `${o.pickupAddress} ke ${o.dropoffAddress}`, o.status, o.shippingFee])
            )
          }
        >
          Unduh Laporan CSV
        </button>
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="field-label">Total Penghasilan Selesai</div>
          <strong style={{ fontSize: 26, color: '#92400e', display: 'block', margin: '6px 0' }}>Rp 1.500.000,00</strong>
          <span className="field-helper">Akumulasi ongkos antar berstatus Selesai</span>
        </div>
        <div className="card">
          <div className="field-label">Pengantaran Aktif</div>
          <strong style={{ fontSize: 26, color: 'var(--brand-blue)', display: 'block', margin: '6px 0' }}>{activeCount} Pesanan</strong>
          <span className="field-helper">Estimasi ongkos: Rp {activeFees.toLocaleString('id-ID')}</span>
        </div>
        <div className="card">
          <div className="field-label">Saldo Driver Siap Tarik</div>
          <strong style={{ fontSize: 26, color: 'var(--status-green-text)', display: 'block', margin: '6px 0' }}>Rp 1.500.000,00</strong>
          <span className="field-helper">100% ongkos antar masuk ke Driver</span>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 20 }}>Riwayat Pengantaran</h2>
          <button type="button" className="btn btn-sm btn-primary" onClick={() => notify('Penghasilan Driver Rp 1.500.000,00 dicairkan.')}>
            Tarik Penghasilan
          </button>
        </div>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Pesanan & Tanggal</th>
                <th>Rute Pengantaran</th>
                <th>Status</th>
                <th>Ongkos</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td>
                    <strong>{o.id}</strong>
                    <div className="field-helper">{o.date}</div>
                  </td>
                  <td>
                    {o.pickupAddress} ke {o.dropoffAddress}
                  </td>
                  <td>
                    <span className={`badge ${o.status === 'Selesai' ? 'badge-green' : o.status === 'Dikirim' ? 'badge-blue' : 'badge-amber'}`}>
                      {o.status}
                    </span>
                  </td>
                  <td>
                    <strong>{formatRupiah(o.shippingFee).replace(',00', '')}</strong>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('driver-manage')}>
                      {o.status === 'Selesai' ? 'Lihat Bukti' : 'Kelola'}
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

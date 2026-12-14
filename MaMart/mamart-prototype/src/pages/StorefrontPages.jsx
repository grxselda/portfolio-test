import React, { useState } from 'react';
import { useMaMart } from '../store/MaMartContext';
import { CATEGORIES, formatRupiah } from '../data/initialData';

const CATEGORY_TILES = [
  { id: 'Cleaning', label: 'Cleaning' },
  { id: 'Fashion', label: 'Fashion' },
  { id: 'Home', label: 'Home' },
  { id: 'Toys', label: 'Toys' },
  { id: 'Pets', label: 'Pets' },
  { id: 'School', label: 'School' },
  { id: 'Electronics', label: 'Electronics' },
  { id: 'Beauty', label: 'Beauty' }
];

function CategorySvg({ id }) {
  switch (id) {
    case 'Cleaning':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 4h6v3l2 3v9a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-9l2-3V4z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
          <path d="M7 13h10" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );
    case 'Fashion':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 5l4 2 4-2 4 3-2 4-2-1v9H8v-9l-2 1-2-4 4-3z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'Home':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1v-8z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'Toys':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="11" width="16" height="8" rx="2" stroke="#ffffff" strokeWidth="2" />
          <path d="M8 11V8h8v3" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="9" cy="15" r="1.3" fill="#ffffff" />
          <circle cx="15" cy="15" r="1.3" fill="#ffffff" />
        </svg>
      );
    case 'Pets':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="7" cy="9" r="1.6" fill="#ffffff" />
          <circle cx="12" cy="7" r="1.6" fill="#ffffff" />
          <circle cx="17" cy="9" r="1.6" fill="#ffffff" />
          <path d="M8 16c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5c0 1.4-1.2 2.5-4 2.5s-4-1.1-4-2.5z" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );
    case 'School':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 9a5 5 0 0 1 10 0v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9z" stroke="#ffffff" strokeWidth="2" />
          <path d="M9 14h6" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'Electronics':
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 14a7 7 0 0 1 14 0v4a2 2 0 0 1-2 2h-1v-6h3" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
          <path d="M5 14h3v6H7a2 2 0 0 1-2-2v-4z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 4h8l-1 8H9L8 4z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" />
          <rect x="9" y="12" width="6" height="8" rx="1" stroke="#ffffff" strokeWidth="2" />
        </svg>
      );
  }
}

export function ProductCard({ item, showRemoveFav = false }) {
  const { wishlist, toggleWishlist, addToCart, navigate } = useMaMart();
  const isFav = wishlist.includes(item.id);

  return (
    <article className="product-card">
      <div>
        <div className="product-thumb-wrap" style={{ marginBottom: 10 }}>
          <button
            type="button"
            className="product-thumb-trigger"
            onClick={() => navigate('detail', { productId: item.id })}
            aria-label={`Lihat detail ${item.name}`}
          >
            <img className="product-thumb" src={item.image} alt={item.name} width="240" height="240" />
          </button>
          {item.discountPercent > 0 && <span className="discount-ribbon">{item.discountPercent}%</span>}
          <button
            type="button"
            className={`fav-icon-btn ${isFav ? 'active' : ''}`}
            aria-pressed={isFav}
            aria-label={isFav ? `Hapus ${item.name} dari favorit` : `Simpan ${item.name} ke favorit`}
            onClick={() => toggleWishlist(item.id)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill={isFav ? '#b91c1c' : 'none'} aria-hidden="true">
              <path
                d="M12 20.5s-7-4.5-9-8.8C1.4 8.2 3.6 4.5 7.3 4.5c2 0 3.6 1 4.7 2.5 1.1-1.5 2.7-2.5 4.7-2.5 3.7 0 5.9 3.7 4.3 7.2-2 4.3-9 8.8-9 8.8z"
                stroke={isFav ? '#b91c1c' : '#475569'}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="product-title-btn"
          onClick={() => navigate('detail', { productId: item.id })}
        >
          <h3 className="product-title">{item.name}</h3>
        </button>

        <div className="product-price-row">
          <span className="product-price">{formatRupiah(item.price)}</span>
          {item.normalPrice > item.price && <span className="product-strike">{formatRupiah(item.normalPrice)}</span>}
        </div>

        <div className="product-meta-row">
          <span className="product-rating">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true">
              <path d="M12 2l2.9 6.1 6.7.9-4.9 4.7 1.2 6.6L12 17.2l-5.9 3.1 1.2-6.6-4.9-4.7 6.7-.9L12 2z" />
            </svg>
            {item.rating}
          </span>
          <span className="product-city">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z" stroke="#475569" strokeWidth="2" />
              <circle cx="12" cy="11" r="2" fill="#475569" />
            </svg>
            {item.city}
          </span>
        </div>
      </div>

      <div className="product-card-actions">
        <button type="button" className="btn btn-sm btn-primary" style={{ flex: 1 }} onClick={() => addToCart(item.id, 1)}>
          + Keranjang
        </button>
        {showRemoveFav && (
          <button type="button" className="btn btn-sm btn-danger" onClick={() => toggleWishlist(item.id)}>
            Hapus
          </button>
        )}
      </div>
    </article>
  );
}

export function HomePage() {
  const { products, navigate, switchRole, setSelectedCategory, setSearchQuery } = useMaMart();
  const [slideIdx, setSlideIdx] = useState(0);
  const [moreFilter, setMoreFilter] = useState('Semua');

  const visibleProducts = products.filter(p => p.status !== 'Disembunyikan');

  const findByIds = ids => ids.map(id => visibleProducts.find(p => p.id === id)).filter(Boolean);

  const specialDeals = findByIds([
    'prod-emina',
    'prod-calcium',
    'prod-kevin',
    'prod-deoxide',
    'prod-kecap',
    'prod-hanriver'
  ]);
  const favoriteDeals = findByIds([
    'prod-philips',
    'prod-presto',
    'prod-barber',
    'prod-task',
    'prod-homedoki',
    'prod-honey'
  ]);

  const moreProducts = visibleProducts.filter(p => {
    if (moreFilter === 'Semua') return true;
    if (moreFilter === 'Diskon') return p.discountPercent > 0;
    return p.category === moreFilter;
  });

  const slides = [
    {
      title: 'Mau nge-stok bulanan? di MaMart aja!',
      sub: 'Belanja kebutuhan harian dari toko lokal terverifikasi dengan pengiriman cepat.',
      badge: 'Diskon s.d 70%',
      cta: 'Pesan Segera',
      image: './assets/promo-hero-basket.png',
      alt: 'Keranjang belanja promo bulanan MaMart',
      category: 'Semua'
    },
    {
      title: 'Promo Bundling Spesial Kebutuhan Rumah!',
      sub: 'Lengkapi stok pembersih dan perlengkapan rumah tangga dalam satu keranjang.',
      badge: 'Bundling Hemat',
      cta: 'Lihat Promo Cleaning',
      image: './assets/promo-cleaning.png',
      alt: 'Paket produk kebersihan rumah MaMart',
      category: 'Cleaning'
    },
    {
      title: 'Diskon Dapur Idaman s.d. 50%!',
      sub: 'Peralatan masak dan rak dapur pilihan siap antar ke alamat Anda.',
      badge: 'Diskon s.d 50%',
      cta: 'Belanja Kategori Home',
      image: './assets/promo-kitchen.png',
      alt: 'Perlengkapan dapur promo MaMart',
      category: 'Home'
    }
  ];

  const activeSlide = slides[slideIdx];

  const goToCategory = cat => {
    setSearchQuery('');
    setSelectedCategory(cat);
    navigate('search');
  };

  return (
    <div className="page-main-flush">
      <div className="container" style={{ paddingTop: 24, paddingBottom: 48 }}>
        <section className="promo-carousel" aria-label="Banner promo utama">
          <button
            type="button"
            className="carousel-arrow carousel-arrow-prev"
            aria-label="Banner sebelumnya"
            onClick={() => setSlideIdx(i => (i - 1 + slides.length) % slides.length)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="promo-slide">
            <img
              src={activeSlide.image}
              alt={activeSlide.alt}
              width="210"
              height="210"
              fetchPriority="high"
              className="promo-slide-img"
            />
            <div className="promo-slide-copy">
              <h1 className="promo-slide-title">{activeSlide.title}</h1>
              <p className="promo-slide-sub">{activeSlide.sub}</p>
              <button
                type="button"
                className="btn promo-cta-btn"
                onClick={() => goToCategory(activeSlide.category)}
              >
                {activeSlide.cta}
              </button>
            </div>
            <div className="promo-discount-box">
              <span>Promo</span>
              <strong>{activeSlide.badge}</strong>
            </div>
          </div>

          <button
            type="button"
            className="carousel-arrow carousel-arrow-next"
            aria-label="Banner berikutnya"
            onClick={() => setSlideIdx(i => (i + 1) % slides.length)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="carousel-dots" role="tablist" aria-label="Pilih slide promo">
            {slides.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={slideIdx === idx}
                aria-label={`Promo ${idx + 1}: ${s.title}`}
                className={`carousel-dot ${slideIdx === idx ? 'active' : ''}`}
                onClick={() => setSlideIdx(idx)}
              />
            ))}
          </div>
        </section>

        <section aria-label="Kategori produk" style={{ marginTop: 28 }}>
          <div className="category-strip">
            {CATEGORY_TILES.map(cat => (
              <button
                key={cat.id}
                type="button"
                className="category-tile"
                onClick={() => goToCategory(cat.id)}
              >
                <span className="category-tile-icon">
                  <CategorySvg id={cat.id} />
                </span>
                <span className="category-tile-label">{cat.label}</span>
              </button>
            ))}
          </div>
        </section>

        <section style={{ marginTop: 36 }}>
          <div className="section-heading-row">
            <h2 className="section-title">Special Deals</h2>
            <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => goToCategory('Semua')}>
              Lihat Semua
            </button>
          </div>
          <div className="marketplace-grid">
            {specialDeals.map(item => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section style={{ marginTop: 40 }}>
          <div className="section-heading-row">
            <h2 className="section-title">Favorit semua orang</h2>
            <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('wishlist')}>
              Buka Favorit Saya
            </button>
          </div>
          <div className="marketplace-grid">
            {favoriteDeals.map(item => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section style={{ marginTop: 44 }}>
          <div className="section-heading-row">
            <h2 className="section-title">Galery Promo</h2>
          </div>
          <div className="promo-bento">
            <div className="promo-bento-card promo-bento-tall">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <h3 style={{ margin: 0, fontSize: 24, lineHeight: 1.25 }}>Diskon hingga 50% + Ekstra Voucher!</h3>
                <p style={{ margin: 0, color: '#ebf2ff', fontSize: 14 }}>
                  Kulit glowing idaman makin hemat. Sikat produknya sekarang!
                </p>
                <button
                  type="button"
                  className="btn promo-cta-btn"
                  style={{ alignSelf: 'flex-start', marginTop: 4 }}
                  onClick={() => goToCategory('Beauty')}
                >
                  Pesan Segera
                </button>
              </div>
              <img src="./assets/promo-skincare.png" alt="Promo skincare MaMart" width="220" height="200" className="promo-bento-img" />
            </div>

            <div className="promo-bento-mid">
              <div className="promo-bento-card promo-bento-wide">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25 }}>Promo Bundling Spesial Kebutuhan Rumah!</h3>
                  <button
                    type="button"
                    className="btn btn-sm promo-cta-btn"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => goToCategory('Cleaning')}
                  >
                    Pesan Segera
                  </button>
                </div>
                <img src="./assets/promo-cleaning.png" alt="Bundling kebutuhan rumah" width="130" height="130" className="promo-bento-img-sm" />
              </div>

              <div className="promo-bento-card promo-bento-wide">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <h3 style={{ margin: 0, fontSize: 20, lineHeight: 1.25 }}>Diskon Dapur Idaman s.d. 50%!</h3>
                  <button
                    type="button"
                    className="btn btn-sm promo-cta-btn"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => goToCategory('Home')}
                  >
                    Pesan Segera
                  </button>
                </div>
                <img src="./assets/promo-kitchen.png" alt="Diskon peralatan dapur" width="130" height="130" className="promo-bento-img-sm" />
              </div>
            </div>

            <div className="promo-bento-card promo-bento-tall promo-bento-right">
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 18, fontWeight: 600 }}>Special</span>
                <strong style={{ fontSize: 40, lineHeight: 1 }}>11.11</strong>
              </div>
              <img src="./assets/promo-1111.png" alt="Promo Spesial 11.11 MaMart" width="190" height="190" className="promo-bento-img" />
              <button type="button" className="btn btn-full promo-cta-btn" onClick={() => goToCategory('Semua')}>
                Pesan Segera
              </button>
            </div>
          </div>
        </section>

        <section style={{ marginTop: 44 }}>
          <div className="section-heading-row" style={{ alignItems: 'center' }}>
            <h2 className="section-title">Lihat produk lainnya!</h2>
            <div className="tab-row">
              {['Semua', 'Diskon', 'Beauty', 'Home', 'Electronics', 'Fashion'].map(tab => (
                <button
                  key={tab}
                  type="button"
                  className={`tab-btn ${moreFilter === tab ? 'active' : ''}`}
                  onClick={() => setMoreFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="marketplace-grid">
            {moreProducts.map(item => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>
      </div>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./assets/logo-blue.png" alt="Logo MaMart" width="28" height="34" />
            <span style={{ fontFamily: "'Cal Sans', 'Poppins', sans-serif", fontSize: 20, color: 'var(--brand-blue)' }}>MaMart</span>
            <span className="field-helper">Belanja, Jualan, dan Antar Pesanan Lokal</span>
          </div>
          <nav aria-label="Tautan cepat MaMart" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => goToCategory('Semua')}>
              Cari & Filter
            </button>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => navigate('orders')}>
              Pesanan Saya
            </button>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => switchRole('Seller', true)}>
              Seller Centre
            </button>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => switchRole('Driver', true)}>
              Mitra Driver
            </button>
            <button type="button" className="btn btn-sm btn-outline" onClick={() => switchRole('Admin', true)}>
              Panel Admin
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

export const LandingPage = HomePage;
export const ProductListingPage = HomePage;

export function ProductDetailPage() {
  const { products, routeParams, wishlist, toggleWishlist, addToCart, navigate, reviewsByProduct, addReview, setSelectedCategory } = useMaMart();
  const product = products.find(p => p.id === routeParams.productId) || products[0];
  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [activeThumb, setActiveThumb] = useState(product.image);

  const isFav = wishlist.includes(product.id);
  const reviews = reviewsByProduct[product.id] || [];
  const related = products.filter(p => p.id !== product.id).slice(0, 2);

  return (
    <div className="container page-main">
      <nav aria-label="Breadcrumb" style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16, fontSize: 14, flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-sm btn-outline" onClick={() => navigate('home')}>
          Beranda
        </button>
        <span>/</span>
        <button
          type="button"
          className="btn btn-sm btn-outline"
          onClick={() => {
            setSelectedCategory(product.category);
            navigate('search');
          }}
        >
          {product.category}
        </button>
        <span>/</span>
        <span className="field-helper">{product.name}</span>
      </nav>

      <div className="card" style={{ marginBottom: 24 }}>
        <div className="grid-2" style={{ gap: 32, alignItems: 'start' }}>
          <div>
            <img
              src={activeThumb}
              alt={product.name}
              width="420"
              height="380"
              style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 12, marginBottom: 12 }}
            />
            <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
              {[product.image, './assets/kecap-bango.png', './assets/presto.png'].map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveThumb(img)}
                  style={{
                    padding: 0,
                    border: activeThumb === img ? '2px solid var(--brand-blue)' : '1px solid var(--border-input)',
                    borderRadius: 8,
                    overflow: 'hidden',
                    background: '#fff'
                  }}
                  aria-label={`Lihat pratinjau ${i + 1}`}
                >
                  <img src={img} alt="" width="76" height="76" style={{ objectFit: 'cover' }} />
                </button>
              ))}
            </div>
            <button type="button" className="btn btn-outline btn-full" onClick={() => toggleWishlist(product.id)}>
              {isFav ? 'Tersimpan di Favorit (Hapus)' : 'Simpan ke Favorit'}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {product.discountPercent > 0 && (
              <span className="badge badge-amber" style={{ alignSelf: 'flex-start' }}>
                Hemat {product.discountPercent}%
              </span>
            )}
            <h1 style={{ margin: 0, fontSize: 30 }}>{product.name}</h1>
            <p className="field-helper" style={{ margin: 0 }}>
              Rating {product.rating} | Stok: {product.stock} pcs | {product.city}
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
              <span className="product-price" style={{ fontSize: 30 }}>
                {formatRupiah(product.price)}
              </span>
              {product.normalPrice > product.price && (
                <span className="product-strike" style={{ fontSize: 16 }}>
                  {formatRupiah(product.normalPrice)}
                </span>
              )}
            </div>

            <hr style={{ border: 0, borderTop: '1px solid var(--border-light)', width: '100%' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontWeight: 600 }}>Jumlah</span>
                <div className="stepper">
                  <button type="button" aria-label="Kurangi jumlah" onClick={() => setQty(q => Math.max(1, q - 1))}>
                    -
                  </button>
                  <span>{qty}</span>
                  <button type="button" aria-label="Tambah jumlah" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>
                    +
                  </button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="field-helper">Subtotal</div>
                <strong style={{ fontSize: 20 }}>{formatRupiah(product.price * qty)}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={() => addToCart(product.id, qty)}>
                Tambah ke Keranjang
              </button>
              <button type="button" className="btn btn-outline-blue" style={{ flex: 1 }} onClick={() => addToCart(product.id, qty, 'checkout')}>
                Beli Sekarang
              </button>
            </div>

            <div className="surface-soft" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div>
                <strong>{product.storeName}</strong>
                <div className="field-helper">{product.city} | Toko Terverifikasi</div>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-blue"
                onClick={() => {
                  setSelectedCategory(product.category);
                  navigate('search');
                }}
              >
                Lihat Produk Toko
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="split-layout">
        <div className="card">
          <h2 style={{ marginTop: 0 }}>Deskripsi Produk</h2>
          <p style={{ color: 'var(--text-secondary)' }}>{product.description}</p>
          <p className="field-helper">
            Kategori: {product.category} | Pengiriman dari: {product.city} | Stok Tersedia: {product.stock} pcs
          </p>
          <hr style={{ border: 0, borderTop: '1px solid var(--border-light)', margin: '20px 0' }} />
          <h3>Ulasan Pembeli</h3>
          {reviews.length === 0 ? (
            <div className="surface-soft">
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Belum ada ulasan tertulis untuk produk ini. Ulasan muncul setelah pembeli menyelesaikan pesanan.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {reviews.map(r => (
                <div key={r.id} className="surface-soft">
                  <strong>{r.author}</strong> <span className="field-helper">({r.date})</span>
                  <p style={{ margin: '4px 0 0' }}>{r.text}</p>
                </div>
              ))}
            </div>
          )}

          <form
            onSubmit={e => {
              e.preventDefault();
              addReview(product.id, reviewText);
              setReviewText('');
            }}
            style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}
          >
            <label htmlFor="review-input" className="sr-only">
              Tulis ulasan Anda
            </label>
            <input
              id="review-input"
              className="field-input"
              style={{ flex: 1, minWidth: 200 }}
              placeholder="Tulis ulasan jujur Anda..."
              value={reviewText}
              onChange={e => setReviewText(e.target.value)}
            />
            <button type="submit" className="btn btn-outline-blue">
              Kirim Ulasan
            </button>
          </form>
        </div>

        <div className="card">
          <h2 style={{ marginTop: 0, fontSize: 20 }}>Produk Lain di Katalog</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {related.map(item => (
              <button
                key={item.id}
                type="button"
                className="surface-soft"
                style={{ display: 'flex', gap: 12, alignItems: 'center', border: 'none', textAlign: 'left', width: '100%' }}
                onClick={() => navigate('detail', { productId: item.id })}
              >
                <img src={item.image} alt={item.name} width="64" height="64" style={{ borderRadius: 8, objectFit: 'cover' }} />
                <div>
                  <strong style={{ display: 'block', color: 'var(--text-primary)' }}>{item.name}</strong>
                  <span className="product-price">{formatRupiah(item.price)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchCategoryPage() {
  const { products, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, navigate } = useMaMart();
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  const filtered = products
    .filter(p => p.status !== 'Disembunyikan')
    .filter(p => selectedCategory === 'Semua' || p.category === selectedCategory)
    .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    .filter(p => !minPrice || p.price >= Number(minPrice))
    .filter(p => !maxPrice || p.price <= Number(maxPrice))
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.discountPercent - a.discountPercent;
    });

  const resetAll = () => {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setMinPrice('');
    setMaxPrice('');
    setSortBy('popular');
  };

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('home')}>
        Kembali ke Beranda
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">
            {searchQuery ? `Hasil Pencarian: ${searchQuery}` : `Hasil Kategori: ${selectedCategory}`}
          </h1>
          <p className="page-subtitle">Menampilkan {filtered.length} produk yang cocok di MaMart</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <label htmlFor="sort-select" className="field-label">
            Urutkan:
          </label>
          <select id="sort-select" className="field-select" style={{ width: 'auto' }} value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="popular">Terpopuler</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
          </select>
        </div>
      </div>

      <div className="sidebar-layout">
        <aside className="card" aria-label="Filter katalog">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <h2 style={{ margin: 0, fontSize: 18 }}>Filter</h2>
            <button type="button" className="btn btn-sm btn-outline" onClick={resetAll}>
              Reset
            </button>
          </div>
          <div className="field-group" style={{ marginBottom: 16 }}>
            <span className="field-label">Kategori</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="btn btn-sm"
                  style={{
                    justifyContent: 'flex-start',
                    background: selectedCategory === cat ? 'var(--brand-blue-soft)' : 'transparent',
                    color: selectedCategory === cat ? 'var(--brand-blue-dark)' : 'var(--text-primary)'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="field-group" style={{ marginBottom: 10 }}>
            <label htmlFor="min-price" className="field-label">
              Harga Min (Rp)
            </label>
            <input id="min-price" type="number" className="field-input" placeholder="0" value={minPrice} onChange={e => setMinPrice(e.target.value)} />
          </div>
          <div className="field-group">
            <label htmlFor="max-price" className="field-label">
              Harga Maks (Rp)
            </label>
            <input id="max-price" type="number" className="field-input" placeholder="100000" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} />
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="state-box">
              <h2 style={{ margin: 0 }}>Tidak ada produk yang cocok</h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                Kata kunci atau filter harga Anda belum menemukan produk. Atur ulang filter untuk melihat semua katalog.
              </p>
              <button type="button" className="btn btn-primary" onClick={resetAll}>
                Reset Semua Filter
              </button>
            </div>
          ) : (
            <div className="grid-3">
              {filtered.map(item => (
                <ProductCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function WishlistPage() {
  const { products, wishlist, moveAllWishlistToCart, navigate } = useMaMart();
  const savedItems = products.filter(p => wishlist.includes(p.id));

  return (
    <div className="container page-main">
      <button type="button" className="back-link" onClick={() => navigate('home')}>
        Kembali ke Beranda
      </button>
      <div className="page-header-row">
        <div>
          <h1 className="page-title">Produk Favorit</h1>
          <p className="page-subtitle">{savedItems.length} produk tersimpan di daftar Anda</p>
        </div>
        {savedItems.length > 0 && (
          <button type="button" className="btn btn-primary" onClick={moveAllWishlistToCart}>
            Pindahkan Semua ke Keranjang
          </button>
        )}
      </div>

      {savedItems.length === 0 ? (
        <div className="state-box">
          <h2 style={{ margin: 0 }}>Daftar favorit masih kosong</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Simpan produk dari beranda agar mudah ditemukan saat ingin checkout.</p>
          <button type="button" className="btn btn-primary" onClick={() => navigate('home')}>
            Jelajahi Beranda MaMart
          </button>
        </div>
      ) : (
        <>
          <div className="grid-4" style={{ marginBottom: 20 }}>
            {savedItems.map(item => (
              <ProductCard key={item.id} item={item} showRemoveFav />
            ))}
          </div>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <span className="field-helper">Produk di daftar favorit tidak mengurangi stok sampai Anda menyelesaikan pembayaran.</span>
            <button type="button" className="btn btn-sm btn-outline-blue" onClick={() => navigate('home')}>
              Lanjut Belanja di Beranda
            </button>
          </div>
        </>
      )}
    </div>
  );
}

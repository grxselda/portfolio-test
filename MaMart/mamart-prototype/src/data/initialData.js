export const CATEGORIES = [
  'Semua',
  'Beauty',
  'Electronics',
  'School',
  'Pets',
  'Toys',
  'Home',
  'Fashion',
  'Cleaning'
];

export const INITIAL_PRODUCTS = [
  {
    id: 'prod-honey',
    name: 'Raw Honey Multiflora',
    category: 'Home',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 100,
    status: 'Tayang',
    image: './assets/raw-honey.png',
    description:
      'Madu multiflora murni dalam kemasan botol higienis dari Eli Sehat Bugar. Cocok untuk konsumsi harian, campuran minuman hangat, atau stok dapur keluarga.'
  },
  {
    id: 'prod-emina',
    name: 'Emina Sun Battle Bright',
    category: 'Beauty',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 85,
    status: 'Tayang',
    image: './assets/emina.png',
    description: 'Sunscreen harian ringan untuk melindungi kulit dari paparan sinar matahari.'
  },
  {
    id: 'prod-kecap',
    name: 'Kecap Bango 685G x 6',
    category: 'Home',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 60,
    status: 'Tayang',
    image: './assets/kecap-bango.png',
    description: 'Paket hemat kecap manis kedelai hitam untuk kebutuhan dapur rumah tangga.'
  },
  {
    id: 'prod-philips',
    name: 'Hair Dryer Philips',
    category: 'Electronics',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 24,
    status: 'Tinjau',
    image: './assets/hair-dryer.png',
    description: 'Pengering rambut ringkas dengan pengaturan suhu harian.'
  },
  {
    id: 'prod-kevin',
    name: 'Dr. Kevin Sepatu Sport',
    category: 'Fashion',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 40,
    status: 'Tayang',
    image: './assets/dr-kevin.png',
    description: 'Sepatu olahraga ringan dengan sol lentur untuk aktivitas harian.'
  },
  {
    id: 'prod-hanriver',
    name: 'Sirkulasi Han River',
    category: 'Electronics',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 30,
    status: 'Tayang',
    image: './assets/han-river.png',
    description: 'Peralatan dapur sirkulasi udara panas hemat listrik untuk rumah tangga.'
  },
  {
    id: 'prod-presto',
    name: 'Presto Baja Tahan Karat',
    category: 'Home',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 18,
    status: 'Tayang',
    image: './assets/presto.png',
    description: 'Panci presto berbahan baja tahan karat untuk memasak lebih cepat.'
  },
  {
    id: 'prod-homedoki',
    name: 'Homedoki Rak Dapur',
    category: 'Home',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 22,
    status: 'Tayang',
    image: './assets/homedoki.png',
    description: 'Rak penyimpanan serbaguna untuk menata perlengkapan dapur.'
  },
  {
    id: 'prod-deoxide',
    name: 'Deoxide Antiperspirant',
    category: 'Beauty',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 75,
    status: 'Tayang',
    image: './assets/deoxide.png',
    description: 'Deodoran anti keringat untuk menjaga kesegaran sepanjang hari.'
  },
  {
    id: 'prod-barber',
    name: 'Barber Daily Ultra Acne',
    category: 'Beauty',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 50,
    status: 'Tayang',
    image: './assets/barber-daily.png',
    description: 'Sabun pembersih wajah untuk perawatan kulit berjerawat.'
  },
  {
    id: 'prod-calcium',
    name: 'Calcium Magnesium',
    category: 'Beauty',
    price: 16000,
    normalPrice: 28000,
    discountPercent: 42,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    stock: 90,
    status: 'Tayang',
    image: './assets/calcium.png',
    description: 'Suplemen harian kalsium dan magnesium untuk menjaga kebugaran.'
  },
  {
    id: 'prod-task',
    name: 'Task Stocky Lokal',
    category: 'Fashion',
    price: 16000,
    normalPrice: 16000,
    discountPercent: 0,
    rating: 4.8,
    city: 'Kota Jakarta',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    stock: 35,
    status: 'Tayang',
    image: './assets/task-stocky.png',
    description: 'Tas harian praktis dengan bahan kanvas kuat.'
  }
];

export const INITIAL_USER = {
  username: 'griselda_maha',
  email: 'grisel@gmail.com',
  storeName: 'Grisel Sukses',
  address: 'Jln. Dahlan Raya',
  activeRole: 'Buyer',
  walletBalance: 100000
};

export const INITIAL_CART = [
  { productId: 'prod-honey', qty: 2, selected: true },
  { productId: 'prod-emina', qty: 1, selected: true },
  { productId: 'prod-kecap', qty: 2, selected: true }
];

export const INITIAL_WISHLIST = ['prod-emina', 'prod-honey', 'prod-kevin', 'prod-philips'];

export const INITIAL_ORDERS = [
  {
    id: '#MM-2041',
    date: '12 Des 2026',
    buyer: 'griselda_maha',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    pickupAddress: 'Eli Sehat Bugar, Jakarta Timur',
    dropoffAddress: 'Jln. Dahlan Raya, Kota Jakarta',
    itemsSummary: 'Raw Honey Multiflora (2 pcs)',
    image: './assets/raw-honey.png',
    total: 32000,
    shippingFee: 12000,
    status: 'Dikirim',
    driver: 'driver_jakarta01',
    slaMinutes: 18,
    slaStatus: 'Sesuai SLA',
    step: 3
  },
  {
    id: '#MM-2039',
    date: '08 Des 2026',
    buyer: 'griselda_maha',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    pickupAddress: 'Eli Sehat Bugar, Jakarta Timur',
    dropoffAddress: 'Jln. Dahlan Raya, Kota Jakarta',
    itemsSummary: 'Raw Honey Multiflora (3 pcs)',
    image: './assets/raw-honey.png',
    total: 48000,
    shippingFee: 12000,
    status: 'Diproses',
    driver: 'Belum ditugaskan',
    slaMinutes: 12,
    slaStatus: 'Sesuai SLA',
    step: 2
  },
  {
    id: '#MM-2038',
    date: '11 Des 2026',
    buyer: 'Pembeli Jakarta',
    storeId: 'store-eli',
    storeName: 'Eli Sehat Bugar',
    pickupAddress: 'Eli Sehat Bugar, Jakarta Timur',
    dropoffAddress: 'Kota Jakarta',
    itemsSummary: 'Raw Honey Multiflora (1 pcs)',
    image: './assets/raw-honey.png',
    total: 16000,
    shippingFee: 10000,
    status: 'Siap Dijemput',
    driver: 'Menunggu Konfirmasi',
    slaMinutes: 38,
    slaStatus: 'Mendekati Batas',
    step: 2
  },
  {
    id: '#MM-2035',
    date: '10 Des 2026',
    buyer: 'griselda_maha',
    storeId: 'store-sembako',
    storeName: 'Toko Sembako Jaya',
    pickupAddress: 'Toko Sembako Jaya, Kota Jakarta',
    dropoffAddress: 'Jln. Dahlan Raya, Kota Jakarta',
    itemsSummary: 'Kecap Bango 685G x 6 (6 pcs)',
    image: './assets/kecap-bango.png',
    total: 96000,
    shippingFee: 12000,
    status: 'Selesai',
    driver: 'driver_jakarta01',
    slaMinutes: 26,
    slaStatus: 'Tepat Waktu',
    step: 4
  }
];

export const INITIAL_AVAILABLE_JOBS = [
  {
    id: '#MM-2044',
    priority: 'Prioritas Cepat',
    fee: 14000,
    pickup: 'Eli Sehat Bugar, Jakarta Timur',
    dropoff: 'Jln. Dahlan Raya, Kota Jakarta',
    itemsSummary: 'Raw Honey Multiflora (2 pcs), Emina Sun Battle Bright (1 pcs)',
    distance: '4,2 km'
  },
  {
    id: '#MM-2043',
    priority: 'Siap Dijemput',
    fee: 10000,
    pickup: 'Toko Sembako Jaya, Kota Jakarta',
    dropoff: 'Jln. Dahlan Raya, Kota Jakarta',
    itemsSummary: 'Kecap Bango 685G x 6 (2 pcs)',
    distance: '2,8 km'
  },
  {
    id: '#MM-2042',
    priority: 'Siap Dijemput',
    fee: 12000,
    pickup: 'Eli Sehat Bugar, Jakarta Timur',
    dropoff: 'Kota Jakarta',
    itemsSummary: 'Presto Baja Tahan Karat (2 pcs)',
    distance: '3,6 km'
  }
];

export const INITIAL_LEDGER = [
  { id: 'led-1', desc: 'Pembayaran Pesanan #MM-2041 (Eli Sehat Bugar)', date: '12 Des 2026', type: 'Keluar', amount: 32000 },
  { id: 'led-2', desc: 'Pembayaran Pesanan #MM-2035 (Toko Sembako Jaya)', date: '10 Des 2026', type: 'Keluar', amount: 96000 },
  { id: 'led-3', desc: 'Pembayaran Pesanan #MM-2039 (Eli Sehat Bugar)', date: '08 Des 2026', type: 'Keluar', amount: 48000 },
  { id: 'led-4', desc: 'Top Up Saldo via Virtual Account', date: '07 Des 2026', type: 'Masuk', amount: 276000 }
];

export const INITIAL_STORES = [
  {
    id: 'store-eli',
    name: 'Eli Sehat Bugar',
    description: 'Menjual Buah dan Sayuran Segar',
    address: 'Jakarta Timur',
    owner: 'eli_sehatbugar',
    status: 'Terverifikasi'
  },
  {
    id: 'store-sembako',
    name: 'Toko Sembako Jaya',
    description: 'Kebutuhan pokok dan perlengkapan rumah',
    address: 'Kota Jakarta',
    owner: 'sembako_jaya',
    status: 'Terverifikasi'
  },
  {
    id: 'store-grisel',
    name: 'Grisel Sukses',
    description: 'Produk pilihan harian',
    address: 'Jln. Dahlan Raya',
    owner: 'griselda_maha',
    status: 'Menunggu Verifikasi'
  }
];

export const INITIAL_USERS = [
  { id: 'u-1', username: 'griselda_maha', email: 'grisel@gmail.com', role: 'Buyer', location: 'Jln. Dahlan Raya', active: true },
  { id: 'u-2', username: 'eli_sehatbugar', email: 'eli@mamart.id', role: 'Seller', location: 'Jakarta Timur', active: true },
  { id: 'u-3', username: 'driver_jakarta01', email: 'driver@mamart.id', role: 'Driver', location: 'Kota Jakarta', active: true },
  { id: 'u-4', username: 'admin_operasional', email: 'admin@mamart.id', role: 'Admin', location: 'Kota Jakarta', active: true }
];

export const INITIAL_VOUCHERS = [
  { code: 'HEMAT10K', discount: 10000, minSpend: 50000, expiry: '31 Des 2026', active: true, summary: 'Potongan Rp 10.000  |  Min. belanja Rp 50.000  |  Berlaku s.d. 31 Des 2026' },
  { code: 'ONGKIRGRATIS', discount: 12000, minSpend: 30000, expiry: '31 Des 2026', active: true, summary: 'Gratis ongkir s.d. Rp 12.000  |  Min. belanja Rp 30.000  |  Berlaku s.d. 31 Des 2026' },
  { code: 'PROMO1111', discount: 25000, minSpend: 50000, expiry: '12 Nov 2026', active: false, summary: 'Diskon 50% maks. Rp 25.000  |  Periode promo 11.11 selesai' }
];

export function formatRupiah(num) {
  return 'Rp ' + Number(num || 0).toLocaleString('id-ID') + ',00';
}

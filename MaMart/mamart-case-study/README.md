# MaMart Case Study Showcase

Halaman showcase studi kasus MaMart (UI/UX Design + Frontend Engineering) siap pakai untuk web portofolio Anda.

## Isi Folder

- `index.html` - Struktur lengkap studi kasus 7 bagian (Hero Showcase, Konteks, Peta Sistem 4 Peran, Iterasi Desain, Design System, Live Sandbox, Verifikasi & Refleksi).
- `styles.css` - Styling editorial responsif (desktop dan mobile `375px`) dengan kontras WCAG AA dan dukungan `prefers-reduced-motion`.
- `case-study.js` - Interaksi tab layar Figma, peta alur 4 tahap, perbandingan navigasi Before/After, serta Click-to-Launch iframe sandbox + switcher Desktop/Mobile `375px`.
- `assets/` - Tangkapan layar Figma (`screen-homepage.png`, `screen-seller.png`, `screen-driver.png`, `screen-admin.png`, `screen-checkout.png`), logo, dan ikon peran.

## Cara Menghubungkan ke URL Publik Saat Deploy

Buka baris teratas `case-study.js` dan ubah nilai `LIVE_DEMO_URL` ke URL publik tempat `mamart-prototype` Anda di-deploy (misalnya di Vercel atau Netlify):

```js
const LIVE_DEMO_URL = 'https://mamart-demo-anda.vercel.app/';
```

Setelah diunggah bersama folder `assets/`, halaman ini langsung berjalan sebagai halaman statis tanpa perlu proses build.

# Matto Kitchen — 3D game portfolio

Portofolio interaktif untuk **Matto Kitchen**, cozy cooking sim bertema Jepang dengan koki rubah dan pelanggan kelinci bergaya boneka berbulu. Aset dibuat secara prosedural di Blender (Python), dirender di Cycles, lalu dibuat versi ringan untuk Three.js lewat glTF, dengan alur kerja AI-assisted.

## Isi
- `index.html`: seluruh halaman (HTML, CSS, JS dalam satu file)
- `models/`: model glTF (`.json`, buffer tertanam) untuk koki, Mimi, gerobak yatai, dan 4 hidangan
- `img/`: render Cycles dan atlas tekstur (`.webp`)

## Menjalankan secara lokal
Model dimuat lewat `fetch`, jadi halaman harus dibuka lewat server, bukan dengan klik ganda file:

```
python -m http.server 8000
```

Lalu buka http://localhost:8000

## GitHub Pages
Push isi folder ini ke repo, lalu aktifkan **Settings → Pages → Deploy from a branch** (branch `main`, folder `/root`).

## Tech
Blender 5.3 · Cycles · Python bmesh · glTF · Three.js r128 (CDN) · Web Audio

# Buku Data Ketenagakerjaan Provinsi Lampung

Aplikasi web statis berbasis **React + Vite** untuk menyajikan informasi, grafik, peta interaktif, dan tabel data ketenagakerjaan Provinsi Lampung (kompilasi Dinas Tenaga Kerja Provinsi Lampung) tahun 2022 - 2024.

Sumber : BUKU TENAGA KERJA PROVINSI LAMPUNG 2025

## Teknologi yang Digunakan

- **Frontend:** React 19, Vite 5, Tailwind CSS v4
- **Visualisasi Data:** Chart.js (`react-chartjs-2`), Leaflet (`react-leaflet`)
- **Ikon:** `react-icons`
- **Kualitas Kode & Testing:** ESLint, Vitest, React Testing Library (`jsdom`)
- **CI:** GitHub Actions (`.github/workflows/ci.yml`)

## Fitur Utama

- **Navigasi Terstruktur:** Menu bab dan sub-bab dimuat dinamis dari `public/data/navigation.json`.
- **Grafik & Stat Card:** Visualisasi bar, line, pie, doughnut, dan radar yang responsif di desktop maupun mobile.
- **Peta Interaktif Lampung:** Peta choropleth per kabupaten/kota menggunakan data GeoJSON (`public/data/Kabupaten-Kota (Provinsi Lampung).geojson`).
- **Ekspor ke PDF:** Menggunakan dialog cetak browser (`window.print()`) dengan tata letak `@media print` A4 *landscape* agar tabel lebar dan panjang tercetak utuh multi-halaman.

## Struktur Proyek

```text
├── .github/workflows/
│   └── ci.yml              # Pipeline CI (lint, test, build)
├── public/
│   └── data/               # Data JSON statis & GeoJSON Provinsi Lampung
├── src/
│   ├── components/         # Sidebar, ContentPanel, ChartPage, LampungMap, DataTable, StatCard
│   ├── data/               # Konfigurasi peta & grafik per kategori
│   ├── hooks/              # Custom hook useFetchJson
│   ├── pages/              # Halaman pengantar (Kata Pengantar, Visi Misi, Tujuan & Sasaran)
│   ├── test/               # Unit/component test & validasi integritas JSON
│   ├── utils/              # Registrasi Chart.js
│   ├── App.jsx
│   ├── index.css           # Tailwind CSS & aturan @media print
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

## Menjalankan Secara Lokal

Pastikan Node.js (disarankan v20+) sudah terpasang:

```bash
# Instal dependensi
npm install

# Jalankan server development
npm run dev

# Build produksi (output ke folder dist/)
npm run build

# Pratinjau hasil build produksi
npm run preview
```

## Lint & Testing

```bash
# Cek kualitas kode dengan ESLint
npm run lint

# Jalankan test (validasi JSON & komponen UI)
npm test
```

## Deploy (Vercel / Static Hosting)

Proyek ini adalah *static site* murni tanpa backend:

- **Framework Preset:** Vite
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

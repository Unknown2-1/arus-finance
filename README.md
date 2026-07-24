# Arus Finance

![Arus Finance dashboard preview](docs/preview.jpg)

Dashboard keuangan pribadi yang terasa seperti ruang kerja kecil—hangat, editorial, dan tenang—untuk memahami arus kas, mengatur anggaran, mencatat transaksi, dan memantau target finansial dalam satu tempat.

> Dibangun sebagai portfolio-ready frontend project dengan visual language warm editorial: canvas seperti kertas, sidebar charcoal, aksen acid-lime, detail mono, dan layout yang sengaja tidak terasa seperti template dashboard AI.

## Product Tour

| Transaksi | Anggaran |
| --- | --- |
| ![Daftar transaksi Arus Finance](docs/transactions.jpg) | ![Anggaran Arus Finance](docs/budgets.jpg) |

| Target Keuangan | Dark Mode |
| --- | --- |
| ![Target keuangan Arus Finance](docs/goals.jpg) | ![Dark mode Arus Finance](docs/dark-mode.jpg) |

## Live Demo

[Buka Arus Finance](https://arus-finance.spork-uplift-9b175am.chatgpt.site)

Seluruh fitur utama dapat digunakan tanpa akun atau API key.

## Fitur

- Ringkasan saldo, pemasukan, pengeluaran, dan tabungan
- Visualisasi arus kas enam bulan
- Monitoring anggaran per kategori
- Daftar transaksi dengan pencarian real-time
- Form penambahan transaksi dengan penyimpanan lokal
- Ekspor data transaksi ke CSV
- Target finansial dengan indikator progres
- Dark mode yang tersimpan di perangkat
- Navigasi desktop dan mobile yang responsif
- Warm editorial / indie-product visual system
- Empty state, toast notification, dan keyboard-friendly controls

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- CSS custom properties
- Browser Local Storage
- Cloudflare-compatible deployment

## Menjalankan Secara Lokal

Pastikan Node.js 22 atau versi yang lebih baru sudah tersedia.

```bash
git clone https://github.com/USERNAME/arus-finance.git
cd arus-finance
npm install
npm run dev
```

Buka alamat yang muncul di terminal (biasanya `http://localhost:5173`) di browser.

## Perintah Tersedia

```bash
npm run dev      # Development server
npm run build    # Production build
npm run lint     # Static analysis
npm run test     # Build dan smoke test
```

## Struktur Project

```text
arus-finance/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── docs/
│   ├── preview.jpg
│   ├── transactions.jpg
│   ├── budgets.jpg
│   ├── goals.jpg
│   └── dark-mode.jpg
├── public/
├── tests/
├── LICENSE
├── package.json
└── README.md
```

## Keputusan Produk

Arus menggunakan bahasa Indonesia, nominal rupiah, data yang realistis, dan alur tanpa login agar reviewer dapat memahami keseluruhan produk dalam waktu singkat. Data transaksi tambahan serta preferensi tema disimpan di browser, sehingga demo tetap terasa hidup tanpa membutuhkan backend.

## Roadmap

- [ ] Integrasi database
- [ ] Autentikasi pengguna
- [ ] Recurring transactions
- [ ] Import statement bank
- [ ] Analitik kategori lebih detail
- [ ] Progressive Web App

## Lisensi

Project ini tersedia di bawah [MIT License](LICENSE). Dibuat dan dipelihara oleh Danish.

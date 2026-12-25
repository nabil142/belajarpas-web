# BelajarPas Web — Next.js (Landing Page & Kuis Gaya Belajar)

Implementasi web **BelajarPas** (PRD A: Aplikasi Kuis + PRD B: Landing Page) menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan mode **static export** (`output: 'export'`).

> Untuk aplikasi **mobile** (Android/iOS) berbasis **Flutter + Riverpod + Clean Architecture + Dio**, lihat folder saudara `d:\magang\belajarpas`.

## Fitur Utama
- **Landing Page (`/`)**: 9 bagian sesuai PRD B3 (Hero + mockup hasil, Masalah, Manfaat, Cara Kerja, Tiga Gaya Belajar, Kepercayaan, FAQ, CTA Penutup, Footer + modal Kebijakan Privasi) dan **sticky CTA bawah layar khusus HP** yang muncul setelah melewati Hero dan sembunyi saat CTA penutup terlihat.
- **Aplikasi Kuis (`/kuis`)**:
  - `useReducer` state machine: `intro → soal (1..8) → formulir → hasil`
  - Opsi jawaban diacak di sisi klien per percobaan (FR-03)
  - Progress bar 12,5% per soal, jeda lanjut otomatis 300 ms, tombol **Kembali** dengan jawaban lama tersorot
  - Formulir nama & email dummy + centang persetujuan dengan validasi on-blur, Enter submit, dan pesan galat `aria-live="polite"`
  - Fungsi murni `hitungHasil()` di `src/lib/hitungHasil.ts` (diuji dengan Vitest)
  - Halaman Hasil: sapaan nama, badge gaya dominan, grafik batang V/A/K, deskripsi, 4 tips, gaya kedua opsional (selisih skor ≤ 1), catatan kaki refleksi diri, **Bagikan ke WhatsApp** (UTM WhatsApp), **Ulangi Kuis**, tautan ke beranda
- **Tracking & UTM**:
  - Meta Pixel (`src/lib/pixel.ts`) dikontrol lewat `NEXT_PUBLIC_META_PIXEL_ID` (aman no-op jika kosong; `Lead` dan `CompleteRegistration` deduplikasi 1× per sesi)
  - **FR-14**: Nama dan email tidak pernah dikirim ke server mana pun maupun ke Meta Pixel
  - Penerusan `utm_*` dari `/` ke `/kuis` lewat `sessionStorage` (`src/lib/utm.ts`)
- **Static Data Endpoint**: `/data/quiz_data.json` ikut disediakan di `public/data/quiz_data.json` agar dapat dikonsumsi juga oleh aplikasi Flutter (via `DioClient`).

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Pengujian, Lint & Build Static Export
```bash
npm run test
npm run lint
npm run build
```
Output static export dihasilkan di folder `out/`.

## Deploy (Vercel / Netlify)
- Hubungkan repo ke **Vercel** atau **Netlify** (paket gratis).
- Opsional: tambahkan environment variable `NEXT_PUBLIC_META_PIXEL_ID` dan `NEXT_PUBLIC_SITE_URL` di pengaturan hosting.

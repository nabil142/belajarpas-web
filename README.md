# BelajarPas Landing Page — Next.js (PRD B)

Landing page **BelajarPas** menggunakan **Next.js 15 (App Router)**, **TypeScript**, dan **Tailwind CSS** dengan mode **static export** (`output: 'export'`).

Semua tombol CTA (**Download Aplikasi Gratis**) langsung mengunduh file **`BelajarPas.apk`** (`public/downloads/belajarpas.apk`), yaitu hasil build rilis aplikasi mobile **Flutter** (`d:\magang\belajarpas`, Riverpod + Clean Architecture + Dio Client — tanpa login, tanpa backend/database).

## Fitur Utama
- 9 bagian lengkap sesuai PRD B3 (Hero + mockup hasil kuis, Masalah, Manfaat, Cara Kerja, Tiga Gaya Belajar, Kepercayaan, FAQ, CTA Penutup, Footer + modal Kebijakan Privasi)
- **Sticky CTA bawah layar khusus HP** (`h-14` / 56 px) yang muncul setelah Hero lewat dan sembunyi saat CTA penutup terlihat
- **Tracking Meta Pixel** (`PageView` & `KlikMulaiKuis` dengan parameter `posisi`: `hero` | `cara_kerja` | `penutup` | `lengket`)
- **UTM Capture**: membaca `utm_*` dari URL dan menyimpannya di `sessionStorage`
- **SEO & Open Graph** siap pratinjau WhatsApp (`public/og-image.png`, 1200×630)

## Environment Variables
| Key | Wajib? | Default / Contoh | Keterangan |
|---|---|---|---|
| `NEXT_PUBLIC_APK_DOWNLOAD_URL` | Opsional | `/downloads/belajarpas.apk` | Override link download APK (mis. GitHub Releases / Google Drive) |
| `NEXT_PUBLIC_SITE_URL` | Opsional | `https://belajarpas-web.vercel.app` | URL publik landing page untuk Open Graph |
| `NEXT_PUBLIC_META_PIXEL_ID` | Opsional | `123456789012345` | ID Meta Pixel (no-op jika kosong) |

## Menjalankan & Pengujian
```bash
npm install
npm run dev
npm run test
npm run lint
npm run build
```

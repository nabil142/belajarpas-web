import type { Metadata } from 'next';
import { MetaPixelScript } from '@/components/MetaPixelScript';
import './globals.css';

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.contoh-belajarpas.id'
).replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'BelajarPas — Kuis Gaya Belajar Gratis (±2 Menit)',
  description:
    'Kenali gaya belajarmu (visual, auditori, atau kinestetik) lewat 8 soal singkat. Gratis, ±2 menit, tanpa daftar akun, langsung dapat 4 tips praktis.',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: '/',
    siteName: 'BelajarPas',
    title: 'BelajarPas — Kuis Gaya Belajar Gratis (±2 Menit)',
    description:
      'Belajar lama tapi nggak nempel? Cek gaya belajarmu (Visual, Auditori, Kinestetik) lewat 8 soal singkat + 4 tips praktis.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'BelajarPas — Kenali Gaya Belajarmu dalam 2 Menit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BelajarPas — Kuis Gaya Belajar Gratis (±2 Menit)',
    description:
      'Kenali gaya belajarmu (visual, auditori, atau kinestetik) lewat 8 soal singkat. Gratis, ±2 menit.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 overflow-x-hidden">
        <MetaPixelScript />
        {children}
      </body>
    </html>
  );
}

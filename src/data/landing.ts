export type GayaBelajar = 'visual' | 'auditori' | 'kinestetik';

export interface LangkahLanding {
  nomor: number;
  judul: string;
  deskripsi: string;
}

export interface RingkasanGaya {
  gaya: GayaBelajar;
  label: string;
  ringkasan: string;
}

export interface ItemFaq {
  pertanyaan: string;
  jawaban: string;
}

export const KONTEN_LANDING = {
  hero: {
    judul: 'Belajar lama tapi nggak nempel? Mungkin caranya yang belum pas.',
    subjudul:
      'Kenali gaya belajarmu (visual, auditori, atau kinestetik) lewat 8 soal singkat. Gratis, ±2 menit, langsung dapat tips.',
    cta: 'Download Aplikasi Gratis (.apk)',
    catatan: 'Gratis · Tanpa daftar akun · Android (.apk)',
  },
  masalah: {
    judul: 'Pernah ngerasa begini?',
    daftar: [
      'Sudah baca berkali-kali, tetap lupa pas ujian',
      'Ikut cara belajar teman, ternyata nggak cocok',
      'Waktu belajar habis, hasilnya nggak sebanding',
    ],
  },
  manfaat: {
    judul: 'Yang kamu dapat dari BelajarPas',
    daftar: [
      'Kenal cara belajar yang paling cocok',
      'Tips praktis yang bisa dicoba malam ini juga',
      'Belajar lebih hemat waktu',
      'Gratis dan bisa diulang kapan saja',
    ],
  },
  caraKerja: {
    judul: 'Cuma 3 langkah',
    langkah: [
      {
        nomor: 1,
        judul: 'Download & buka aplikasi',
        deskripsi:
          'Install BelajarPas (.apk) di HP Android, lalu jawab 8 soal ringan.',
      },
      {
        nomor: 2,
        judul: 'Isi nama dan email',
        deskripsi: 'Cukup data contoh saja—tidak disimpan di server mana pun.',
      },
      {
        nomor: 3,
        judul: 'Lihat hasil dan tips buatmu',
        deskripsi: 'Langsung dapat gaya belajar dominan, grafik skor, dan 4 tips.',
      },
    ] satisfies LangkahLanding[],
    cta: 'Download Aplikasi Gratis (.apk)',
  },
  tigaGaya: {
    judul: 'Tiga gaya belajar',
    daftar: [
      {
        gaya: 'visual',
        label: 'Visual',
        ringkasan: 'Belajar lewat gambar dan warna',
      },
      {
        gaya: 'auditori',
        label: 'Auditori',
        ringkasan: 'Belajar lewat suara dan diskusi',
      },
      {
        gaya: 'kinestetik',
        label: 'Kinestetik',
        ringkasan: 'Belajar lewat gerak dan praktik',
      },
    ] satisfies RingkasanGaya[],
    penutup: 'Kamu yang mana? Cari tahu di kuisnya.',
  },
  kepercayaan: [
    'Disusun dari model gaya belajar VAK',
    '8 soal, ±2 menit',
    'Nama dan email tidak disimpan',
  ],
  faq: [
    {
      pertanyaan: 'Gratis?',
      jawaban:
        'Ya, aplikasi kuis BelajarPas sepenuhnya gratis tanpa biaya atau pendaftaran akun.',
    },
    {
      pertanyaan: 'Berapa lama?',
      jawaban: 'Cuma ±2 menit untuk menjawab 8 soal pilihan ganda singkat.',
    },
    {
      pertanyaan: 'Dataku disimpan?',
      jawaban:
        'Tidak, isian nama dan email hanya contoh di perangkatmu dan tidak dikirim ke server.',
    },
    {
      pertanyaan: 'Hasilnya pasti benar?',
      jawaban:
        'Ini gambaran awal untuk refleksi diri, bukan tes psikologi. Kebanyakan orang memakai campuran ketiga gaya.',
    },
    {
      pertanyaan: 'Boleh diulang?',
      jawaban: 'Boleh banget! Kamu bisa menekan tombol “Ulangi Kuis” kapan saja.',
    },
  ] satisfies ItemFaq[],
  penutup: {
    judul: 'Siap kenal cara belajarmu?',
    cta: 'Download BelajarPas Sekarang',
  },
  footer: {
    label: 'BelajarPas · produk fiktif untuk tes praktik',
    email: 'halo@contoh-belajarpas.id',
  },
} as const;

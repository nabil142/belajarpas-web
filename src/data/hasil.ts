import type { GayaBelajar } from '@/data/soal';

export interface ProfilGaya {
  gaya: GayaBelajar;
  label: string;
  tagline: string;
  deskripsi: string;
  tips: string[];
}

export const LABEL_GAYA: Record<GayaBelajar, string> = {
  visual: 'Visual',
  auditori: 'Auditori',
  kinestetik: 'Kinestetik',
};

export const PROFIL_HASIL: Record<GayaBelajar, ProfilGaya> = {
  visual: {
    gaya: 'visual',
    label: 'Visual',
    tagline: 'Kamu paling mudah belajar lewat apa yang kamu lihat.',
    deskripsi:
      'Kamu cepat menangkap materi yang punya gambar, warna, dan susunan rapi.',
    tips: [
      'Ubah catatan panjang jadi mind map atau tabel ringkas.',
      'Pakai 2–3 warna stabilo dengan arti tetap, misalnya kuning untuk definisi dan hijau untuk contoh.',
      'Saat menonton video materi, jeda tiap beberapa menit dan gambar ulang poin pentingnya.',
      'Tempel ringkasan rumus di tempat yang sering kamu lihat.',
    ],
  },
  auditori: {
    gaya: 'auditori',
    label: 'Auditori',
    tagline: 'Kamu paling mudah belajar lewat apa yang kamu dengar.',
    deskripsi: 'Kamu cepat paham lewat penjelasan lisan, diskusi, dan irama.',
    tips: [
      'Jelaskan ulang materi dengan suaramu sendiri, seolah sedang mengajari teman.',
      'Rekam ringkasan materi di HP, dengarkan lagi saat perjalanan.',
      'Ikut atau bentuk kelompok diskusi kecil sebelum ujian.',
      'Buat jembatan keledai atau lagu pendek untuk hafalan.',
    ],
  },
  kinestetik: {
    gaya: 'kinestetik',
    label: 'Kinestetik',
    tagline: 'Kamu paling mudah belajar lewat gerak dan praktik.',
    deskripsi: 'Kamu cepat paham setelah mencoba langsung.',
    tips: [
      'Belajar dalam sesi pendek, misalnya 25 menit fokus lalu 5 menit bergerak.',
      'Perbanyak latihan soal dan praktik dibanding membaca ulang.',
      'Pakai flashcard fisik yang bisa kamu pegang dan urutkan.',
      'Tulis ulang poin penting dengan tangan, jangan hanya membaca.',
    ],
  },
};

export const CATATAN_KAKI_HASIL =
  'Hasil ini gambaran awal untuk refleksi diri, bukan tes psikologi. Kebanyakan orang memakai campuran ketiga gaya.';

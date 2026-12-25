export type GayaBelajar = 'visual' | 'auditori' | 'kinestetik';

export interface OpsiSoal {
  id: string;
  gaya: GayaBelajar;
  teks: string;
}

export interface SoalKuis {
  nomor: number;
  pertanyaan: string;
  opsi: OpsiSoal[];
}

export const DAFTAR_SOAL: SoalKuis[] = [
  {
    nomor: 1,
    pertanyaan:
      'Waktu guru atau dosen menjelaskan materi baru, kamu paling cepat paham kalau…',
    opsi: [
      {
        id: 'q1_v',
        gaya: 'visual',
        teks: 'Ada gambar, diagram, atau slide yang bisa dilihat',
      },
      {
        id: 'q1_a',
        gaya: 'auditori',
        teks: 'Penjelasannya jelas dan bisa langsung tanya-jawab',
      },
      {
        id: 'q1_k',
        gaya: 'kinestetik',
        teks: 'Langsung dicontohkan, lalu kamu coba sendiri',
      },
    ],
  },
  {
    nomor: 2,
    pertanyaan: 'Menjelang ujian, cara belajarmu biasanya…',
    opsi: [
      {
        id: 'q2_v',
        gaya: 'visual',
        teks: 'Bikin catatan berwarna, mind map, atau stabilo',
      },
      {
        id: 'q2_a',
        gaya: 'auditori',
        teks: 'Baca materi dengan suara keras atau dengar rekaman penjelasan',
      },
      {
        id: 'q2_k',
        gaya: 'kinestetik',
        teks: 'Kerjakan banyak latihan soal sambil sesekali bergerak',
      },
    ],
  },
  {
    nomor: 3,
    pertanyaan: 'Kalau harus menghafal rumus atau istilah, kamu…',
    opsi: [
      {
        id: 'q3_v',
        gaya: 'visual',
        teks: 'Membayangkan bentuk tulisannya di kepala',
      },
      {
        id: 'q3_a',
        gaya: 'auditori',
        teks: 'Mengucapkannya berulang atau bikin jembatan keledai berirama',
      },
      {
        id: 'q3_k',
        gaya: 'kinestetik',
        teks: 'Menuliskannya berkali-kali sampai hafal',
      },
    ],
  },
  {
    nomor: 4,
    pertanyaan: 'Kamu baru beli barang yang harus dirakit. Langkah pertamamu…',
    opsi: [
      {
        id: 'q4_v',
        gaya: 'visual',
        teks: 'Lihat gambar panduan langkah demi langkah',
      },
      {
        id: 'q4_a',
        gaya: 'auditori',
        teks: 'Minta orang lain menjelaskan caranya',
      },
      {
        id: 'q4_k',
        gaya: 'kinestetik',
        teks: 'Langsung coba rakit, sambil cari tahu sendiri',
      },
    ],
  },
  {
    nomor: 5,
    pertanyaan: 'Saat kelas mulai membosankan, kamu cenderung…',
    opsi: [
      {
        id: 'q5_v',
        gaya: 'visual',
        teks: 'Mencorat-coret buku atau memperhatikan sekeliling',
      },
      {
        id: 'q5_a',
        gaya: 'auditori',
        teks: 'Mengobrol pelan atau bersenandung dalam hati',
      },
      {
        id: 'q5_k',
        gaya: 'kinestetik',
        teks: 'Menggerakkan kaki atau memainkan pulpen',
      },
    ],
  },
  {
    nomor: 6,
    pertanyaan: 'Pergi ke tempat yang belum pernah kamu datangi, kamu lebih suka…',
    opsi: [
      {
        id: 'q6_v',
        gaya: 'visual',
        teks: 'Melihat peta atau rute di layar',
      },
      {
        id: 'q6_a',
        gaya: 'auditori',
        teks: 'Mendengar arahan suara atau bertanya ke orang',
      },
      {
        id: 'q6_k',
        gaya: 'kinestetik',
        teks: 'Jalan saja dulu, nanti juga hafal jalannya',
      },
    ],
  },
  {
    nomor: 7,
    pertanyaan: 'Tugas kelompok yang paling kamu nikmati…',
    opsi: [
      {
        id: 'q7_v',
        gaya: 'visual',
        teks: 'Mendesain poster, infografis, atau slide',
      },
      {
        id: 'q7_a',
        gaya: 'auditori',
        teks: 'Diskusi dan presentasi lisan',
      },
      {
        id: 'q7_k',
        gaya: 'kinestetik',
        teks: 'Praktikum, simulasi, atau bermain peran',
      },
    ],
  },
  {
    nomor: 8,
    pertanyaan: 'Mengingat liburan terakhir, yang paling terbayang…',
    opsi: [
      {
        id: 'q8_v',
        gaya: 'visual',
        teks: 'Pemandangan dan warna-warnanya',
      },
      {
        id: 'q8_a',
        gaya: 'auditori',
        teks: 'Suara, obrolan, atau lagu yang diputar',
      },
      {
        id: 'q8_k',
        gaya: 'kinestetik',
        teks: 'Kegiatan yang kamu lakukan dan rasanya',
      },
    ],
  },
];

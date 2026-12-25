import type { GayaBelajar } from '@/data/soal';

export interface HasilKuis {
  dominan: GayaBelajar;
  kedua: GayaBelajar | null;
  skor: Record<GayaBelajar, number>;
}

const URUTAN_CADANGAN: GayaBelajar[] = ['visual', 'auditori', 'kinestetik'];

/**
 * Fungsi murni penilaian VAK sesuai PRD A8.
 *
 * Aturan:
 * 1. Setiap jawaban menambah 1 poin ke gayanya (total selalu 8).
 * 2. Gaya dominan = poin terbanyak.
 * 3. Seri diputus berurutan: soal 2 (index 1) -> soal 1 (index 0) -> soal 7 (index 6) -> V -> A -> K.
 * 4. Gaya kedua ditampilkan bila selisih poin dari gaya dominan <= 1 (termasuk seri).
 */
export function hitungHasil(jawaban: GayaBelajar[]): HasilKuis {
  if (jawaban.length !== 8) {
    throw new Error(`Jumlah jawaban harus tepat 8 soal, diterima ${jawaban.length}.`);
  }

  const skor: Record<GayaBelajar, number> = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  for (const gaya of jawaban) {
    skor[gaya] += 1;
  }

  const prioritasSeri: GayaBelajar[] = [
    jawaban[1],
    jawaban[0],
    jawaban[6],
    ...URUTAN_CADANGAN,
  ];

  const peringkatSeri = (gaya: GayaBelajar): number => prioritasSeri.indexOf(gaya);

  const terurut = [...URUTAN_CADANGAN].sort((a, b) => {
    const selisihSkor = skor[b] - skor[a];
    if (selisihSkor !== 0) return selisihSkor;
    return peringkatSeri(a) - peringkatSeri(b);
  });

  const dominan = terurut[0];
  const urutanKedua = terurut[1];
  const kedua = skor[dominan] - skor[urutanKedua] <= 1 ? urutanKedua : null;

  return {
    dominan,
    kedua,
    skor,
  };
}

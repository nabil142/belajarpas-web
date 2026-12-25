const NAMA_REGEX = /^[a-zA-ZÀ-ÿ\s.'-]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalisasiNama(raw: string): string {
  return raw.trim();
}

export function normalisasiEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validasiNama(raw: string): string | null {
  const nilai = normalisasiNama(raw);
  if (nilai.length < 2) {
    return 'Nama minimal 2 huruf ya.';
  }
  if (nilai.length > 40 || !NAMA_REGEX.test(nilai)) {
    return 'Nama maksimal 40 karakter (huruf, spasi, titik, apostrof, tanda hubung).';
  }
  return null;
}

export function validasiEmail(raw: string): string | null {
  const nilai = normalisasiEmail(raw);
  if (nilai.length === 0 || nilai.length > 100 || !EMAIL_REGEX.test(nilai)) {
    return 'Format email belum benar, contoh: nama@email.com';
  }
  return null;
}

export function validasiPersetujuan(setuju: boolean): string | null {
  return setuju ? null : 'Centang dulu persetujuannya.';
}

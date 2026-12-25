import { describe, expect, it } from 'vitest';
import {
  normalisasiEmail,
  normalisasiNama,
  validasiEmail,
  validasiNama,
  validasiPersetujuan,
} from '@/lib/validasi';

describe('validasi (PRD A10)', () => {
  it('validates nama correctly', () => {
    expect(validasiNama('')).toBe('Nama minimal 2 huruf ya.');
    expect(validasiNama('A')).toBe('Nama minimal 2 huruf ya.');
    expect(validasiNama("  Nabil O'Neil-S.  ")).toBeNull();
    expect(normalisasiNama('  Raka  ')).toBe('Raka');
    expect(validasiNama('Raka123')).not.toBeNull();
    expect(validasiNama('A'.repeat(41))).not.toBeNull();
  });

  it('validates email correctly', () => {
    expect(validasiEmail('nabil@')).toBe(
      'Format email belum benar, contoh: nama@email.com',
    );
    expect(validasiEmail('')).toBe(
      'Format email belum benar, contoh: nama@email.com',
    );
    expect(validasiEmail('  Nabil@Email.COM ')).toBeNull();
    expect(normalisasiEmail('  Nabil@Email.COM ')).toBe('nabil@email.com');
  });

  it('validates consent checkbox', () => {
    expect(validasiPersetujuan(false)).toBe('Centang dulu persetujuannya.');
    expect(validasiPersetujuan(true)).toBeNull();
  });
});

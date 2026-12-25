import { describe, expect, it } from 'vitest';
import { hitungHasil } from '@/lib/hitungHasil';

describe('hitungHasil (PRD A8)', () => {
  it('all visual returns Visual 8/0/0 with no secondary', () => {
    const res = hitungHasil([
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
    ]);
    expect(res).toEqual({
      dominan: 'visual',
      kedua: null,
      skor: { visual: 8, auditori: 0, kinestetik: 0 },
    });
  });

  it('PRD example 1: 5 V, 2 A, 1 K -> Visual, no secondary', () => {
    const res = hitungHasil([
      'visual',
      'visual',
      'visual',
      'visual',
      'visual',
      'auditori',
      'auditori',
      'kinestetik',
    ]);
    expect(res.dominan).toBe('visual');
    expect(res.kedua).toBeNull();
    expect(res.skor).toEqual({ visual: 5, auditori: 2, kinestetik: 1 });
  });

  it('PRD example 2: 3 V, 3 A, 2 K with Q2 = A -> Auditori, secondary Visual', () => {
    const res = hitungHasil([
      'visual',
      'auditori',
      'visual',
      'auditori',
      'visual',
      'auditori',
      'kinestetik',
      'kinestetik',
    ]);
    expect(res.dominan).toBe('auditori');
    expect(res.kedua).toBe('visual');
    expect(res.skor).toEqual({ visual: 3, auditori: 3, kinestetik: 2 });
  });

  it('PRD example 3: 2 V, 3 A, 3 K with Q2 = V, Q1 = K -> Kinestetik, secondary Auditori', () => {
    const res = hitungHasil([
      'kinestetik',
      'visual',
      'auditori',
      'auditori',
      'auditori',
      'kinestetik',
      'kinestetik',
      'visual',
    ]);
    expect(res.dominan).toBe('kinestetik');
    expect(res.kedua).toBe('auditori');
    expect(res.skor).toEqual({ visual: 2, auditori: 3, kinestetik: 3 });
  });

  it('PRD example 4: 4 V, 3 A, 1 K -> Visual, secondary Auditori', () => {
    const res = hitungHasil([
      'visual',
      'visual',
      'visual',
      'visual',
      'auditori',
      'auditori',
      'auditori',
      'kinestetik',
    ]);
    expect(res.dominan).toBe('visual');
    expect(res.kedua).toBe('auditori');
    expect(res.skor).toEqual({ visual: 4, auditori: 3, kinestetik: 1 });
  });

  it('Q7 resolves tie when Q2 and Q1 are not tied styles', () => {
    const res = hitungHasil([
      'visual',
      'visual',
      'auditori',
      'auditori',
      'auditori',
      'kinestetik',
      'kinestetik',
      'kinestetik',
    ]);
    expect(res.dominan).toBe('kinestetik');
    expect(res.kedua).toBe('auditori');
  });

  it('throws when answer length is not 8', () => {
    expect(() => hitungHasil(['visual', 'auditori'])).toThrow();
  });
});

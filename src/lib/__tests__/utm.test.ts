import { describe, expect, it } from 'vitest';
import {
  buildQuizHref,
  buildWhatsAppShareText,
  buildWhatsAppShareUrl,
  captureUtmFromWindow,
  extractUtmParams,
} from '@/lib/utm';

class MemoryStorage implements Storage {
  private map = new Map<string, string>();
  get length(): number {
    return this.map.size;
  }
  clear(): void {
    this.map.clear();
  }
  getItem(key: string): string | null {
    return this.map.get(key) ?? null;
  }
  key(index: number): string | null {
    return Array.from(this.map.keys())[index] ?? null;
  }
  removeItem(key: string): void {
    this.map.delete(key);
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value);
  }
}

describe('utm (FR-11 & FR-13)', () => {
  it('extracts only non-empty utm_* params', () => {
    const res = extractUtmParams(
      '?utm_source=instagram&utm_medium=paid_social&utm_campaign=kuis_gaya_belajar&foo=bar&utm_content=',
    );
    expect(res).toEqual({
      utm_source: 'instagram',
      utm_medium: 'paid_social',
      utm_campaign: 'kuis_gaya_belajar',
    });
  });

  it('persists UTM in sessionStorage and builds /kuis href', () => {
    const storage = new MemoryStorage();
    const captured = captureUtmFromWindow(
      '?utm_source=instagram&utm_medium=paid_social',
      storage,
    );
    expect(buildQuizHref(captured)).toBe(
      '/kuis?utm_source=instagram&utm_medium=paid_social',
    );
    expect(buildQuizHref({})).toBe('/kuis');
  });

  it('builds exact PRD A10 WhatsApp share text and URL', () => {
    const text = buildWhatsAppShareText(
      'Visual',
      'https://www.contoh-belajarpas.id/kuis',
    );
    expect(text).toBe(
      'Aku baru tahu gaya belajarku: Visual! Coba cek punyamu di BelajarPas: https://www.contoh-belajarpas.id/kuis?utm_source=whatsapp&utm_medium=share&utm_campaign=kuis_gaya_belajar',
    );
    const url = buildWhatsAppShareUrl(
      'Visual',
      'https://www.contoh-belajarpas.id/kuis',
    );
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
  });
});

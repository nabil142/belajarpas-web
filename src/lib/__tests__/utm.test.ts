import { describe, expect, it } from 'vitest';
import {
  buildQuizUrl,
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

describe('utm (PRD B6)', () => {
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

  it('persists UTM in sessionStorage and forwards to Flutter quiz URL', () => {
    const storage = new MemoryStorage();
    const captured = captureUtmFromWindow(
      '?utm_source=instagram&utm_medium=paid_social',
      storage,
    );
    expect(buildQuizUrl(captured, 'https://kuis.belajarpas.id/kuis')).toBe(
      'https://kuis.belajarpas.id/kuis?utm_source=instagram&utm_medium=paid_social',
    );
    expect(buildQuizUrl({}, 'https://kuis.belajarpas.id/kuis')).toBe(
      'https://kuis.belajarpas.id/kuis',
    );
  });

  it('preserves existing query params on the quiz base URL', () => {
    expect(
      buildQuizUrl(
        { utm_source: 'whatsapp' },
        'https://kuis.belajarpas.id/kuis?ref=landing',
      ),
    ).toBe('https://kuis.belajarpas.id/kuis?ref=landing&utm_source=whatsapp');
  });
});

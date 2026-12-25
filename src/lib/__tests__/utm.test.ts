import { afterEach, describe, expect, it } from 'vitest';
import {
  DEFAULT_APK_DOWNLOAD_URL,
  buildApkDownloadUrl,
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

describe('utm & APK download URL (PRD B6)', () => {
  const originalEnv = process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL;

  afterEach(() => {
    process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL = originalEnv;
  });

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

  it('persists UTM params in sessionStorage', () => {
    const storage = new MemoryStorage();
    const captured = captureUtmFromWindow(
      '?utm_source=instagram&utm_medium=paid_social',
      storage,
    );
    expect(captured).toEqual({
      utm_source: 'instagram',
      utm_medium: 'paid_social',
    });
  });

  it('defaults APK download URL to bundled /downloads/belajarpas.apk', () => {
    process.env.NEXT_PUBLIC_APK_DOWNLOAD_URL = '';
    expect(buildApkDownloadUrl()).toBe(DEFAULT_APK_DOWNLOAD_URL);
    expect(buildApkDownloadUrl('https://github.com/org/repo/releases/latest/download/app.apk')).toBe(
      'https://github.com/org/repo/releases/latest/download/app.apk',
    );
  });
});

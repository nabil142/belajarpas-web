import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  COMPLETE_REG_SENT_KEY,
  LEAD_SENT_KEY,
  trackCompleteRegistrationOnce,
  trackKlikMulaiKuis,
  trackLeadOnce,
  trackMulaiKuis,
  trackPageView,
  trackViewContent,
} from '@/lib/pixel';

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

describe('pixel (PRD A11 & B6)', () => {
  const originalEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  afterEach(() => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = originalEnv;
    vi.unstubAllGlobals();
  });

  it('safely no-ops when NEXT_PUBLIC_META_PIXEL_ID is empty', () => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = '';
    const fbq = vi.fn();
    vi.stubGlobal('window', { fbq });
    const storage = new MemoryStorage();

    trackPageView();
    trackKlikMulaiKuis('hero');
    trackViewContent();
    trackMulaiKuis();
    expect(trackLeadOnce(storage)).toBe(false);
    expect(trackCompleteRegistrationOnce('visual', storage)).toBe(false);
    expect(fbq).not.toHaveBeenCalled();
  });

  it('sends standard/custom events and deduplicates Lead & CompleteRegistration per session', () => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = '1234567890';
    const fbq = vi.fn();
    vi.stubGlobal('window', { fbq });
    const storage = new MemoryStorage();

    trackKlikMulaiKuis('hero');
    expect(trackLeadOnce(storage)).toBe(true);
    expect(trackLeadOnce(storage)).toBe(false);
    expect(storage.getItem(LEAD_SENT_KEY)).toBe('1');

    expect(trackCompleteRegistrationOnce('auditori', storage)).toBe(true);
    expect(trackCompleteRegistrationOnce('visual', storage)).toBe(false);
    expect(storage.getItem(COMPLETE_REG_SENT_KEY)).toBe('1');

    expect(fbq).toHaveBeenCalledWith('trackCustom', 'KlikMulaiKuis', {
      posisi: 'hero',
    });
    expect(fbq).toHaveBeenCalledWith('track', 'Lead', {
      content_name: 'Kuis Gaya Belajar',
    });
    expect(fbq).toHaveBeenCalledWith('track', 'CompleteRegistration', {
      content_name: 'Kuis Gaya Belajar',
      status: true,
      gaya_belajar: 'auditori',
    });
  });
});

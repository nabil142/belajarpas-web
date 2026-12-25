import { afterEach, describe, expect, it, vi } from 'vitest';
import { trackKlikMulaiKuis, trackPageView } from '@/lib/pixel';

describe('pixel (PRD B6)', () => {
  const originalEnv = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  afterEach(() => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = originalEnv;
    vi.unstubAllGlobals();
  });

  it('safely no-ops when NEXT_PUBLIC_META_PIXEL_ID is empty', () => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = '';
    const fbq = vi.fn();
    vi.stubGlobal('window', { fbq });

    trackPageView();
    trackKlikMulaiKuis('hero');
    expect(fbq).not.toHaveBeenCalled();
  });

  it('sends PageView and KlikMulaiKuis with posisi when Pixel ID is configured', () => {
    process.env.NEXT_PUBLIC_META_PIXEL_ID = '1234567890';
    const fbq = vi.fn();
    vi.stubGlobal('window', { fbq });

    trackPageView();
    trackKlikMulaiKuis('cara_kerja');
    trackKlikMulaiKuis('lengket');

    expect(fbq).toHaveBeenCalledWith('track', 'PageView');
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'KlikMulaiKuis', {
      posisi: 'cara_kerja',
    });
    expect(fbq).toHaveBeenCalledWith('trackCustom', 'KlikMulaiKuis', {
      posisi: 'lengket',
    });
  });
});

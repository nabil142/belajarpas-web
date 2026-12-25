export type PosisiCta = 'hero' | 'cara_kerja' | 'penutup' | 'lengket';

declare global {
  interface Window {
    fbq?: (
      action: 'init' | 'track' | 'trackCustom',
      eventName: string,
      params?: Record<string, unknown>,
    ) => void;
  }
}

export function getMetaPixelId(): string {
  return (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '').trim();
}

export function isPixelEnabled(): boolean {
  return getMetaPixelId().length > 0;
}

/**
 * Wrapper aman untuk Meta Pixel Landing Page (PRD B6).
 * Jika NEXT_PUBLIC_META_PIXEL_ID kosong atau fbq belum termuat, semua panggilan
 * dilewati tanpa galat. Tidak pernah menerima atau mengirim data pribadi.
 */
export function track(eventName: string, params?: Record<string, unknown>): void {
  if (!isPixelEnabled() || typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;
  if (params && Object.keys(params).length > 0) {
    window.fbq('track', eventName, params);
  } else {
    window.fbq('track', eventName);
  }
}

export function trackCustom(
  eventName: string,
  params?: Record<string, unknown>,
): void {
  if (!isPixelEnabled() || typeof window === 'undefined') return;
  if (typeof window.fbq !== 'function') return;
  if (params && Object.keys(params).length > 0) {
    window.fbq('trackCustom', eventName, params);
  } else {
    window.fbq('trackCustom', eventName);
  }
}

export function trackPageView(): void {
  track('PageView');
}

export function trackKlikMulaiKuis(posisi: PosisiCta): void {
  trackCustom('KlikMulaiKuis', { posisi });
}

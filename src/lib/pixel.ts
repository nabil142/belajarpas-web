import type { GayaBelajar } from '@/data/soal';

export type PosisiCta = 'hero' | 'cara_kerja' | 'penutup' | 'lengket';

export const LEAD_SENT_KEY = 'belajarpas_event_lead_sent';
export const COMPLETE_REG_SENT_KEY = 'belajarpas_event_complete_reg_sent';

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

function getSafeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

/**
 * Wrapper aman untuk Meta Pixel (PRD A11, B6, dan FR-14).
 * Jika NEXT_PUBLIC_META_PIXEL_ID kosong atau fbq belum termuat, semua panggilan diabaikan tanpa galat.
 * Tidak ada method yang menerima/mengirim nama atau email.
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

export function trackViewContent(): void {
  track('ViewContent', {
    content_name: 'Kuis Gaya Belajar',
    content_category: 'kuis',
  });
}

export function trackMulaiKuis(): void {
  trackCustom('MulaiKuis');
}

export function trackLeadOnce(storage?: Storage | null): boolean {
  if (!isPixelEnabled()) return false;
  const store = storage === undefined ? getSafeStorage() : storage;
  if (store?.getItem(LEAD_SENT_KEY) === '1') return false;
  track('Lead', { content_name: 'Kuis Gaya Belajar' });
  store?.setItem(LEAD_SENT_KEY, '1');
  return true;
}

export function trackCompleteRegistrationOnce(
  gayaBelajar: GayaBelajar,
  storage?: Storage | null,
): boolean {
  if (!isPixelEnabled()) return false;
  const store = storage === undefined ? getSafeStorage() : storage;
  if (store?.getItem(COMPLETE_REG_SENT_KEY) === '1') return false;
  track('CompleteRegistration', {
    content_name: 'Kuis Gaya Belajar',
    status: true,
    gaya_belajar: gayaBelajar,
  });
  store?.setItem(COMPLETE_REG_SENT_KEY, '1');
  return true;
}

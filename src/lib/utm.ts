export const UTM_SESSION_KEY = 'belajarpas_utm_params';
export const DEFAULT_QUIZ_APP_URL = 'https://kuis-belajarpas.vercel.app';

export function getQuizAppBaseUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_QUIZ_APP_URL ?? '').trim();
  return raw.length > 0 ? raw : DEFAULT_QUIZ_APP_URL;
}

function getSafeStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function extractUtmParams(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  const result: Record<string, string> = {};
  params.forEach((value, rawKey) => {
    const key = rawKey.toLowerCase();
    const cleaned = value.trim();
    if (key.startsWith('utm_') && cleaned.length > 0) {
      result[key] = cleaned;
    }
  });
  return result;
}

export function captureUtmFromWindow(
  searchOverride?: string,
  storage?: Storage | null,
): Record<string, string> {
  const search =
    searchOverride ?? (typeof window !== 'undefined' ? window.location.search : '');
  const extracted = extractUtmParams(search);
  const store = storage === undefined ? getSafeStorage() : storage;

  if (Object.keys(extracted).length > 0) {
    store?.setItem(UTM_SESSION_KEY, JSON.stringify(extracted));
    return extracted;
  }
  return getStoredUtmParams(store);
}

export function getStoredUtmParams(
  storage?: Storage | null,
): Record<string, string> {
  const store = storage === undefined ? getSafeStorage() : storage;
  const raw = store?.getItem(UTM_SESSION_KEY);
  if (!raw) return {};
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (key.startsWith('utm_') && typeof value === 'string' && value.length > 0) {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * Builds the destination URL to the Flutter Quiz App, preserving any active
 * `utm_*` parameters (and any existing query parameters on the base URL).
 */
export function buildQuizUrl(
  utmParams?: Record<string, string>,
  baseUrlOverride?: string,
): string {
  const baseUrl = (baseUrlOverride ?? getQuizAppBaseUrl()).trim();
  const params = utmParams ?? getStoredUtmParams();
  const entries = Object.entries(params).filter(
    ([key, val]) => key.startsWith('utm_') && val.trim().length > 0,
  );

  if (entries.length === 0) return baseUrl;

  try {
    const url = new URL(baseUrl);
    for (const [key, val] of entries) {
      url.searchParams.set(key, val);
    }
    return url.toString();
  } catch {
    const query = new URLSearchParams(entries).toString();
    const separator = baseUrl.includes('?') ? '&' : '?';
    return `${baseUrl}${separator}${query}`;
  }
}

export const UTM_SESSION_KEY = 'belajarpas_utm_params';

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

export function buildQuizHref(utmParams?: Record<string, string>): string {
  const params = utmParams ?? getStoredUtmParams();
  const entries = Object.entries(params).filter(
    ([key, val]) => key.startsWith('utm_') && val.trim().length > 0,
  );
  if (entries.length === 0) return '/kuis';
  const query = new URLSearchParams(entries).toString();
  return `/kuis?${query}`;
}

export function buildWhatsAppShareText(
  gayaLabel: string,
  quizBaseUrl: string,
): string {
  const cleanBase = quizBaseUrl.split('?')[0];
  const tautan = `${cleanBase}?utm_source=whatsapp&utm_medium=share&utm_campaign=kuis_gaya_belajar`;
  return `Aku baru tahu gaya belajarku: ${gayaLabel}! Coba cek punyamu di BelajarPas: ${tautan}`;
}

export function buildWhatsAppShareUrl(
  gayaLabel: string,
  quizBaseUrl: string,
): string {
  const text = buildWhatsAppShareText(gayaLabel, quizBaseUrl);
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export const CONSENT_KEY = 'cookie-consent';
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

export interface Consent {
  v: 1;
  ts: number;
  analytics: boolean;
  ads: boolean;
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Uložená volba, nebo null, pokud chybí, je neplatná či starší než 12 měsíců. */
export function readConsent(): Consent | null {
  try {
    const c = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null') as Consent | null;
    if (c?.v === 1 && Date.now() - c.ts < MAX_AGE_MS) return c;
  } catch {
    /* neplatná nebo nedostupná data */
  }
  return null;
}

export function applyConsent(c: Consent) {
  const ads = c.ads ? 'granted' : 'denied';
  window.gtag?.('consent', 'update', {
    analytics_storage: c.analytics ? 'granted' : 'denied',
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
  });
  window.dataLayer?.push({ event: 'consent_update' });
}

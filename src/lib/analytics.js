// Every dataLayer interaction the site makes goes through this file.
// One place to look when a GTM trigger is not firing.

export function push(payload) {
  window.dataLayer = window.dataLayer || [];
  // Clear the previous ecommerce object so stale items never merge into
  // the next event. Recommended practice for GA4 / GTM ecommerce.
  if (payload.ecommerce) {
    window.dataLayer.push({ ecommerce: null });
  }
  window.dataLayer.push(payload);
  if (import.meta.env.DEV) {
    console.log('[dataLayer]', payload.event, payload);
  }
}

// --- Click ID -------------------------------------------------------------
// Impact appends ?irclickid=... on the inbound click. It has to survive
// client-side navigation, so we stash it once and re-append on every link.

const CLICK_ID_KEY = 'irclickid';

export function captureClickId(search) {
  const found = new URLSearchParams(search).get(CLICK_ID_KEY);
  if (found) {
    sessionStorage.setItem(CLICK_ID_KEY, found);
  }
  return getClickId();
}

export function getClickId() {
  try {
    return sessionStorage.getItem(CLICK_ID_KEY) || null;
  } catch {
    return null;
  }
}

export function clearClickId() {
  sessionStorage.removeItem(CLICK_ID_KEY);
}

export function withClickId(path) {
  const id = getClickId();
  if (!id) return path;
  const [base, hash = ''] = path.split('#');
  const joiner = base.includes('?') ? '&' : '?';
  return `${base}${joiner}${CLICK_ID_KEY}=${encodeURIComponent(id)}${hash ? '#' + hash : ''}`;
}

// --- Identity -------------------------------------------------------------

export async function sha256(value) {
  const normalized = String(value).trim().toLowerCase();
  const bytes = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function makeCustomerId() {
  return 'CUST-' + Date.now().toString(36).toUpperCase() + '-' +
    Math.random().toString(36).slice(2, 6).toUpperCase();
}

export function makeOrderId() {
  return 'AC-' + Date.now().toString(36).toUpperCase();
}

export function makeLeadId() {
  return 'LEAD-' + Math.random().toString(36).slice(2, 9).toUpperCase();
}

// --- Consent --------------------------------------------------------------

export const CONSENT_KEY = 'aura_consent';

export const DENIED = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
};

export function readConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function writeConsent(state) {
  const full = { ...DENIED, ...state };
  localStorage.setItem(CONSENT_KEY, JSON.stringify(full));

  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', full);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['consent', 'update', full]);
  }

  push({ event: 'consent_updated', consent: full });
  window.dispatchEvent(new CustomEvent('consent_updated', { detail: full }));
  return full;
}

export function resetConsent() {
  localStorage.removeItem(CONSENT_KEY);
  window.location.reload();
}

const STORAGE_KEY = 'eq_ad_attribution_v1';
const MAX_VALUE_LEN = 200;

export const ATTRIBUTION_KEYS = [
  'gclid',
  'gbraid',
  'wbraid',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type AdAttribution = Partial<Record<AttributionKey, string>>;

function clampValue(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, MAX_VALUE_LEN);
}

/**
 * Reads ad click IDs and UTM parameters from the landing URL and persists
 * them in sessionStorage for the current visit (without overwriting existing
 * captured values if the visitor navigates to another page without params).
 */
export function captureAdAttribution(): AdAttribution {
  if (typeof window === 'undefined') return {};

  const existing = getAdAttribution();
  const params = new URLSearchParams(window.location.search);
  let changed = false;

  for (const key of ATTRIBUTION_KEYS) {
    const val = clampValue(params.get(key));
    if (val) {
      existing[key] = val;
      changed = true;
    }
  }

  if (changed) {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
    } catch {
      // sessionStorage may be unavailable in restricted browsing modes
    }
  }

  return existing;
}

export function getAdAttribution(): AdAttribution {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const clean: AdAttribution = {};
    for (const key of ATTRIBUTION_KEYS) {
      if (typeof parsed[key] === 'string') {
        const val = clampValue(parsed[key] as string);
        if (val) clean[key] = val;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

/**
 * Builds a compact ad-attribution snippet prioritizing gclid and utm_campaign,
 * then appends it to existing notes while staying strictly within maxLen (500).
 * Keeps existing chatbot answers intact whenever possible.
 */
export function appendAttributionToNotes(
  existingNotes: string | undefined,
  maxLen = 500
): string {
  const base = (existingNotes || '').trim();
  const attr = getAdAttribution();

  // Priority order: gclid & utm_campaign first
  const priorityOrder: { key: AttributionKey; label: string }[] = [
    { key: 'gclid', label: 'gclid' },
    { key: 'utm_campaign', label: 'utm_campaign' },
    { key: 'gbraid', label: 'gbraid' },
    { key: 'wbraid', label: 'wbraid' },
    { key: 'utm_source', label: 'utm_source' },
    { key: 'utm_medium', label: 'utm_medium' },
    { key: 'utm_term', label: 'utm_term' },
    { key: 'utm_content', label: 'utm_content' },
  ];

  const pairs: string[] = [];
  for (const item of priorityOrder) {
    const rawVal = attr[item.key];
    if (!rawVal) continue;
    // Strip pipe separators to keep structured parsing clean
    const safeVal = rawVal.replace(/\|/g, '/').trim();
    if (safeVal) {
      pairs.push(`${item.label}: ${safeVal}`);
    }
  }

  if (pairs.length === 0) {
    return base.slice(0, maxLen);
  }

  const sep = base ? ' | ' : '';
  const remaining = maxLen - base.length - sep.length;

  // If existing notes already fill almost everything, preserve high-priority attribution safely
  if (remaining < 16) {
    const compact = pairs.join(' | ');
    if (!base) return compact.slice(0, maxLen);
    // Keep as much of chatbot answers as possible while fitting gclid/utm_campaign if present
    const minAttr = pairs.slice(0, 2).join(' | ').slice(0, Math.min(180, maxLen - 30));
    const trimmedBase = base.slice(0, maxLen - sep.length - minAttr.length).trim();
    return `${trimmedBase}${sep}${minAttr}`.slice(0, maxLen);
  }

  const fittedPairs: string[] = [];
  let used = 0;
  for (const pair of pairs) {
    const addedLen = (fittedPairs.length > 0 ? 3 : 0) + pair.length;
    if (used + addedLen <= remaining) {
      fittedPairs.push(pair);
      used += addedLen;
    } else if (fittedPairs.length === 0 && remaining >= 12) {
      fittedPairs.push(pair.slice(0, remaining));
      break;
    }
  }

  if (fittedPairs.length === 0) {
    return base.slice(0, maxLen);
  }

  return `${base}${sep}${fittedPairs.join(' | ')}`.slice(0, maxLen);
}

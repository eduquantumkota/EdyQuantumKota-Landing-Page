/**
 * Normalizes an Indian mobile number from user input.
 * Accepts spaces, dashes, brackets, leading +91 / 91, or leading 0.
 * Returns a valid 10-digit Indian mobile number starting with 6-9, or null.
 */
export function normalizeIndianPhone(raw: string): string | null {
  if (!raw) return null;
  let digits = raw.replace(/\D/g, '');

  // Strip country code 91 (e.g. +91 98765 43210 or 0091 98765 43210)
  if (digits.startsWith('0091') && digits.length === 14) {
    digits = digits.slice(4);
  } else if (digits.startsWith('91') && digits.length === 12) {
    digits = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 11) {
    digits = digits.slice(1);
  }

  if (/^[6-9]\d{9}$/.test(digits)) {
    return digits;
  }
  return null;
}

/**
 * Lightly sanitizes phone input while typing so users can paste
 * numbers with +91, spaces, hyphens, or leading 0 without cutting off digits.
 */
export function sanitizePhoneDraft(raw: string): string {
  return raw.replace(/[^\d+\s-]/g, '').slice(0, 16);
}

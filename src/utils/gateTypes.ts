import { NETWORK_CITIES } from '../constants/franchiseData';
import { BRAND_NAME, FOUNDER_NICKNAME, WHATSAPP_NUMBER } from '../constants/faculties';

export type LeadGateContext =
  | 'proposal_pdf'
  | 'fee_structure'
  | 'financial_sheet'
  | 'premium_model'
  | 'advance_model'
  | 'blueprint'
  | 'screening'
  | 'city_check'
  | 'apply';

export interface LeadGateExtraMeta {
  calcStudents?: number;
  calcFee?: number;
  nearbyCity?: string;
  trackLabel?: string;
  initialRole?: string;
}

export const LEAD_SUBMITTED_KEY = 'eq_lead_submitted';
export const REMINDER_SHOWN_AT_KEY = 'eq_reminder_shown_at';
export const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export function hasSubmittedLead(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(LEAD_SUBMITTED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markLeadSubmitted(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LEAD_SUBMITTED_KEY, 'true');
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function canShowReminder(): boolean {
  if (typeof window === 'undefined') return false;
  if (hasSubmittedLead()) return false;
  try {
    const raw = window.localStorage.getItem(REMINDER_SHOWN_AT_KEY);
    if (!raw) return true;
    const lastTs = Number(raw);
    if (!Number.isFinite(lastTs) || lastTs <= 0) return true;
    return Date.now() - lastTs >= SEVEN_DAYS_MS;
  } catch {
    return true;
  }
}

export function markReminderShown(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REMINDER_SHOWN_AT_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
}

export function matchNetworkCity(inputCity: string): string | null {
  const normalized = inputCity.toLowerCase().replace(/\s+/g, '');
  if (!normalized) return null;
  for (const item of NETWORK_CITIES) {
    const candidate = item.city.toLowerCase().replace(/\s+/g, '');
    if (candidate === normalized) {
      return item.city;
    }
  }
  return null;
}

export function buildGateNotes(
  context: LeadGateContext,
  callTime?: string,
  extraMeta?: LeadGateExtraMeta
): string {
  const parts: string[] = [];
  if (callTime) {
    parts.push(`Call Time: ${callTime}`);
  }
  if (
    context === 'financial_sheet' &&
    extraMeta?.calcStudents &&
    extraMeta?.calcFee
  ) {
    parts.push(
      `Calc: ${extraMeta.calcStudents} std @ Rs.${extraMeta.calcFee.toLocaleString('en-IN')}`
    );
  }
  if (extraMeta?.trackLabel) {
    parts.push(`Track: ${extraMeta.trackLabel.slice(0, 60)}`);
  }
  if (extraMeta?.nearbyCity) {
    parts.push(`Near: ${extraMeta.nearbyCity.slice(0, 40)}`);
  }
  return parts.join(' | ').slice(0, 500);
}

const CONTEXT_LABELS: Record<LeadGateContext, string> = {
  proposal_pdf: '2027–28 Franchise Proposal (PDF)',
  fee_structure: 'City Fee Structure',
  financial_sheet: 'Detailed Financial Sheet',
  premium_model: 'Premium Model Details',
  advance_model: 'Advance Model Details',
  blueprint: 'Track-Specific Blueprint',
  screening: 'Profile Screening Call',
  city_check: 'Nearby City Availability',
  apply: '2027–28 Franchise Application',
};

export function buildGateWhatsAppUrl(
  context: LeadGateContext,
  details?: {
    name?: string;
    city?: string;
    phone?: string;
    role?: string;
    callTime?: string;
    extraMeta?: LeadGateExtraMeta;
  }
): string {
  const lines: string[] = [];
  const label = CONTEXT_LABELS[context];

  if (details?.name && details?.phone) {
    lines.push(`*New ${BRAND_NAME} Enquiry (${label})*`);
    lines.push(`*Name:* ${details.name}`);
    if (details.role) lines.push(`*Role:* ${details.role}`);
    if (details.city) lines.push(`*City:* ${details.city}`);
    lines.push(`*WhatsApp:* ${details.phone}`);
    if (details.callTime) lines.push(`*Best time to call:* ${details.callTime}`);
  } else {
    lines.push(`Hi ${FOUNDER_NICKNAME}, I would like details for ${label} (${BRAND_NAME} 2027–28 Session).`);
  }

  if (
    context === 'financial_sheet' &&
    details?.extraMeta?.calcStudents &&
    details?.extraMeta?.calcFee
  ) {
    lines.push(
      `Calculator inputs: ${details.extraMeta.calcStudents} students at ₹${details.extraMeta.calcFee.toLocaleString('en-IN')} avg fee.`
    );
  }
  if (details?.extraMeta?.trackLabel) {
    lines.push(`Track: ${details.extraMeta.trackLabel}`);
  }
  if (details?.extraMeta?.nearbyCity) {
    lines.push(`Checking near: ${details.extraMeta.nearbyCity}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

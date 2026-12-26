export type LeadFormName = 'hero' | 'franchise_page' | 'lead_gate' | 'chatbot' | 'recurring_popup';
export type SimpleGaEvent = 'whatsapp_click' | 'call_click' | 'proposal_download';
export type GateGaEvent = 'gate_open' | 'gate_step2' | 'gate_close';

const ADS_CONVERSION_SEND_TO = 'AW-17935729584/N8wDCIW_oM8dELCHtuhC';
const GA4_MEASUREMENT_ID = 'G-ELNDDGV1CC';

/**
 * Fires Google Ads conversion + GA4 generate_lead exactly once per call.
 * Must be invoked ONLY after Firestore save succeeds AND only for franchise leads.
 * If onComplete is supplied, waits for gtag's event_callback with a 2-second
 * timeout fallback so the conversion hit dispatches before WhatsApp opens.
 * Never pass names, phone numbers, or cities.
 */
export const trackFranchiseLeadConversion = (
  formName: LeadFormName,
  onComplete?: () => void
): void => {
  let completed = false;
  let timerId: ReturnType<typeof setTimeout> | null = null;

  const finish = () => {
    if (completed) return;
    completed = true;
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    onComplete?.();
  };

  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    finish();
    return;
  }

  if (onComplete) {
    timerId = setTimeout(finish, 2000);
  }

  try {
    window.gtag('event', 'conversion', {
      send_to: ADS_CONVERSION_SEND_TO,
      value: 1.0,
      currency: 'INR',
      ...(onComplete ? { event_callback: finish } : {}),
    });

    window.gtag('event', 'generate_lead', {
      send_to: GA4_MEASUREMENT_ID,
      form_name: formName,
    });
  } catch {
    finish();
  }
};

/**
 * Fires GA4 engagement event only (never Google Ads conversion).
 */
export const trackSimpleEvent = (eventName: SimpleGaEvent): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  try {
    window.gtag('event', eventName, {
      send_to: GA4_MEASUREMENT_ID,
    });
  } catch {
    // Ignore tracking errors if blocked
  }
};

/**
 * Fires GA4-only funnel events for the shared LeadGateModal.
 * Sends ONLY the context parameter; never fires Google Ads conversion or PII.
 */
export const trackGateEvent = (eventName: GateGaEvent, context: string): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  try {
    window.gtag('event', eventName, {
      send_to: GA4_MEASUREMENT_ID,
      context,
    });
  } catch {
    // Ignore tracking errors if blocked
  }
};

/**
 * Opens WhatsApp in a new tab safely without firing any Google Ads conversion.
 */
export const openWhatsAppDirect = (waUrl: string): void => {
  if (typeof window === 'undefined') return;
  try {
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  } catch {
    // Popup blockers may block programmatic opens; inline button remains available
  }
};

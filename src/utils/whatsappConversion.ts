export type LeadFormName = 'hero' | 'franchise_page' | 'exit_popup' | 'chatbot';
export type SimpleGaEvent = 'whatsapp_click' | 'call_click' | 'proposal_download';

const ADS_CONVERSION_SEND_TO = 'AW-17935729584/N8wDCIW_oM8dELCHtuhC';
const GA4_MEASUREMENT_ID = 'G-ELNDDGV1CC';

/**
 * Fires Google Ads conversion + GA4 generate_lead exactly once per call.
 * Must be invoked ONLY after Firestore save succeeds AND only for franchise leads.
 * Never pass names, phone numbers, or cities.
 */
export const trackFranchiseLeadConversion = (formName: LeadFormName): void => {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }

  try {
    window.gtag('event', 'conversion', {
      send_to: ADS_CONVERSION_SEND_TO,
      value: 1.0,
      currency: 'INR',
    });

    window.gtag('event', 'generate_lead', {
      send_to: GA4_MEASUREMENT_ID,
      form_name: formName,
    });
  } catch {
    // Ignore tracking errors if blocked by an ad blocker or browser policy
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

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  CheckCircle2,
  MessageCircle,
  Phone,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { analyticsTracker } from '../lib/analyticsTracker';
import {
  BRAND_NAME,
  WHATSAPP_NUMBER,
  CALL_NUMBER,
} from '../constants/faculties';
import { getSharedCopy } from '../constants/translations';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import { markLeadSubmitted } from '../utils/gateTypes';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  openWhatsAppDirect,
} from '../utils/whatsappConversion';

export const POPUP_DISMISSED_SESSION_KEY = 'eq_popup_dismissed_session';

export interface RecurringEnquiryDraft {
  role: string;
  city: string;
  name: string;
  phone: string;
  step: 1 | 2;
  cityMatch: string | null;
}

interface RecurringEnquiryPopupProps {
  lang: string;
  title: string;
  subtitle: string;
  draft: RecurringEnquiryDraft;
  onDraftChange: (next: RecurringEnquiryDraft) => void;
  onClose: () => void;
  onOpenPrivacy: () => void;
  onLeadSubmitted: () => void;
}

export const RecurringEnquiryPopup: React.FC<RecurringEnquiryPopupProps> = ({
  lang,
  title,
  subtitle,
  draft,
  onDraftChange,
  onClose,
  onOpenPrivacy,
  onLeadSubmitted,
}) => {
  const copy = useMemo(() => getSharedCopy(lang), [lang]);

  const [touched, setTouched] = useState<{
    name?: boolean;
    city?: boolean;
    phone?: boolean;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [savedWaUrl, setSavedWaUrl] = useState('');

  const submittingRef = useRef(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const normalizedPhone = useMemo(() => normalizeIndianPhone(draft.phone), [draft.phone]);

  const errors = useMemo(() => {
    const e: { name?: string; city?: string; phone?: string } = {};
    if (draft.name.trim().length < 2) e.name = copy.err_name;
    if (draft.city.trim().length < 2) e.city = copy.err_city;
    if (!normalizedPhone) e.phone = copy.err_phone;
    return e;
  }, [draft.name, draft.city, normalizedPhone, copy.err_name, copy.err_city, copy.err_phone]);

  const buildWaUrl = (cleanName: string, cleanCity: string, cleanPhone: string) => {
    const text = `*New 2027–28 Franchise Inquiry (Popup)*\n*Name:* ${cleanName}\n*City:* ${cleanCity}\n*Role:* ${draft.role || 'Franchise Enquiry'}\n*Phone:* ${cleanPhone}\nPlease share the ${BRAND_NAME} 2027–28 SIP details and association fee.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    if (Object.keys(errors).length > 0 || !normalizedPhone) {
      setTouched({ name: true, city: true, phone: true });
      return;
    }

    const cleanName = draft.name.trim();
    const cleanCity = draft.city.trim();
    const cleanPhone = normalizedPhone;
    const waUrl = buildWaUrl(cleanName, cleanCity, cleanPhone);

    setSubmitState('idle');
    submittingRef.current = true;
    setIsSubmitting(true);

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: draft.role || 'Franchise Enquiry',
      source: 'Recurring Enquiry Popup',
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSubmitState('error');
      return;
    }

    markLeadSubmitted();
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    onLeadSubmitted();
    trackFranchiseLeadConversion('recurring_popup', () => {
      openWhatsAppDirect(waUrl);
    });
  };

  const fallbackWaUrl = buildWaUrl(
    draft.name.trim() || 'Partner',
    draft.city.trim() || 'Not specified',
    normalizedPhone || draft.phone.trim() || 'Not specified'
  );

  return (
    <motion.div
      role="region"
      aria-label={title}
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 40, opacity: 0 }}
      transition={{ duration: 0.22 }}
      className="fixed inset-x-0 bottom-[62px] md:inset-auto md:bottom-6 md:right-24 z-[92] px-2 md:px-0 pointer-events-none"
    >
      <div className="pointer-events-auto relative bg-white w-full md:w-[340px] max-h-[38dvh] md:max-h-[calc(100vh-48px)] overflow-y-auto rounded-t-2xl rounded-b-xl md:rounded-2xl shadow-2xl border border-slate-200 border-t-[4px] border-t-[#D4AF37] text-slate-900 p-3.5 sm:p-4">
        <button
          type="button"
          onClick={onClose}
          aria-label={copy.close_label}
          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-[#002D62] transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        {submitState === 'success' ? (
          <div className="text-center py-2 space-y-2.5 pr-4">
            <div className="flex items-center justify-center gap-2 text-emerald-600">
              <CheckCircle2 size={22} />
              <span className="text-sm font-black text-[#002D62]">{copy.success_title}</span>
            </div>
            <p className="text-[11px] text-slate-600">{copy.success_saved_note}</p>
            <a
              href={savedWaUrl || fallbackWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSimpleEvent('whatsapp_click')}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle size={15} /> {copy.continue_wa_btn}
            </a>
          </div>
        ) : (
          <>
            <div className="pr-7 mb-2.5">
              <h2 className="text-sm md:text-base font-brand font-black text-[#002D62] leading-tight">
                {title}
              </h2>
              <p className="hidden md:block text-[11px] text-slate-500 leading-snug mt-0.5">
                {subtitle}
              </p>
            </div>

            <form onSubmit={(e) => void handleSubmit(e)} className="space-y-2" noValidate>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder={copy.name_placeholder}
                    required
                    value={draft.name}
                    className={`w-full px-3 py-2 bg-slate-50 border rounded-lg outline-none text-xs font-semibold ${
                      !touched.name
                        ? 'border-slate-200 focus:border-[#D4AF37]'
                        : errors.name
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-emerald-500 bg-emerald-50/20'
                    }`}
                    onChange={(e) => onDraftChange({ ...draft, name: e.target.value })}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    autoComplete="address-level2"
                    placeholder={copy.city_placeholder}
                    required
                    value={draft.city}
                    className={`w-full px-3 py-2 bg-slate-50 border rounded-lg outline-none text-xs font-semibold ${
                      !touched.city
                        ? 'border-slate-200 focus:border-[#D4AF37]'
                        : errors.city
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-emerald-500 bg-emerald-50/20'
                    }`}
                    onChange={(e) => onDraftChange({ ...draft, city: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder={copy.phone_placeholder}
                  required
                  value={draft.phone}
                  className={`w-full px-3 py-2 bg-slate-50 border rounded-lg outline-none text-xs font-semibold tabular-nums ${
                    !touched.phone
                      ? 'border-slate-200 focus:border-[#D4AF37]'
                      : errors.phone
                      ? 'border-red-500 bg-red-50/30'
                      : 'border-emerald-500 bg-emerald-50/20'
                  }`}
                  onChange={(e) =>
                    onDraftChange({ ...draft, phone: sanitizePhoneDraft(e.target.value) })
                  }
                />
              </div>

              {((touched.name && errors.name) ||
                (touched.city && errors.city) ||
                (touched.phone && errors.phone)) && (
                <p className="text-[10px] font-bold text-red-600 leading-tight">
                  {(touched.name && errors.name) ||
                    (touched.city && errors.city) ||
                    (touched.phone && errors.phone)}
                </p>
              )}

              {submitState === 'error' && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-2 space-y-1.5 text-[11px]">
                  <div className="flex items-start gap-1.5 text-red-700 font-bold">
                    <AlertCircle size={13} className="shrink-0 mt-0.5" />
                    <span>{copy.error_title}</span>
                  </div>
                  <div className="flex gap-1.5">
                    <a
                      href={savedWaUrl || fallbackWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSimpleEvent('whatsapp_click')}
                      className="flex-1 py-1.5 bg-emerald-600 text-white rounded-md font-black inline-flex items-center justify-center gap-1"
                    >
                      <MessageCircle size={12} /> {copy.wa_btn}
                    </a>
                    <a
                      href={`tel:${CALL_NUMBER}`}
                      onClick={() => trackSimpleEvent('call_click')}
                      className="flex-1 py-1.5 bg-[#002D62] text-white rounded-md font-black inline-flex items-center justify-center gap-1"
                    >
                      <Phone size={12} /> {copy.call_btn}
                    </a>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-black py-2.5 px-3 rounded-lg transition-colors flex items-center justify-center gap-1.5 text-xs cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={14} className="animate-spin shrink-0" /> {copy.loading_text}
                  </>
                ) : (
                  <>
                    <MessageCircle size={14} className="shrink-0" />
                    <span className="truncate">{copy.hero_step2_btn}</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-slate-500 text-center leading-tight">
                {copy.consent_prefix}{' '}
                <a
                  href="/privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onOpenPrivacy();
                  }}
                  className="text-[#002D62] font-bold underline hover:text-[#D4AF37]"
                >
                  {copy.privacy_label}
                </a>
              </p>
            </form>
          </>
        )}
      </div>
    </motion.div>
  );
};

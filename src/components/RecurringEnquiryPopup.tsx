import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  MessageCircle,
  Phone,
  AlertCircle,
  Loader2,
  MapPin,
  ShieldCheck,
  Building2,
  GraduationCap,
  Briefcase,
  BookOpen,
} from 'lucide-react';
import { analyticsTracker } from '../lib/analyticsTracker';
import {
  BRAND_NAME,
  WHATSAPP_NUMBER,
  CALL_NUMBER,
} from '../constants/faculties';
import { getSharedCopy } from '../constants/translations';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import { matchNetworkCity, markLeadSubmitted } from '../utils/gateTypes';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  openWhatsAppDirect,
} from '../utils/whatsappConversion';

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

  const [step1Error, setStep1Error] = useState<'role' | 'city' | ''>('');
  const [touched, setTouched] = useState<{ name?: boolean; phone?: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [savedWaUrl, setSavedWaUrl] = useState('');

  const submittingRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  const roleOptions = useMemo(
    () => [
      { value: 'Coaching Owner', label: copy.role_coaching, Icon: Building2 },
      { value: 'School Owner', label: copy.role_school, Icon: GraduationCap },
      { value: 'Investor', label: copy.role_investor, Icon: Briefcase },
      { value: 'Teacher / Educator', label: copy.role_teacher, Icon: BookOpen },
    ],
    [copy]
  );

  useEffect(() => {
    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocusedRef.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const normalizedPhone = useMemo(() => normalizeIndianPhone(draft.phone), [draft.phone]);

  const step2Errors = useMemo(() => {
    const e: { name?: string; phone?: string } = {};
    if (draft.name.trim().length < 2) e.name = copy.err_name;
    if (!normalizedPhone) e.phone = copy.err_phone;
    return e;
  }, [draft.name, normalizedPhone, copy.err_name, copy.err_phone]);

  const buildWaUrl = (cleanName: string, cleanCity: string, cleanPhone: string) => {
    const text = `*New 2027–28 Franchise Inquiry (Popup)*\n*Name:* ${cleanName}\n*City:* ${cleanCity}\n*Role:* ${draft.role || 'Partner'}\n*Phone:* ${cleanPhone}\nPlease share the ${BRAND_NAME} 2027–28 SIP details and association fee.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.role) {
      setStep1Error('role');
      return;
    }
    const cleanCity = draft.city.trim();
    if (cleanCity.length < 2) {
      setStep1Error('city');
      return;
    }
    setStep1Error('');
    onDraftChange({
      ...draft,
      cityMatch: matchNetworkCity(cleanCity),
      step: 2,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    if (Object.keys(step2Errors).length > 0 || !normalizedPhone) {
      setTouched({ name: true, phone: true });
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
      role: draft.role || 'Coaching Owner',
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
    trackFranchiseLeadConversion('recurring_popup');
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    openWhatsAppDirect(waUrl);
    onLeadSubmitted();
  };

  const fallbackWaUrl = buildWaUrl(
    draft.name.trim() || 'Partner',
    draft.city.trim() || 'Not specified',
    normalizedPhone || draft.phone.trim() || 'Not specified'
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[118] flex items-end md:items-center justify-center p-0 md:p-4 bg-[#002D62]/70 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="recurring-enquiry-title"
        initial={{ y: 36, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 36, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full md:max-w-md max-h-[90dvh] overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl border-t-[6px] border-[#D4AF37] text-slate-900 p-5 sm:p-7"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={copy.close_label}
          className="absolute top-3.5 right-3.5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-[#002D62] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        {submitState === 'success' ? (
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 size={34} />
            </div>
            <h2
              id="recurring-enquiry-title"
              className="text-2xl font-brand font-black text-[#002D62]"
            >
              {copy.success_title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {copy.success_saved_note}
            </p>
            <a
              href={savedWaUrl || fallbackWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackSimpleEvent('whatsapp_click')}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle size={17} /> {copy.continue_wa_btn}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-bold text-slate-500 hover:text-[#002D62] cursor-pointer"
            >
              {copy.close_label}
            </button>
          </div>
        ) : (
          <>
            <div className="pr-9 mb-2">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2
                  id="recurring-enquiry-title"
                  className="text-xl sm:text-2xl font-brand font-black text-[#002D62] leading-tight"
                >
                  {title}
                </h2>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 whitespace-nowrap shrink-0">
                  {copy.step_prefix} {draft.step} {copy.of_word} 2
                </span>
              </div>
              <p className="text-xs text-slate-500 leading-snug">
                {subtitle}
              </p>
            </div>

            {/* 2-Step Progress Bar */}
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
              <div
                className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
                style={{ width: draft.step === 1 ? '50%' : '100%' }}
              />
            </div>

            {draft.step === 1 ? (
              <form onSubmit={handleStep1Next} className="space-y-3.5" noValidate>
                <div>
                  <p className="text-xs font-black text-[#002D62] mb-2">{copy.role_prompt}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {roleOptions.map(({ value, label, Icon }) => {
                      const selected = draft.role === value;
                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => {
                            onDraftChange({ ...draft, role: value });
                            if (step1Error === 'role') setStep1Error('');
                          }}
                          aria-pressed={selected}
                          className={`px-2.5 py-2.5 rounded-xl border-2 text-left flex items-center gap-2 transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#002D62] border-[#002D62] text-white shadow-sm'
                              : 'bg-slate-50 border-slate-200 text-[#002D62] hover:border-[#D4AF37]'
                          }`}
                        >
                          <Icon
                            size={16}
                            className={`shrink-0 ${selected ? 'text-[#D4AF37]' : 'text-[#002D62]/70'}`}
                          />
                          <span className="text-[11px] sm:text-xs font-black leading-tight">
                            {label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {step1Error === 'role' && (
                    <p className="text-[11px] font-bold text-red-600 mt-1.5">{copy.err_role}</p>
                  )}
                </div>

                <div>
                  <input
                    type="text"
                    autoComplete="address-level2"
                    placeholder={copy.city_placeholder}
                    required
                    value={draft.city}
                    className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold ${
                      step1Error === 'city'
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-slate-200 focus:border-[#D4AF37]'
                    }`}
                    onChange={(e) => {
                      onDraftChange({ ...draft, city: e.target.value });
                      if (step1Error === 'city') setStep1Error('');
                    }}
                  />
                  {step1Error === 'city' && (
                    <p className="text-[11px] font-bold text-red-600 mt-1">{copy.err_city}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#002D62] text-white font-black py-3.5 rounded-xl shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  {copy.hero_step1_btn} <ArrowRight size={17} />
                </button>
              </form>
            ) : (
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5" noValidate>
                <div className="rounded-xl bg-amber-50 border border-[#D4AF37]/50 px-3.5 py-2.5 text-xs font-bold text-[#002D62] flex items-start gap-2">
                  <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>
                    {draft.cityMatch
                      ? copy.hero_city_matched.replace('{city}', draft.cityMatch)
                      : copy.hero_city_other.replace('{city}', draft.city.trim())}
                  </span>
                </div>

                <div>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder={copy.name_placeholder}
                    required
                    value={draft.name}
                    className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold ${
                      !touched.name
                        ? 'border-slate-200 focus:border-[#D4AF37]'
                        : step2Errors.name
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-emerald-500 bg-emerald-50/20'
                    }`}
                    onChange={(e) => onDraftChange({ ...draft, name: e.target.value })}
                  />
                  {touched.name && step2Errors.name && (
                    <p className="text-[11px] font-bold text-red-600 mt-1">{step2Errors.name}</p>
                  )}
                </div>

                <div>
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    placeholder={copy.phone_placeholder}
                    required
                    value={draft.phone}
                    className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold tabular-nums ${
                      !touched.phone
                        ? 'border-slate-200 focus:border-[#D4AF37]'
                        : step2Errors.phone
                        ? 'border-red-500 bg-red-50/30'
                        : 'border-emerald-500 bg-emerald-50/20'
                    }`}
                    onChange={(e) =>
                      onDraftChange({ ...draft, phone: sanitizePhoneDraft(e.target.value) })
                    }
                  />
                  {touched.phone && step2Errors.phone && (
                    <p className="text-[11px] font-bold text-red-600 mt-1">{step2Errors.phone}</p>
                  )}
                </div>

                {submitState === 'error' && (
                  <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-2.5 text-xs">
                    <div className="flex items-start gap-2 text-red-700 font-bold">
                      <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      <span>{copy.error_title}</span>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={savedWaUrl || fallbackWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackSimpleEvent('whatsapp_click')}
                        className="flex-1 py-2 bg-emerald-600 text-white rounded-lg font-black inline-flex items-center justify-center gap-1.5"
                      >
                        <MessageCircle size={14} /> {copy.wa_btn}
                      </a>
                      <a
                        href={`tel:${CALL_NUMBER}`}
                        onClick={() => trackSimpleEvent('call_click')}
                        className="flex-1 py-2 bg-[#002D62] text-white rounded-lg font-black inline-flex items-center justify-center gap-1.5"
                      >
                        <Phone size={14} /> {copy.call_btn}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onDraftChange({ ...draft, step: 1 })}
                    className="px-3.5 py-3.5 bg-slate-100 hover:bg-slate-200 text-[#002D62] rounded-xl font-black text-xs inline-flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <ChevronLeft size={15} /> {copy.back_btn}
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 min-w-0 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-black py-3.5 px-3 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin shrink-0" /> {copy.loading_text}
                      </>
                    ) : (
                      <>
                        <MessageCircle size={16} className="shrink-0" />
                        <span className="truncate">{copy.hero_step2_btn}</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[10px] text-slate-500 text-center leading-snug">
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
            )}

            <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-col items-center gap-2">
              <p className="text-[11px] font-semibold text-slate-500 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                <span>{copy.trust_line}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="text-[11px] font-bold text-slate-400 hover:text-[#002D62] cursor-pointer"
              >
                {copy.reminder_dismiss}
              </button>
            </div>
          </>
        )}
      </motion.div>
    </motion.div>
  );
};

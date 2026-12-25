import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  MessageCircle,
  Phone,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Building2,
  GraduationCap,
  Briefcase,
  BookOpen,
} from 'lucide-react';
import { analyticsTracker } from '../lib/analyticsTracker';
import { PROPOSAL_PDF_URL, CALL_NUMBER } from '../constants/faculties';
import { getSharedCopy } from '../constants/translations';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import {
  LeadGateContext,
  LeadGateExtraMeta,
  buildGateNotes,
  buildGateWhatsAppUrl,
  markLeadSubmitted,
} from '../utils/gateTypes';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  trackGateEvent,
} from '../utils/whatsappConversion';

interface LeadGateModalProps {
  context: LeadGateContext;
  extraMeta?: LeadGateExtraMeta;
  lang: string;
  onClose: () => void;
  onOpenPrivacy: () => void;
  onLeadSubmitted: () => void;
}

export const LeadGateModal: React.FC<LeadGateModalProps> = ({
  context,
  extraMeta,
  lang,
  onClose,
  onOpenPrivacy,
  onLeadSubmitted,
}) => {
  const copy = getSharedCopy(lang);
  const ctxCopy = copy.gate_contexts[context];

  const [step, setStep] = useState<1 | 2>(1);
  const [role, setRole] = useState(extraMeta?.initialRole || '');
  const [city, setCity] = useState(extraMeta?.nearbyCity || '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [callTime, setCallTime] = useState('');
  const [step1Error, setStep1Error] = useState<'role' | 'city' | ''>('');
  const [step2Errors, setStep2Errors] = useState<{ name?: string; phone?: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [savedWaUrl, setSavedWaUrl] = useState('');

  const submittingRef = useRef(false);
  const step2TrackedRef = useRef(false);
  const submittedRef = useRef(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const prevFocusedRef = useRef<HTMLElement | null>(null);

  const roleOptions = [
    { value: 'Coaching Owner', label: copy.role_coaching, Icon: Building2 },
    { value: 'School Owner', label: copy.role_school, Icon: GraduationCap },
    { value: 'Investor', label: copy.role_investor, Icon: Briefcase },
    { value: 'Teacher / Educator', label: copy.role_teacher, Icon: BookOpen },
  ];

  const callTimeOptions = [
    { value: 'Morning', label: copy.call_morning },
    { value: 'Afternoon', label: copy.call_afternoon },
    { value: 'Evening', label: copy.call_evening },
  ];

  const handleRequestClose = () => {
    if (!submittedRef.current) {
      trackGateEvent('gate_close', context);
    }
    onClose();
  };

  useEffect(() => {
    prevFocusedRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (!submittedRef.current) {
          trackGateEvent('gate_close', context);
        }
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

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) {
      setStep1Error('role');
      return;
    }
    if (city.trim().length < 2) {
      setStep1Error('city');
      return;
    }
    setStep1Error('');
    setStep(2);
    if (!step2TrackedRef.current) {
      step2TrackedRef.current = true;
      trackGateEvent('gate_step2', context);
    }
  };

  const executeSave = async () => {
    if (submittingRef.current || isSubmitting) return;

    const cleanName = name.trim();
    const cleanCity = city.trim();
    const cleanPhone = normalizeIndianPhone(phone);

    const errs: { name?: string; phone?: string } = {};
    if (cleanName.length < 2) errs.name = copy.err_name;
    if (!cleanPhone) errs.phone = copy.err_phone;

    if (Object.keys(errs).length > 0 || !cleanPhone) {
      setStep2Errors(errs);
      return;
    }

    setStep2Errors({});
    setSubmitState('idle');
    submittingRef.current = true;
    setIsSubmitting(true);

    const waUrl = buildGateWhatsAppUrl(context, {
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: role || 'Partner',
      callTime: callTime || undefined,
      extraMeta,
    });

    const notes = buildGateNotes(context, callTime || undefined, extraMeta);

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: role || 'Partner',
      source: `Lead Gate: ${context}`,
      notes: notes || undefined,
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSubmitState('error');
      return;
    }

    submittedRef.current = true;
    markLeadSubmitted();
    trackFranchiseLeadConversion('lead_gate');
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    onLeadSubmitted();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void executeSave();
  };

  const fallbackWaUrl = buildGateWhatsAppUrl(context, {
    name: name.trim() || undefined,
    city: city.trim() || undefined,
    phone: normalizeIndianPhone(phone) || phone.trim() || undefined,
    role: role || undefined,
    callTime: callTime || undefined,
    extraMeta,
  });

  const handleOpenPdfClick = () => {
    analyticsTracker.trackAction('Opened Proposal PDF (After Gate)');
    trackSimpleEvent('proposal_download');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleRequestClose}
      className="fixed inset-0 z-[120] flex items-end md:items-center justify-center p-0 md:p-4 bg-[#002D62]/75 backdrop-blur-sm"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-gate-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full md:max-w-lg max-h-[90dvh] overflow-y-auto rounded-t-3xl md:rounded-3xl shadow-2xl border-t-[5px] border-[#D4AF37]"
      >
        {/* Header */}
        <div className="px-5 pt-5 pb-3.5 sm:px-7 sm:pt-6 border-b border-slate-100 flex items-start justify-between gap-3">
          <div className="min-w-0">
            {submitState !== 'success' && (
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#D4AF37]">
                  {copy.step_prefix} {step} {copy.of_word} 2
                </span>
                <div className="h-1.5 w-20 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#002D62] rounded-full transition-all duration-300"
                    style={{ width: step === 1 ? '50%' : '100%' }}
                  />
                </div>
              </div>
            )}
            <h2
              id="lead-gate-title"
              className="text-lg sm:text-xl font-brand font-black text-[#002D62] leading-snug"
            >
              {submitState === 'success' ? copy.success_title : ctxCopy.title}
            </h2>
            {submitState !== 'success' && (
              <p className="text-xs sm:text-[13px] text-slate-600 mt-1 leading-relaxed">
                {ctxCopy.subtitle}
              </p>
            )}
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleRequestClose}
            aria-label={copy.close_label}
            className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-[#002D62] transition-colors shrink-0 cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          {submitState === 'success' ? (
            <div className="text-center space-y-4 py-2">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={30} />
              </div>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                {copy.success_saved_note}
              </p>

              {context === 'proposal_pdf' && (
                <a
                  href={PROPOSAL_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleOpenPdfClick}
                  className="w-full py-4 bg-[#002D62] hover:bg-blue-900 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg transition-colors"
                >
                  <FileText size={18} /> {copy.open_pdf_btn}
                </a>
              )}

              <a
                href={savedWaUrl || fallbackWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackSimpleEvent('whatsapp_click')}
                className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <MessageCircle size={18} /> {copy.continue_wa_btn}
              </a>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold text-slate-500 hover:text-[#002D62] pt-1 cursor-pointer"
              >
                {copy.close_label}
              </button>
            </div>
          ) : step === 1 ? (
            <form onSubmit={handleNextStep} className="space-y-4" noValidate>
              <div>
                <div className="text-xs font-black text-[#002D62] mb-2.5">
                  {copy.role_prompt}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {roleOptions.map(({ value, label, Icon }) => {
                    const active = role === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        onClick={() => {
                          setRole(value);
                          if (step1Error === 'role') setStep1Error('');
                        }}
                        className={`p-3 sm:p-3.5 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                          active
                            ? 'bg-[#002D62] text-white border-[#002D62] shadow-md'
                            : 'bg-slate-50 text-[#002D62] border-slate-200 hover:border-[#D4AF37]'
                        }`}
                      >
                        <Icon
                          size={18}
                          className={active ? 'text-[#D4AF37] shrink-0' : 'text-[#002D62] shrink-0'}
                        />
                        <span className="text-xs font-black leading-tight">{label}</span>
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
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (step1Error === 'city') setStep1Error('');
                  }}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                />
                {step1Error === 'city' && (
                  <p className="text-[11px] font-bold text-red-600 mt-1.5">{copy.err_city}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#002D62] hover:bg-blue-900 text-white rounded-xl font-black text-sm shadow-md transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {copy.next_btn} <ArrowRight size={17} />
              </button>

              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 text-center pt-0.5">
                <ShieldCheck size={13} className="text-[#D4AF37] shrink-0" />
                <span>{copy.trust_line}</span>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div className="flex items-center justify-between gap-2 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitState('idle');
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-black text-[#002D62] hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <ArrowLeft size={14} /> {copy.back_btn}
                </button>
                <span className="text-[11px] font-bold text-slate-500 truncate">
                  {roleOptions.find((r) => r.value === role)?.label || role} · {city.trim()}
                </span>
              </div>

              <div>
                <input
                  type="text"
                  autoComplete="name"
                  placeholder={copy.name_placeholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (step2Errors.name) setStep2Errors((p) => ({ ...p, name: undefined }));
                  }}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                />
                {step2Errors.name && (
                  <p className="text-[11px] font-bold text-red-600 mt-1">{step2Errors.name}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  placeholder={copy.phone_placeholder}
                  value={phone}
                  onChange={(e) => {
                    setPhone(sanitizePhoneDraft(e.target.value));
                    if (step2Errors.phone) setStep2Errors((p) => ({ ...p, phone: undefined }));
                  }}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 tabular-nums focus:outline-none focus:border-[#002D62]"
                />
                {step2Errors.phone && (
                  <p className="text-[11px] font-bold text-red-600 mt-1">{step2Errors.phone}</p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-600 mb-1.5">
                  <span>{copy.call_time_label}</span>
                  <span className="text-slate-400 font-semibold">{copy.call_time_optional}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {callTimeOptions.map((opt) => {
                    const active = callTime === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setCallTime(active ? '' : opt.value)}
                        className={`py-2 px-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#D4AF37] text-[#002D62] border-[#D4AF37]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#002D62]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitState === 'error' && (
                <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-2.5 text-xs">
                  <div className="flex items-start gap-2 text-red-700 font-bold">
                    <AlertCircle size={15} className="shrink-0 mt-0.5" />
                    <span>{copy.error_title}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => void executeSave()}
                      className="py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-black text-[11px] cursor-pointer"
                    >
                      {copy.try_again_btn}
                    </button>
                    <a
                      href={savedWaUrl || fallbackWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSimpleEvent('whatsapp_click')}
                      className="py-2 bg-emerald-600 text-white rounded-lg font-black text-[11px] inline-flex items-center justify-center gap-1"
                    >
                      <MessageCircle size={13} /> {copy.wa_btn}
                    </a>
                    <a
                      href={`tel:${CALL_NUMBER}`}
                      onClick={() => trackSimpleEvent('call_click')}
                      className="py-2 bg-[#002D62] text-white rounded-lg font-black text-[11px] inline-flex items-center justify-center gap-1"
                    >
                      <Phone size={13} /> {copy.call_btn}
                    </a>
                  </div>
                  {context === 'proposal_pdf' && (
                    <a
                      href={PROPOSAL_PDF_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleOpenPdfClick}
                      className="w-full py-2 bg-white border border-slate-300 text-[#002D62] rounded-lg font-black text-[11px] inline-flex items-center justify-center gap-1.5"
                    >
                      <FileText size={13} /> {copy.open_pdf_btn}
                    </a>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#002D62] hover:bg-blue-900 disabled:opacity-60 text-white rounded-xl font-black text-sm shadow-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" /> {copy.loading_text}
                  </>
                ) : (
                  <>
                    {ctxCopy.cta} <ArrowRight size={17} />
                  </>
                )}
              </button>

              <p className="text-[11px] text-slate-500 text-center leading-snug">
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

              <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1.5 text-center pt-0.5 border-t border-slate-100">
                <ShieldCheck size={13} className="text-[#D4AF37] shrink-0" />
                <span>{copy.trust_line}</span>
              </p>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

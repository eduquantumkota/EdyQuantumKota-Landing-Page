import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Download,
  MessageCircle,
  Phone,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { analyticsTracker } from '../lib/analyticsTracker';
import { WHATSAPP_NUMBER, CALL_NUMBER } from '../constants/faculties';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  openWhatsAppDirect,
} from '../utils/whatsappConversion';

interface LeadMagnetModalProps {
  onClose: () => void;
  downloadUrl: string;
  onOpenPrivacy?: () => void;
  onLeadSubmitted?: () => void;
}

export const LeadMagnetModal: React.FC<LeadMagnetModalProps> = ({
  onClose,
  downloadUrl,
  onOpenPrivacy,
  onLeadSubmitted,
}) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [includePdf, setIncludePdf] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [validationError, setValidationError] = useState('');
  const [savedWaUrl, setSavedWaUrl] = useState('');
  const submittingRef = useRef(false);

  const normalizedPhone = normalizeIndianPhone(phone);
  const isFormFilled =
    name.trim().length >= 2 && city.trim().length >= 2 && Boolean(normalizedPhone);

  const buildWaUrl = (cleanName: string, cleanCity: string, cleanPhone: string) => {
    const msg = encodeURIComponent(
      `Hi G.G. Sir, please check city exclusivity & exact Association Fee for:\nName: ${cleanName}\nCity: ${cleanCity}\nWhatsApp: ${cleanPhone}`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  };

  const triggerPdfDownload = async () => {
    analyticsTracker.trackAction('Downloaded Proposal PDF');
    trackSimpleEvent('proposal_download');
    const filename = 'EduQuantum_Kota_Franchise_Proposal_2027_28.pdf';
    try {
      const response = await fetch(downloadUrl);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    const cleanName = name.trim();
    const cleanCity = city.trim();
    const cleanPhone = normalizeIndianPhone(phone);

    if (cleanName.length < 2) {
      setValidationError('Please enter your full name.');
      return;
    }
    if (cleanCity.length < 2) {
      setValidationError('Please enter your target city or district.');
      return;
    }
    if (!cleanPhone) {
      setValidationError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }

    setValidationError('');
    setSubmitState('idle');
    submittingRef.current = true;
    setIsSubmitting(true);

    const waUrl = buildWaUrl(cleanName, cleanCity, cleanPhone);

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: 'Territory Exclusivity Check',
      source: 'Exit-Intent Territory Modal',
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSubmitState('error');
      return;
    }

    trackFranchiseLeadConversion('exit_popup');
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    onLeadSubmitted?.();

    if (includePdf) {
      void triggerPdfDownload();
    }

    openWhatsAppDirect(waUrl);
  };

  const fallbackWaUrl = buildWaUrl(
    name.trim() || 'Partner',
    city.trim() || 'Not specified',
    normalizedPhone || phone.trim() || 'Not specified'
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#002D62]/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        transition={{ duration: 0.18 }}
        className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-slate-200"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-2 rounded-full bg-white/90 sm:bg-slate-100 text-slate-600 hover:text-[#002D62] transition-colors z-10 shadow-sm sm:shadow-none"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="bg-[#D4AF37] p-6 sm:p-8 md:p-10 flex flex-col justify-center text-[#002D62]">
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-md">
              <ShieldCheck size={24} />
            </div>
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#002D62]/80 mb-1.5 sm:mb-2">
              Academic Session 2027–28
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black leading-tight mb-2 sm:mb-4">
              Check City Exclusivity & Fee Sheet
            </h2>
            <p className="text-xs sm:text-sm font-bold opacity-90 leading-relaxed">
              Verify if your district is open for an exclusive EduQuantum Kota partner center.
            </p>

            <div className="hidden sm:block mt-7 space-y-3">
              {[
                'City Tier Association Fee Breakdown',
                'Advance vs. Premium SIP Comparison',
                'Direct Screening Call with Kota HQ',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs md:text-sm font-black">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            {submitState !== 'success' ? (
              <>
                <h3 className="text-xl font-black text-[#002D62] mb-2">
                  Verify Territory Availability
                </h3>
                <p className="text-slate-500 text-sm mb-5">
                  Receive your city’s exclusivity status and exact setup fee privately on WhatsApp.
                </p>

                <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5" noValidate>
                  <input
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    required
                    minLength={2}
                    autoComplete="address-level2"
                    placeholder="Target City / District"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900"
                  />
                  <input
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel"
                    required
                    placeholder="10-Digit WhatsApp Number"
                    value={phone}
                    onChange={(e) => {
                      setPhone(sanitizePhoneDraft(e.target.value));
                      if (validationError) setValidationError('');
                    }}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900 tabular-nums"
                  />
                  <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={includePdf}
                      onChange={(e) => setIncludePdf(e.target.checked)}
                      className="rounded accent-[#002D62]"
                    />
                    Also download 2027–28 Proposal PDF
                  </label>

                  {validationError && (
                    <p className="text-xs font-bold text-red-600">{validationError}</p>
                  )}

                  {submitState === 'error' && (
                    <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-2.5 text-xs">
                      <div className="flex items-start gap-2 text-red-700 font-bold">
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                        <span>Could not save your enquiry right now. Please try again or reach us directly:</span>
                      </div>
                      <div className="flex gap-2">
                        <a
                          href={savedWaUrl || fallbackWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackSimpleEvent('whatsapp_click')}
                          className="flex-1 py-2 bg-emerald-600 text-white rounded-lg font-black inline-flex items-center justify-center gap-1.5"
                        >
                          <MessageCircle size={14} /> WhatsApp
                        </a>
                        <a
                          href={`tel:${CALL_NUMBER}`}
                          onClick={() => trackSimpleEvent('call_click')}
                          className="flex-1 py-2 bg-[#002D62] text-white rounded-lg font-black inline-flex items-center justify-center gap-1.5"
                        >
                          <Phone size={14} /> Call
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || !isFormFilled}
                    className="w-full py-4 bg-[#002D62] disabled:opacity-50 text-white rounded-xl font-black shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={17} className="animate-spin" /> Submitting...
                      </>
                    ) : (
                      <>
                        Check My City Availability <ArrowRight size={17} />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-slate-500 text-center leading-snug">
                    By submitting, you agree to be contacted about the franchise.{' '}
                    <a
                      href="/privacy"
                      onClick={(e) => {
                        if (onOpenPrivacy) {
                          e.preventDefault();
                          onClose();
                          onOpenPrivacy();
                        }
                      }}
                      className="text-[#002D62] font-bold underline hover:text-[#D4AF37]"
                    >
                      Privacy Policy
                    </a>
                  </p>
                </form>

                <button
                  type="button"
                  onClick={() => void triggerPdfDownload()}
                  className="mt-4 w-full py-2 text-xs font-bold text-[#002D62] hover:text-[#D4AF37] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Download size={14} /> Or download Proposal PDF directly
                </button>
              </>
            ) : (
              <div className="text-center py-6 space-y-4">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 size={34} />
                </motion.div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-black text-[#002D62]">
                    Thank you! Our team will contact you soon.
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm font-medium">
                    Your {city.trim()} availability request has been saved.
                  </p>
                </div>
                <a
                  href={savedWaUrl || fallbackWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackSimpleEvent('whatsapp_click')}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors"
                >
                  <MessageCircle size={17} /> Continue on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs font-bold text-slate-500 hover:text-[#002D62]"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

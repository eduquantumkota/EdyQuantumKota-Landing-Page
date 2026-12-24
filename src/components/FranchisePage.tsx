import React, { useState, useMemo, useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  X,
  ChevronDown,
  ShieldCheck,
  Trophy,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  BRAND_NAME,
  FOUNDER_NICKNAME,
  LEGAL_ENTITY_NAME,
  LOGO_URL,
  WHATSAPP_NUMBER,
  CALL_NUMBER,
} from '../constants/faculties';
import { SIP_MATRIX_ROWS, MatrixValue } from '../constants/franchiseData';
import { analyticsTracker } from '../lib/analyticsTracker';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  openWhatsAppDirect,
} from '../utils/whatsappConversion';
import { getSharedCopy } from '../constants/translations';
import { LeadGateContext, LeadGateExtraMeta } from '../utils/gateTypes';

interface FranchisePageProps {
  onBackHome: () => void;
  onOpenPrivacy: () => void;
  lang?: string;
  onOpenGate: (context: LeadGateContext, extraMeta?: LeadGateExtraMeta) => void;
  onLeadSubmitted?: () => void;
}

const FAQ_ITEMS = [
  {
    q: 'What is the Association & Setup Fee for an EduQuantum Kota center?',
    a: 'Association fee and center setup costs depend on your city tier and chosen format (Advance or Premium SIP). Clear fee structure is shared on request after a brief city availability and profile review.'
  },
  {
    q: 'How does the 15% annual royalty work?',
    a: 'Partners pay a transparent 15% annual royalty on total center revenue. This supports ongoing Kota-standard academic updates, DPPs, test series, CBT platform access, centralized faculty guidance, and brand marketing support.'
  },
  {
    q: 'What is included in the Premium vs Advance partnership model?',
    a: 'Both models include brand rights, infrastructure setup guidance, faculty recruitment & training, study material & student kits, test papers & DPPs, live orientation, printable promotional designs, and the first 100 digital leads. Premium adds emergency faculty replacement & damage-control backup, 6 offline school seminars (vs 2 in Advance), and full E-Learning App access.'
  },
  {
    q: 'How long does it take to launch a city center?',
    a: 'Typical onboarding follows 4 screening stages (Profile Screening, Compliance, Management Interaction, MOU Signing) followed by classroom branding, hiring, and local launch seminars ahead of the 2027–28 Academic Session.'
  }
];

const renderCell = (val: MatrixValue) => {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
        <Check size={14} strokeWidth={3} />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500">
        <X size={14} strokeWidth={3} />
      </span>
    );
  }
  return <span className="text-xs md:text-sm font-black text-[#002D62] tabular-nums">{val}</span>;
};

export const FranchisePage: React.FC<FranchisePageProps> = ({
  onBackHome,
  onOpenPrivacy,
  lang = 'en',
  onOpenGate,
  onLeadSubmitted,
}) => {
  const copy = getSharedCopy(lang);
  const [formData, setFormData] = useState({
    name: '',
    city: '',
    phone: '',
    role: 'School Owner',
    model: 'Premium Model'
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [mobileModel, setMobileModel] = useState<'premium' | 'advance'>('premium');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [savedWaUrl, setSavedWaUrl] = useState('');
  const submittingRef = useRef(false);

  const normalizedPhone = useMemo(() => normalizeIndianPhone(formData.phone), [formData.phone]);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!formData.name || formData.name.trim().length < 2) e.name = 'Enter full name';
    if (!formData.city || formData.city.trim().length < 2) e.city = 'Enter city';
    if (!normalizedPhone) e.phone = 'Enter valid 10-digit Indian mobile number';
    return e;
  }, [formData.name, formData.city, normalizedPhone]);

  const buildWaUrl = (cleanName: string, cleanCity: string, cleanPhone: string) => {
    const msg = encodeURIComponent(
      `*2027–28 Franchise Page Enquiry*\n*Name:* ${cleanName}\n*City:* ${cleanCity}\n*Role:* ${formData.role}\n*Model:* ${formData.model}\n*Phone:* ${cleanPhone}\nPlease share the ${BRAND_NAME} fee structure and partnership details.`
    );
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    if (Object.keys(errors).length > 0 || !normalizedPhone) {
      setTouched({ name: true, city: true, phone: true });
      return;
    }

    const cleanName = formData.name.trim();
    const cleanCity = formData.city.trim();
    const cleanPhone = normalizedPhone;
    const waUrl = buildWaUrl(cleanName, cleanCity, cleanPhone);

    setSubmitState('idle');
    submittingRef.current = true;
    setIsSubmitting(true);

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: `${formData.role} (${formData.model})`,
      source: 'Franchise Page Enquiry Form',
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSubmitState('error');
      return;
    }

    onLeadSubmitted?.();
    trackFranchiseLeadConversion('franchise_page');
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    openWhatsAppDirect(waUrl);
  };

  const fallbackWaUrl = buildWaUrl(
    formData.name.trim() || 'Partner',
    formData.city.trim() || 'Not specified',
    normalizedPhone || formData.phone.trim() || 'Not specified'
  );

  const getInputClass = (field: string) => {
    if (!touched[field]) return 'border-slate-200 focus:border-[#D4AF37]';
    return errors[field] ? 'border-red-500 bg-red-50/30' : 'border-emerald-500 bg-emerald-50/20';
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FDFDFD] text-slate-900">
      {/* Minimal Route Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="container mx-auto px-4 max-w-7xl py-3 flex items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="flex items-center shrink-0"
          >
            <img
              src={LOGO_URL}
              alt={BRAND_NAME}
              className="h-9 md:h-11 object-contain"
              referrerPolicy="no-referrer"
            />
          </a>
          <div className="flex items-center gap-2.5 sm:gap-4 shrink-0">
            <a
              href={`tel:${CALL_NUMBER}`}
              onClick={() => {
                analyticsTracker.trackAction('Clicked Call Button (Franchise Page)');
                trackSimpleEvent('call_click');
              }}
              className="inline-flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-2 rounded-full text-xs font-black hover:bg-emerald-700 transition-colors whitespace-nowrap"
            >
              <Phone size={14} /> Call Now
            </a>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#002D62] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={15} /> <span className="hidden sm:inline">Back to Main Overview</span><span className="sm:hidden">Home</span>
            </button>
          </div>
        </div>
      </header>

      {/* Section 1: Hero + Enquiry Form */}
      <section className="bg-luxury text-white py-12 lg:py-20">
        <div className="container mx-auto px-4 max-w-7xl relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
              <Trophy size={14} /> Academic Session 2027–28 · Franchise Desk
            </p>
            <h1 className="text-3xl sm:text-5xl font-brand font-black leading-tight mb-5">
              Partner With <span className="text-[#D4AF37]">{BRAND_NAME}</span>
            </h1>
            <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-6">
              Launch a turnkey NEET, JEE & Foundation centre or School Integrated Program (SIP) backed by Kota study material, CBT testing, and centralized faculty support led by {FOUNDER_NICKNAME}.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-xs font-bold text-[#D4AF37]">
              <span>Clear fee structure shared on request</span>
              <span className="text-white/30">·</span>
              <span>15% Annual Royalty</span>
              <span className="text-white/30">·</span>
              <span>Advance & Premium Formats</span>
            </div>
          </div>

          <div className="lg:col-span-5 w-full">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-t-[6px] border-[#D4AF37] text-slate-900">
              {submitState === 'success' ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 className="text-2xl font-brand font-black text-[#002D62]">
                    Thank you! Our team will contact you soon.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Your enquiry for {formData.city.trim()} has been received.
                  </p>
                  <a
                    href={savedWaUrl || fallbackWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSimpleEvent('whatsapp_click')}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <MessageCircle size={17} /> Continue on WhatsApp
                  </a>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-brand font-black text-[#002D62] mb-1">
                    Franchise Enquiry Form
                  </h2>
                  <p className="text-xs text-slate-500 mb-5">
                    Clear fee structure shared on request via WhatsApp after territory check.
                  </p>
                  <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5" noValidate>
                    <div>
                      <input
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none text-sm font-semibold ${getInputClass('name')}`}
                      />
                      {touched.name && errors.name && (
                        <p className="text-[11px] font-bold text-red-600 mt-1">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="text"
                        required
                        autoComplete="address-level2"
                        placeholder="City / District"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none text-sm font-semibold ${getInputClass('city')}`}
                      />
                      {touched.city && errors.city && (
                        <p className="text-[11px] font-bold text-red-600 mt-1">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        placeholder="10-Digit WhatsApp Number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: sanitizePhoneDraft(e.target.value) })
                        }
                        className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none text-sm font-semibold tabular-nums ${getInputClass('phone')}`}
                      />
                      {touched.phone && errors.phone && (
                        <p className="text-[11px] font-bold text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-[#002D62] text-xs sm:text-sm"
                      >
                        <option value="School Owner">School Owner</option>
                        <option value="Coaching Owner">Coaching Owner</option>
                        <option value="Investor">Investor</option>
                        <option value="Teacher">Senior Teacher</option>
                      </select>
                      <select
                        value={formData.model}
                        onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                        className="w-full px-3 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none font-bold text-[#002D62] text-xs sm:text-sm"
                      >
                        <option value="Premium Model">Premium Model</option>
                        <option value="Advance Model">Advance Model</option>
                      </select>
                    </div>

                    {submitState === 'error' && (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-3 space-y-2.5 text-xs">
                        <div className="flex items-start gap-2 text-red-700 font-bold">
                          <AlertCircle size={15} className="shrink-0 mt-0.5" />
                          <span>Could not save your enquiry right now. Please try again or contact us directly:</span>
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
                      disabled={isSubmitting}
                      className="w-full bg-[#002D62] disabled:opacity-60 text-white font-black py-4 rounded-xl shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={17} className="animate-spin" /> Submitting...
                        </>
                      ) : (
                        <>
                          Request City Fee & Availability <ArrowRight size={17} />
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-500 text-center leading-snug">
                      By submitting, you agree to be contacted about the franchise.{' '}
                      <a
                        href="/privacy"
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenPrivacy();
                        }}
                        className="text-[#002D62] font-bold underline hover:text-[#D4AF37]"
                      >
                        Privacy Policy
                      </a>
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Premium vs Advance Comparison */}
      <section className="py-16 md:py-20 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
              Model Architecture
            </p>
            <h2 className="text-3xl md:text-4xl font-brand font-black text-[#002D62] mb-3">
              Premium vs. Advance Model Comparison
            </h2>
            <p className="text-sm text-slate-600">
              15% annual royalty applies on total center revenue. Clear fee structure shared on request.
            </p>
          </div>

          <div className="flex md:hidden justify-center mb-5">
            <div className="inline-flex p-1 bg-white border border-slate-200 rounded-xl shadow-sm">
              <button
                type="button"
                onClick={() => setMobileModel('premium')}
                className={`px-5 py-2 rounded-lg text-xs font-black ${
                  mobileModel === 'premium' ? 'bg-[#002D62] text-white' : 'text-slate-600'
                }`}
              >
                Premium Model
              </button>
              <button
                type="button"
                onClick={() => setMobileModel('advance')}
                className={`px-5 py-2 rounded-lg text-xs font-black ${
                  mobileModel === 'advance' ? 'bg-[#002D62] text-white' : 'text-slate-600'
                }`}
              >
                Advance Model
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002D62] text-white">
                  <th className="py-4 px-5 text-xs md:text-sm font-black uppercase tracking-wider">
                    Facilities at Study Centre
                  </th>
                  <th
                    className={`py-4 px-5 text-center text-xs md:text-sm font-black uppercase tracking-wider bg-[#D4AF37] text-[#002D62] ${
                      mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Premium Model
                  </th>
                  <th
                    className={`py-4 px-5 text-center text-xs md:text-sm font-black uppercase tracking-wider ${
                      mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Advance Model
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {SIP_MATRIX_ROWS.map((row, idx) => (
                  <tr key={row.facility} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="py-3.5 px-5 font-bold text-[#002D62]">{row.facility}</td>
                    <td
                      className={`py-3.5 px-5 text-center bg-amber-50/30 ${
                        mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderCell(row.premium)}
                    </td>
                    <td
                      className={`py-3.5 px-5 text-center ${
                        mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderCell(row.advance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: FAQ (Fee, Royalty 15%, What Is Included) */}
      <section className="py-16 md:py-20 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
              <ShieldCheck size={14} className="inline mr-1" /> Partnership Terms FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-brand font-black text-[#002D62]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-black text-sm md:text-base text-[#002D62]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform ${isOpen ? 'rotate-180 text-[#D4AF37]' : 'text-slate-400'}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-xs md:text-sm text-slate-600 leading-relaxed border-t border-slate-200/70 pt-3 bg-white">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Post-FAQ CTA Band */}
      <section className="py-12 md:py-16 bg-[#002D62] text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-3xl font-brand font-black mb-3">
            {copy.cta_band_title}
          </h2>
          <p className="text-xs md:text-sm text-slate-300 mb-7">
            {copy.trust_line}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenGate('fee_structure')}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#D4AF37] hover:bg-amber-400 text-[#002D62] rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copy.cta_band_fee_btn} <ArrowRight size={16} />
            </button>
            <a
              href={`tel:${CALL_NUMBER}`}
              onClick={() => {
                analyticsTracker.trackAction('Clicked Call Button (Franchise CTA Band)');
                trackSimpleEvent('call_click');
              }}
              className="w-full sm:w-auto px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone size={16} /> {copy.cta_band_call_btn}
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: Disclaimer Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12">
        <div className="container mx-auto px-4 max-w-6xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#D4AF37] mb-1">
                {LEGAL_ENTITY_NAME}
              </p>
              <p className="text-xs text-slate-300 flex items-center gap-1.5">
                <MapPin size={13} className="text-[#D4AF37] shrink-0" />
                District Centre - Jawahar Nagar, Kota (Rajasthan) - 324005
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-5 self-start md:self-center">
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPrivacy();
                }}
                className="text-xs font-black text-slate-300 hover:text-[#D4AF37] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="text-xs font-black text-white hover:text-[#D4AF37] transition-colors"
              >
                Return to Home Page
              </a>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-400">
            Disclaimer: Financial estimates, payback timeframes, and unit economics figures shown on this platform are illustrative only based on stated assumptions and are not an income or profit guarantee. Individual center outcomes vary by city, admissions, fee structure, and local operating expenses. Exact commercial terms, 15% annual royalty provisions, and city-tier association fees are governed strictly by the executed franchise agreement.
          </p>
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
            © 2026 {LEGAL_ENTITY_NAME}. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
};

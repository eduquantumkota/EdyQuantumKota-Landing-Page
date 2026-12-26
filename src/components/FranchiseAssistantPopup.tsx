import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Send,
  MapPin,
  Phone,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import {
  BiText,
  PopupLang,
  POPUP_COPY,
  INTENT_OPTIONS,
  STUDENT_COUNT_OPTIONS,
  OTHER_TALK_OPTIONS,
  TIMELINE_OPTIONS,
  BUDGET_OPTIONS,
  QualificationStep,
  IntentChoice,
  SimpleChoice,
  buildStructuredNotes,
} from '../constants/assistantFlow';
import { BRAND_NAME, WHATSAPP_NUMBER, CALL_NUMBER } from '../constants/faculties';
import { analyticsTracker } from '../lib/analyticsTracker';
import { normalizeIndianPhone, sanitizePhoneDraft } from '../utils/phone';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  openWhatsAppDirect,
} from '../utils/whatsappConversion';
import { markLeadSubmitted } from '../utils/gateTypes';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: BiText;
}

interface FranchiseAssistantPopupProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  initialLang?: string;
  onLeadSubmitted?: () => void;
  onOpenPrivacy?: () => void;
  hideLauncherMobile?: boolean;
}

const makeId = () => `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

const TOTAL_FRANCHISE_STEPS = 6;

const getStepNumber = (step: QualificationStep): number => {
  switch (step) {
    case 'intent':
      return 1;
    case 'city':
      return 2;
    case 'students':
      return 3;
    case 'otherTalk':
      return 4;
    case 'timeline':
      return 5;
    case 'budget':
      return 6;
    default:
      return TOTAL_FRANCHISE_STEPS;
  }
};

export const FranchiseAssistantPopup: React.FC<FranchiseAssistantPopupProps> = ({
  isOpen,
  onOpen,
  onClose,
  initialLang = 'en',
  onLeadSubmitted,
  onOpenPrivacy,
  hideLauncherMobile = false,
}) => {
  const [lang, setLang] = useState<PopupLang>(() =>
    initialLang === 'hi' ? 'hinglish' : 'en'
  );
  const [step, setStep] = useState<QualificationStep>('intent');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  const [selectedIntent, setSelectedIntent] = useState<IntentChoice | null>(null);
  const [city, setCity] = useState('');
  const [students, setStudents] = useState('');
  const [otherTalk, setOtherTalk] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');

  // Form fields
  const [cityDraft, setCityDraft] = useState('');
  const [cityError, setCityError] = useState('');

  const [name, setName] = useState('');
  const [institute, setInstitute] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, keyof typeof POPUP_COPY | ''>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [savedWaUrl, setSavedWaUrl] = useState('');
  const [isPageInputFocused, setIsPageInputFocused] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasBootedRef = useRef(false);
  const typingTimerRef = useRef<number | null>(null);
  const submittingRef = useRef(false);

  const clearTypingTimer = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  const resetChat = () => {
    clearTypingTimer();
    setStep('intent');
    setSelectedIntent(null);
    setCity('');
    setCityDraft('');
    setCityError('');
    setStudents('');
    setOtherTalk('');
    setTimeline('');
    setBudget('');
    setName('');
    setInstitute('');
    setPhone('');
    setReason('');
    setFormErrors({});
    setSaveError(false);
    setSavedWaUrl('');
    setIsSubmitting(false);
    submittingRef.current = false;
    setIsTyping(false);
    setMessages([
      {
        id: makeId(),
        sender: 'bot',
        text: POPUP_COPY.greeting,
      },
    ]);
  };

  useEffect(() => {
    if (!hasBootedRef.current) {
      hasBootedRef.current = true;
      setMessages([
        {
          id: makeId(),
          sender: 'bot',
          text: POPUP_COPY.greeting,
        },
      ]);
    }
    return () => clearTypingTimer();
  }, []);

  useEffect(() => {
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setIsPageInputFocused(true);
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        const tag = active?.tagName;
        setIsPageInputFocused(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT');
      }, 120);
    };
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [messages, isTyping, step, isOpen]);

  const botReplyAndAdvance = (
    botTexts: BiText[],
    nextStep: QualificationStep,
    delayMs = 300
  ) => {
    clearTypingTimer();
    setIsTyping(true);
    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        ...botTexts.map((text) => ({ id: makeId(), sender: 'bot' as const, text })),
      ]);
      setStep(nextStep);
    }, delayMs);
  };

  const handleIntentSelect = (choice: IntentChoice) => {
    if (isTyping) return;
    setSelectedIntent(choice);
    analyticsTracker.trackAction(`Assistant Intent: ${choice.dashboardTag}`);
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text: choice.label }]);

    if (choice.isFranchise) {
      botReplyAndAdvance([choice.reply, POPUP_COPY.askCity], 'city');
    } else {
      botReplyAndAdvance([choice.reply], 'nonFranchiseContact');
    }
  };

  const handleCitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isTyping) return;
    const cleaned = cityDraft.trim();
    if (cleaned.length < 2) {
      setCityError('cityError');
      return;
    }
    setCityError('');
    setCity(cleaned);
    analyticsTracker.trackAction('Assistant Entered City');
    setMessages((prev) => [
      ...prev,
      { id: makeId(), sender: 'user', text: { en: cleaned, hinglish: cleaned } },
    ]);
    botReplyAndAdvance(
      [
        {
          en: `${POPUP_COPY.askStudentsPrefix.en} ${cleaned}${POPUP_COPY.askStudentsSuffix.en}`,
          hinglish: `${POPUP_COPY.askStudentsPrefix.hinglish} ${cleaned}${POPUP_COPY.askStudentsSuffix.hinglish}`,
        },
      ],
      'students'
    );
  };

  const handleStudentSelect = (choice: SimpleChoice) => {
    if (isTyping) return;
    setStudents(choice.dashboardValue);
    analyticsTracker.trackAction(`Assistant Students: ${choice.dashboardValue}`);
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text: choice.label }]);
    botReplyAndAdvance([choice.reply, POPUP_COPY.askOtherTalk], 'otherTalk');
  };

  const handleOtherTalkSelect = (choice: SimpleChoice) => {
    if (isTyping) return;
    setOtherTalk(choice.dashboardValue);
    analyticsTracker.trackAction('Assistant Answered Other Talk');
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text: choice.label }]);
    botReplyAndAdvance([choice.reply, POPUP_COPY.askTimeline], 'timeline');
  };

  const handleTimelineSelect = (choice: SimpleChoice) => {
    if (isTyping) return;
    setTimeline(choice.dashboardValue);
    analyticsTracker.trackAction(`Assistant Timeline: ${choice.dashboardValue}`);
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text: choice.label }]);
    botReplyAndAdvance([choice.reply, POPUP_COPY.askBudget], 'budget');
  };

  const handleBudgetSelect = (choice: SimpleChoice) => {
    if (isTyping) return;
    setBudget(choice.dashboardValue);
    analyticsTracker.trackAction(`Assistant Budget: ${choice.dashboardValue}`);
    setMessages((prev) => [...prev, { id: makeId(), sender: 'user', text: choice.label }]);
    botReplyAndAdvance([choice.reply, POPUP_COPY.askContact], 'contact');
  };

  const buildWaUrl = (
    cleanName: string,
    cleanCity: string,
    cleanPhone: string,
    cleanInstitute: string,
    cleanReason: string,
    isFranchise: boolean,
    dashboardTag: string
  ) => {
    const waText = isFranchise
      ? [
          `*New Franchise Inquiry (Chatbot - ${lang === 'en' ? 'EN' : 'Hinglish'})*`,
          `*Name:* ${cleanName}`,
          `*Institute / School:* ${cleanInstitute || 'New Center'}`,
          `*City:* ${cleanCity}`,
          `*Mobile:* ${cleanPhone}`,
          `*Current Students:* ${students || 'N/A'}`,
          `*Other Franchise Talk?:* ${otherTalk || 'N/A'}`,
          `*Start Timeline:* ${timeline || 'N/A'}`,
          `*Budget:* ${budget || 'N/A'}`,
          `Please share ${BRAND_NAME} franchise details.`,
        ].join('\n')
      : [
          `*New Website Inquiry (${dashboardTag})*`,
          `*Name:* ${cleanName}`,
          `*City:* ${cleanCity}`,
          `*Mobile:* ${cleanPhone}`,
          cleanReason ? `*Message:* ${cleanReason}` : '',
          `Please contact me.`,
        ]
          .filter(Boolean)
          .join('\n');

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting || !selectedIntent) return;

    const cleanName = name.trim();
    const cleanCity = city.trim();
    const cleanInstitute = institute.trim();
    const cleanPhone = normalizeIndianPhone(phone);
    const cleanReason = reason.trim();

    const errs: Record<string, keyof typeof POPUP_COPY | ''> = {};
    if (cleanName.length < 2) errs.name = 'errName';
    if (cleanCity.length < 2) errs.city = 'errCity';
    if (!cleanPhone) {
      errs.phone = 'errPhone';
    }

    if (Object.keys(errs).length > 0 || !cleanPhone) {
      setFormErrors(errs);
      return;
    }

    setFormErrors({});
    setSaveError(false);
    submittingRef.current = true;
    setIsSubmitting(true);

    const isFranchise = selectedIntent.isFranchise;
    const roleTag = isFranchise
      ? cleanInstitute
        ? `Franchise Lead | ${cleanInstitute}`.slice(0, 80)
        : 'Franchise Lead'
      : selectedIntent.dashboardTag;

    const structuredNotes = buildStructuredNotes({
      intentTag: selectedIntent.dashboardTag,
      isFranchise,
      institute: cleanInstitute,
      students,
      otherTalk,
      timeline,
      budget,
      reason: cleanReason,
    });

    const waUrl = buildWaUrl(
      cleanName,
      cleanCity,
      cleanPhone,
      cleanInstitute,
      cleanReason,
      isFranchise,
      selectedIntent.dashboardTag
    );

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: roleTag,
      source: 'Assistant Chatbot Popup',
      notes: structuredNotes,
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSaveError(true);
      return;
    }

    if (typeof window !== 'undefined') {
      localStorage.setItem('modalShown2026', 'true');
    }
    markLeadSubmitted();

    if (onLeadSubmitted) onLeadSubmitted();

    setSavedWaUrl(waUrl);

    // Only franchise leads trigger Google Ads conversion + GA4 generate_lead
    if (isFranchise) {
      trackFranchiseLeadConversion('chatbot', () => {
        openWhatsAppDirect(waUrl);
      });
    } else {
      openWhatsAppDirect(waUrl);
    }

    const userSummary = isFranchise
      ? `${cleanName} · ${cleanInstitute || (lang === 'en' ? 'New Center' : 'Naya Center')} · ${cleanCity} · ${cleanPhone}`
      : `${cleanName} · ${cleanCity} · ${cleanPhone}`;

    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        sender: 'user',
        text: { en: userSummary, hinglish: userSummary },
      },
      {
        id: makeId(),
        sender: 'bot',
        text: {
          en: 'Thank you! Our team will contact you soon.',
          hinglish: 'Thank you! Our team will contact you soon.',
        },
      },
    ]);

    setStep('done');
  };

  const currentFallbackWaUrl = buildWaUrl(
    name.trim() || 'Partner',
    city.trim() || 'Not specified',
    normalizeIndianPhone(phone) || phone.trim() || 'Not specified',
    institute.trim(),
    reason.trim(),
    selectedIntent?.isFranchise ?? true,
    selectedIntent?.dashboardTag || 'Website Inquiry'
  );

  return (
    <>
      {/* Persistent Bottom-Left Launcher (small round icon on mobile, pill on desktop; hidden on mobile when obscured/typing) */}
      {!isOpen && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => {
            analyticsTracker.trackAction('Opened Assistant Chatbot Popup');
            onOpen();
          }}
          aria-label="Open Franchise Chat Guide"
          className={`fixed bottom-[76px] md:bottom-8 left-3 md:left-8 z-[89] bg-[#002D62] hover:bg-blue-900 text-white border-2 border-[#D4AF37] rounded-full h-11 w-11 p-0 justify-center md:h-auto md:w-auto md:px-4 md:py-3 shadow-2xl items-center gap-2 transition-transform hover:scale-105 cursor-pointer ${
            isPageInputFocused || hideLauncherMobile ? 'hidden md:flex' : 'flex'
          }`}
        >
          <span className="relative flex h-6 w-6 rounded-full bg-white items-center justify-center shrink-0 overflow-hidden p-0.5">
            <img src="./favicon-64.png" alt="Q" className="h-full w-full object-contain" />
            <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
          </span>
          <span className="hidden md:inline text-xs font-black whitespace-nowrap">
            {POPUP_COPY.launcher[lang]}
          </span>
        </motion.button>
      )}

      {/* Bilingual EN / Hinglish Qualification Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[110] flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-[#002D62]/65 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 36, scale: 0.98 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              role="dialog"
              aria-modal="true"
              aria-label="EduQuantum Franchise Guide"
              className="relative w-full md:max-w-[440px] h-[86dvh] md:h-[620px] max-h-[86dvh] bg-white rounded-t-[26px] md:rounded-[26px] shadow-2xl flex flex-col overflow-hidden border border-slate-200"
            >
              {/* Header with instant EN / HI-EN toggle */}
              <div className="bg-[#002D62] text-white px-4 py-3.5 shrink-0 border-b border-white/10">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative h-9 w-9 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                      <img
                        src="./favicon-64.png"
                        alt="EduQuantum"
                        className="h-full w-full object-contain"
                      />
                      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-500 ring-2 ring-[#002D62]" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-black leading-tight truncate">
                        EduQuantum Kota
                      </div>
                      <div className="text-[11px] font-semibold text-slate-300 truncate">
                        {selectedIntent?.isFranchise === false
                          ? POPUP_COPY.headerSubNonFranchise[lang]
                          : step === 'done'
                          ? POPUP_COPY.headerSubDone[lang]
                          : `${POPUP_COPY.headerStepPrefix[lang]} ${getStepNumber(step)} / ${TOTAL_FRANCHISE_STEPS}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {/* EN / Hinglish instant switch (keeps full conversation intact) */}
                    <div
                      className="flex items-center bg-white/10 rounded-lg p-0.5 border border-white/15"
                      role="group"
                      aria-label="Choose chat language"
                    >
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-2 py-1 rounded-md text-[10px] font-black transition-colors cursor-pointer ${
                          lang === 'en'
                            ? 'bg-[#D4AF37] text-[#002D62]'
                            : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        EN
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('hinglish')}
                        className={`px-2 py-1 rounded-md text-[10px] font-black transition-colors cursor-pointer ${
                          lang === 'hinglish'
                            ? 'bg-[#D4AF37] text-[#002D62]'
                            : 'text-slate-200 hover:text-white'
                        }`}
                      >
                        HI-EN
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={resetChat}
                      title={lang === 'en' ? 'Restart chat' : 'Dobara shuru karein'}
                      aria-label="Restart chat"
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
                    >
                      <RotateCcw size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close chat popup"
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>

                {/* Progress Bar (for Franchise path) */}
                {selectedIntent?.isFranchise !== false && step !== 'done' && (
                  <div className="mt-2.5 h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.round((getStepNumber(step) / TOTAL_FRANCHISE_STEPS) * 100)}%`,
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Chat Thread */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-[13.5px] leading-relaxed font-medium shadow-sm ${
                        msg.sender === 'user'
                          ? 'bg-[#002D62] text-white rounded-br-sm'
                          : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                      }`}
                    >
                      {msg.text[lang]}
                    </div>
                  </div>
                ))}

                {/* Typing dots */}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.2s]" />
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.1s]" />
                      <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce" />
                    </div>
                  </div>
                )}

                {/* STEP 1: Intent Screening */}
                {!isTyping && step === 'intent' && (
                  <div className="space-y-2 pt-1">
                    {INTENT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleIntentSelect(opt)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-white hover:bg-[#002D62] text-[#002D62] hover:text-white border-2 border-[#002D62]/15 hover:border-[#002D62] font-bold text-[13px] transition-colors flex items-center justify-between gap-2 shadow-sm cursor-pointer"
                      >
                        <span>{opt.label[lang]}</span>
                        <ArrowRight size={15} className="shrink-0 opacity-75" />
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP 2: City Text Input */}
                {!isTyping && step === 'city' && (
                  <form
                    onSubmit={handleCitySubmit}
                    className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm space-y-2.5"
                  >
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <MapPin size={13} className="text-[#D4AF37]" /> {POPUP_COPY.cityLabel[lang]}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={cityDraft}
                        onChange={(e) => {
                          setCityDraft(e.target.value);
                          if (cityError) setCityError('');
                        }}
                        placeholder={POPUP_COPY.cityPlaceholder[lang]}
                        autoFocus
                        className="flex-1 min-w-0 px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      <button
                        type="submit"
                        aria-label="Send city"
                        className="px-4 py-2.5 bg-[#002D62] hover:bg-blue-900 text-white rounded-xl font-black text-xs inline-flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        <Send size={14} /> {POPUP_COPY.cityNext[lang]}
                      </button>
                    </div>
                    {cityError && (
                      <p className="text-[11px] font-bold text-red-600">
                        {POPUP_COPY.cityError[lang]}
                      </p>
                    )}
                  </form>
                )}

                {/* STEP 3: Current Student Count */}
                {!isTyping && step === 'students' && (
                  <div className="space-y-2 pt-1">
                    {STUDENT_COUNT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleStudentSelect(opt)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-white hover:bg-[#002D62] text-[#002D62] hover:text-white border-2 border-[#002D62]/15 hover:border-[#002D62] font-bold text-[13px] transition-colors flex items-center justify-between gap-2 shadow-sm cursor-pointer"
                      >
                        <span>{opt.label[lang]}</span>
                        <ArrowRight size={15} className="shrink-0 opacity-75" />
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP 4: Other Franchise Talk */}
                {!isTyping && step === 'otherTalk' && (
                  <div className="space-y-2 pt-1">
                    {OTHER_TALK_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleOtherTalkSelect(opt)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-white hover:bg-[#002D62] text-[#002D62] hover:text-white border-2 border-[#002D62]/15 hover:border-[#002D62] font-bold text-[13px] transition-colors flex items-center justify-between gap-2 shadow-sm cursor-pointer"
                      >
                        <span>{opt.label[lang]}</span>
                        <ArrowRight size={15} className="shrink-0 opacity-75" />
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP 5: Timeline */}
                {!isTyping && step === 'timeline' && (
                  <div className="space-y-2 pt-1">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleTimelineSelect(opt)}
                        className="w-full text-left px-4 py-3 rounded-xl bg-white hover:bg-[#002D62] text-[#002D62] hover:text-white border-2 border-[#002D62]/15 hover:border-[#002D62] font-bold text-[13px] transition-colors flex items-center justify-between gap-2 shadow-sm cursor-pointer"
                      >
                        <span>{opt.label[lang]}</span>
                        <ArrowRight size={15} className="shrink-0 opacity-75" />
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP 6: Budget */}
                {!isTyping && step === 'budget' && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {BUDGET_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleBudgetSelect(opt)}
                        className="px-3 py-3.5 rounded-xl bg-white hover:bg-[#002D62] text-[#002D62] hover:text-white border-2 border-[#002D62]/15 hover:border-[#002D62] font-black text-[13px] text-center transition-colors shadow-sm cursor-pointer"
                      >
                        {opt.label[lang]}
                      </button>
                    ))}
                  </div>
                )}

                {/* STEP 7: Franchise Contact Form */}
                {!isTyping && step === 'contact' && (
                  <form
                    onSubmit={(e) => void handleFinalSubmit(e)}
                    className="bg-white rounded-2xl border-2 border-[#D4AF37]/60 p-4 shadow-md space-y-2.5"
                    noValidate
                  >
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#002D62]">
                      {POPUP_COPY.contactHeading[lang]}
                    </div>

                    <div>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder={POPUP_COPY.namePlaceholder[lang]}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formErrors.name) setFormErrors((p) => ({ ...p, name: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.name && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.name][lang]}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="text"
                        autoComplete="organization"
                        placeholder={POPUP_COPY.institutePlaceholder[lang]}
                        value={institute}
                        onChange={(e) => setInstitute(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                    </div>

                    <div>
                      <input
                        type="text"
                        autoComplete="address-level2"
                        placeholder={POPUP_COPY.cityFieldPlaceholder[lang]}
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (formErrors.city) setFormErrors((p) => ({ ...p, city: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.city && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.city][lang]}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder={POPUP_COPY.phonePlaceholder[lang]}
                        value={phone}
                        onChange={(e) => {
                          setPhone(sanitizePhoneDraft(e.target.value));
                          if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.phone && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.phone][lang]}
                        </p>
                      )}
                    </div>

                    {saveError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-2.5 space-y-2 text-[11px]">
                        <div className="flex items-start gap-1.5 text-red-700 font-bold">
                          <AlertCircle size={13} className="shrink-0 mt-0.5" />
                          <span>Could not save right now. Please try again or reach us directly:</span>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={savedWaUrl || currentFallbackWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackSimpleEvent('whatsapp_click')}
                            className="flex-1 py-1.5 bg-emerald-600 text-white rounded-lg font-black inline-flex items-center justify-center gap-1"
                          >
                            <MessageCircle size={12} /> WhatsApp
                          </a>
                          <a
                            href={`tel:${CALL_NUMBER}`}
                            onClick={() => trackSimpleEvent('call_click')}
                            className="flex-1 py-1.5 bg-[#002D62] text-white rounded-lg font-black inline-flex items-center justify-center gap-1"
                          >
                            <Phone size={12} /> Call
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs inline-flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <MessageCircle size={15} />}
                      {isSubmitting
                        ? POPUP_COPY.submitFranchiseLoading[lang]
                        : POPUP_COPY.submitFranchise[lang]}
                    </button>
                    <p className="text-[10px] text-slate-500 text-center leading-snug">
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
                )}

                {/* BRANCH A: Non-Franchise Short Contact Form */}
                {!isTyping && step === 'nonFranchiseContact' && (
                  <form
                    onSubmit={(e) => void handleFinalSubmit(e)}
                    className="bg-white rounded-2xl border border-slate-300 p-4 shadow-md space-y-2.5"
                    noValidate
                  >
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#002D62]">
                      {selectedIntent?.dashboardTag || POPUP_COPY.contactHeading[lang]}
                    </div>

                    <div>
                      <input
                        type="text"
                        autoComplete="name"
                        placeholder={POPUP_COPY.namePlaceholder[lang]}
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (formErrors.name) setFormErrors((p) => ({ ...p, name: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.name && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.name][lang]}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="text"
                        autoComplete="address-level2"
                        placeholder={POPUP_COPY.cityFieldPlaceholder[lang]}
                        value={city}
                        onChange={(e) => {
                          setCity(e.target.value);
                          if (formErrors.city) setFormErrors((p) => ({ ...p, city: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.city && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.city][lang]}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        placeholder={POPUP_COPY.phonePlainPlaceholder[lang]}
                        value={phone}
                        onChange={(e) => {
                          setPhone(sanitizePhoneDraft(e.target.value));
                          if (formErrors.phone) setFormErrors((p) => ({ ...p, phone: '' }));
                        }}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                      {formErrors.phone && (
                        <p className="text-[10px] font-bold text-red-600 mt-1">
                          {POPUP_COPY[formErrors.phone][lang]}
                        </p>
                      )}
                    </div>

                    <div>
                      <input
                        type="text"
                        placeholder={POPUP_COPY.reasonPlaceholder[lang]}
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-900 focus:outline-none focus:border-[#002D62]"
                      />
                    </div>

                    {saveError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 p-2.5 space-y-2 text-[11px]">
                        <div className="flex items-start gap-1.5 text-red-700 font-bold">
                          <AlertCircle size={13} className="shrink-0 mt-0.5" />
                          <span>Could not save right now. Please try again or reach us directly:</span>
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={savedWaUrl || currentFallbackWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackSimpleEvent('whatsapp_click')}
                            className="flex-1 py-1.5 bg-emerald-600 text-white rounded-lg font-black inline-flex items-center justify-center gap-1"
                          >
                            <MessageCircle size={12} /> WhatsApp
                          </a>
                          <a
                            href={`tel:${CALL_NUMBER}`}
                            onClick={() => trackSimpleEvent('call_click')}
                            className="flex-1 py-1.5 bg-[#002D62] text-white rounded-lg font-black inline-flex items-center justify-center gap-1"
                          >
                            <Phone size={12} /> Call
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-[#002D62] hover:bg-blue-900 text-white rounded-xl font-black text-xs inline-flex items-center justify-center gap-2 shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <MessageCircle size={15} />}
                      {isSubmitting
                        ? POPUP_COPY.submitOtherLoading[lang]
                        : POPUP_COPY.submitOther[lang]}
                    </button>
                    <p className="text-[10px] text-slate-500 text-center leading-snug">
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
                )}

                {/* DONE STATE */}
                {step === 'done' && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-2.5">
                    <CheckCircle2 size={30} className="text-emerald-600 mx-auto" />
                    <div className="text-sm font-black text-emerald-900">
                      Thank you! Our team will contact you soon.
                    </div>
                    <p className="text-xs text-emerald-800 leading-relaxed">
                      {POPUP_COPY.doneDesc[lang]}
                    </p>
                    <a
                      href={savedWaUrl || currentFallbackWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackSimpleEvent('whatsapp_click')}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle size={14} /> Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2 bg-[#002D62] text-white rounded-xl text-xs font-black cursor-pointer"
                    >
                      {POPUP_COPY.doneBtn[lang]}
                    </button>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Clean Footer */}
              <div className="px-4 py-2 bg-white border-t border-slate-200 text-center text-[10px] font-bold text-slate-500 shrink-0">
                {POPUP_COPY.footer[lang]}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

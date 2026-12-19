import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  Download,
  CheckCircle2,
  MessageCircle,
  LayoutGrid,
  Sparkles,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  ASSISTANT_TOPICS,
  ALL_TOPIC_ORDER,
  PERSONA_OPTIONS,
  AssistantLang,
  AssistantTopicId,
  PersonaOption,
} from '../constants/assistantFlow';
import { BRAND_NAME, PROPOSAL_PDF_URL, WHATSAPP_NUMBER } from '../constants/faculties';
import { analyticsTracker } from '../lib/analyticsTracker';
import { sendEnquiryAndOpenWhatsApp } from '../utils/whatsappConversion';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  topicId?: AssistantTopicId;
  showPersonas?: boolean;
  showTopicMenu?: boolean;
  followUpIds?: AssistantTopicId[];
  showFormPrompt?: boolean;
}

interface FranchiseAssistantPopupProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  initialLang?: string;
  onLeadSubmitted?: () => void;
}

const makeId = () => `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export const FranchiseAssistantPopup: React.FC<FranchiseAssistantPopupProps> = ({
  isOpen,
  onOpen,
  onClose,
  initialLang = 'en',
  onLeadSubmitted,
}) => {
  const [lang, setLang] = useState<AssistantLang>(() =>
    initialLang === 'hi' ? 'hinglish' : 'en'
  );
  const [persona, setPersona] = useState<PersonaOption | null>(null);
  const [visitedTopics, setVisitedTopics] = useState<AssistantTopicId[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    institute: '',
    city: '',
    phone: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const endRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialize welcome message whenever chat starts empty
  const resetConversation = (targetLang: AssistantLang = lang) => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setPersona(null);
    setVisitedTopics([]);
    setShowForm(false);
    setSubmitted(false);
    setIsTyping(false);
    setTouched({});
    setMessages([
      {
        id: makeId(),
        sender: 'bot',
        text:
          targetLang === 'hinglish'
            ? 'Namaste! Main EduQuantum Kota ka 2027–28 Franchise Guide hoon. Mere paas poore 8-page proposal PDF ki exact jaankari hai. Pehle batayein — aap kis role mein interested hain?'
            : 'Hi! I’m your EduQuantum Kota 2027–28 Franchise Guide, trained on our complete 8-page Proposal PDF. First, which best describes you?',
        showPersonas: true,
      },
    ]);
  };

  useEffect(() => {
    if (messages.length === 0) {
      resetConversation(lang);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  // Scroll smoothly to latest message or form when updated
  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 80);
    return () => clearTimeout(t);
  }, [messages, isTyping, showForm, submitted, isOpen]);

  const queueBotMessage = (msg: Omit<ChatMessage, 'id' | 'sender'>, delayMs = 340) => {
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    setIsTyping(true);
    typingTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { ...msg, id: makeId(), sender: 'bot' }]);
    }, delayMs);
  };

  const handleSelectPersona = (option: PersonaOption) => {
    if (isTyping) return;
    setPersona(option);
    setShowForm(false);
    analyticsTracker.trackAction(`Assistant Persona: ${option.roleValue}`);
    setMessages((prev) => [
      ...prev,
      { id: makeId(), sender: 'user', text: option.label[lang] },
    ]);
    queueBotMessage({
      text: option.reply[lang],
      showTopicMenu: true,
    });
  };

  const handleSelectTopic = (topicId: AssistantTopicId) => {
    if (isTyping) return;
    const topic = ASSISTANT_TOPICS[topicId];
    setShowForm(false);
    setVisitedTopics((prev) => (prev.includes(topicId) ? prev : [...prev, topicId]));
    analyticsTracker.trackAction(`Assistant Topic: ${topic.id}`);
    setMessages((prev) => [
      ...prev,
      { id: makeId(), sender: 'user', text: topic.questionBubble[lang] },
    ]);
    queueBotMessage({
      topicId,
      followUpIds: topic.followUps,
      showFormPrompt: true,
    });
  };

  const handleShowAllTopics = () => {
    if (isTyping) return;
    setShowForm(false);
    setMessages((prev) => [
      ...prev,
      {
        id: makeId(),
        sender: 'bot',
        text:
          lang === 'hinglish'
            ? 'Aur kya jaanna chahte hain? Niche se koi bhi topic chunein:'
            : 'Here are all key topics from our 2027–28 Proposal PDF:',
        showTopicMenu: true,
      },
    ]);
  };

  const handleOpenForm = () => {
    if (isTyping) return;
    setShowForm(true);
    analyticsTracker.trackAction('Assistant Opened Lead Form');
  };

  const handleToggleLang = (next: AssistantLang) => {
    if (next === lang) return;
    setLang(next);
    analyticsTracker.trackAction(`Assistant Lang: ${next}`);
    // Update greeting text smoothly if user hasn't started yet
    if (messages.length === 1 && messages[0].showPersonas) {
      resetConversation(next);
    }
  };

  const handleDownloadPdf = async () => {
    analyticsTracker.trackAction('Assistant Downloaded Proposal PDF');
    const filename = 'EduQuantum_Kota_Franchise_Proposal_2027_28.pdf';
    try {
      const response = await fetch(PROPOSAL_PDF_URL);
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
      link.href = PROPOSAL_PDF_URL;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (formData.name.trim().length < 2) e.name = 'Enter full name';
    if (formData.institute.trim().length < 2) e.institute = 'Enter institute / school name';
    if (formData.city.trim().length < 2) e.city = 'Enter city / district';
    if (!/^\d{10}$/.test(formData.phone)) e.phone = 'Enter 10-digit WhatsApp number';
    return e;
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, institute: true, city: true, phone: true });
      return;
    }

    const roleLabel = persona ? persona.roleValue : 'Partner';
    const combinedRole = `${roleLabel} | ${formData.institute.trim()}`.slice(0, 80);
    const exploredSummary =
      visitedTopics.length > 0
        ? visitedTopics.map((id) => ASSISTANT_TOPICS[id].shortLabel.en).join(', ')
        : 'General Franchise Enquiry';

    setSubmitted(true);
    try {
      localStorage.setItem('modalShown2026', 'true');
    } catch {
      // ignore storage errors
    }
    onLeadSubmitted?.();

    void analyticsTracker.submitPartnerLead({
      name: formData.name.trim(),
      city: formData.city.trim(),
      phone: formData.phone,
      role: combinedRole,
      source: 'AI Franchise Assistant Popup',
    });

    const msg = encodeURIComponent(
      `*New 2027–28 Franchise Enquiry (Assistant Guide)*\n*Name:* ${formData.name.trim()}\n*Institute:* ${formData.institute.trim()}\n*City:* ${formData.city.trim()}\n*Role:* ${roleLabel}\n*WhatsApp:* ${formData.phone}\n*Interested Topics:* ${exploredSummary}\nPlease share city availability & exact Association Fee for ${BRAND_NAME}.`
    );

    sendEnquiryAndOpenWhatsApp(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`);
  };

  const getInputClass = (field: string) => {
    if (!touched[field]) return 'border-slate-200 focus:border-[#D4AF37]';
    return errors[field] ? 'border-red-500 bg-red-50/40' : 'border-emerald-500 bg-emerald-50/20';
  };

  return (
    <>
      {/* Subtle Bottom-Left Launcher Pill (Non-overlapping with right CTAs & mobile sticky bar) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => {
            analyticsTracker.trackAction('Opened Franchise Assistant');
            onOpen();
          }}
          aria-label="Open Franchise Guide"
          className="fixed bottom-[76px] md:bottom-8 left-3 md:left-8 z-[89] inline-flex items-center gap-2 bg-[#002D62] text-white pl-2 pr-3.5 sm:pr-4 py-2 rounded-full shadow-2xl border-2 border-[#D4AF37] hover:scale-105 transition-transform"
        >
          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white flex items-center justify-center p-1 shrink-0">
            <img src="./favicon-64.png" alt="Q" className="w-full h-full object-contain" />
          </span>
          <span className="text-[11px] sm:text-xs font-black whitespace-nowrap">
            {lang === 'hinglish' ? 'Franchise Guide' : 'Ask Franchise Guide'}
          </span>
        </button>
      )}

      {/* Animated Assistant Chat Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-end sm:items-center justify-center sm:p-4 bg-[#002D62]/65 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) onClose();
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full sm:max-w-lg h-[88vh] sm:h-[640px] sm:max-h-[90vh] bg-slate-50 rounded-t-3xl sm:rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            >
              {/* Sticky Header */}
              <div className="bg-[#002D62] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-b-2 border-[#D4AF37]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0 shadow-sm">
                    <img
                      src="./favicon-64.png"
                      alt={BRAND_NAME}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-brand font-black text-sm sm:text-base leading-tight truncate flex items-center gap-1.5">
                      <span>EduQuantum Guide</span>
                      <Sparkles size={13} className="text-[#D4AF37] shrink-0" />
                    </div>
                    <div className="text-[10px] font-semibold text-slate-300 truncate">
                      2027–28 Proposal Assistant · Instant Answers
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {/* EN / Hinglish Toggle */}
                  <div className="inline-flex rounded-lg bg-white/10 p-0.5 border border-white/15">
                    <button
                      type="button"
                      onClick={() => handleToggleLang('en')}
                      className={`px-2 py-1 rounded text-[10px] font-black transition-colors ${
                        lang === 'en' ? 'bg-[#D4AF37] text-[#002D62]' : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      EN
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleLang('hinglish')}
                      className={`px-2 py-1 rounded text-[10px] font-black transition-colors ${
                        lang === 'hinglish' ? 'bg-[#D4AF37] text-[#002D62]' : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      HI-EN
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => resetConversation(lang)}
                    title="Restart chat"
                    aria-label="Restart chat"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors"
                  >
                    <RotateCcw size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close assistant"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              {/* Scrollable Chat Thread */}
              <div className="flex-1 overflow-y-auto px-3.5 sm:px-4 py-4 space-y-3.5">
                {messages.map((m) => (
                  <div key={m.id} className="space-y-2.5">
                    {m.sender === 'user' ? (
                      <div className="flex justify-end">
                        <div className="max-w-[85%] bg-[#002D62] text-white px-4 py-2.5 rounded-2xl rounded-br-md text-xs sm:text-sm font-semibold shadow-sm">
                          {m.text}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start gap-2">
                        <div className="w-7 h-7 rounded-full bg-white border border-slate-200 p-1 shrink-0 mt-0.5 shadow-sm">
                          <img
                            src="./favicon-64.png"
                            alt="Q"
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="max-w-[88%] space-y-2.5 min-w-0 flex-1">
                          {m.text && (
                            <div className="bg-white border border-slate-200 text-slate-800 px-3.5 py-2.5 rounded-2xl rounded-tl-md text-xs sm:text-sm leading-relaxed shadow-sm">
                              {m.text}
                            </div>
                          )}

                          {/* Rich Structured PDF Answer Card */}
                          {m.topicId && (() => {
                            const topic = ASSISTANT_TOPICS[m.topicId];
                            return (
                              <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-md p-3.5 sm:p-4 shadow-sm space-y-3">
                                <div className="flex items-start justify-between gap-2">
                                  <h3 className="text-sm font-black text-[#002D62] leading-snug">
                                    {topic.title[lang]}
                                  </h3>
                                  <span className="text-[10px] font-bold text-[#D4AF37] bg-[#002D62] px-2 py-0.5 rounded shrink-0">
                                    {topic.pdfPageRef}
                                  </span>
                                </div>

                                <p className="text-xs text-slate-600 leading-relaxed">
                                  {topic.intro[lang]}
                                </p>

                                {topic.metrics && (
                                  <div className="grid grid-cols-2 gap-2">
                                    {topic.metrics.map((mt) => (
                                      <div
                                        key={mt.value}
                                        className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-center"
                                      >
                                        <div className="text-sm font-black text-[#002D62] tabular-nums">
                                          {mt.value}
                                        </div>
                                        <div className="text-[10px] font-semibold text-slate-500">
                                          {mt.label[lang]}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                {topic.comparison && (
                                  <div className="rounded-xl border border-slate-200 overflow-hidden text-[11px]">
                                    <div className="grid grid-cols-3 bg-[#002D62] text-white font-black">
                                      <div className="px-2.5 py-2">Feature</div>
                                      <div className="px-2 py-2 text-center bg-[#D4AF37] text-[#002D62]">
                                        Premium
                                      </div>
                                      <div className="px-2 py-2 text-center">Advance</div>
                                    </div>
                                    {topic.comparison.map((row) => (
                                      <div
                                        key={row.label.en}
                                        className="grid grid-cols-3 border-t border-slate-100 items-center"
                                      >
                                        <div className="px-2.5 py-2 font-bold text-[#002D62]">
                                          {row.label[lang]}
                                        </div>
                                        <div className="px-2 py-2 text-center font-black text-emerald-700 bg-amber-50/40">
                                          {row.premium}
                                        </div>
                                        <div className="px-2 py-2 text-center font-bold text-slate-600">
                                          {row.advance}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}

                                <ul className="space-y-1.5">
                                  {topic.bullets.map((b, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                                    >
                                      <CheckCircle2
                                        size={13}
                                        className="text-[#D4AF37] shrink-0 mt-0.5"
                                      />
                                      <span>{b[lang]}</span>
                                    </li>
                                  ))}
                                </ul>

                                {topic.disclaimer && (
                                  <p className="text-[10px] font-medium text-slate-500 bg-slate-50 border border-slate-200/80 rounded-lg px-2.5 py-1.5 leading-snug">
                                    {topic.disclaimer[lang]}
                                  </p>
                                )}
                              </div>
                            );
                          })()}

                          {/* Persona Buttons */}
                          {m.showPersonas && (
                            <div className="grid gap-1.5 pt-0.5">
                              {PERSONA_OPTIONS.map((opt) => (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleSelectPersona(opt)}
                                  className="w-full text-left px-3.5 py-2.5 rounded-xl bg-white border border-[#002D62]/20 hover:border-[#D4AF37] hover:bg-amber-50/60 text-xs font-bold text-[#002D62] transition-colors flex items-center justify-between gap-2 shadow-sm"
                                >
                                  <span>{opt.label[lang]}</span>
                                  <ArrowRight size={13} className="text-[#D4AF37] shrink-0" />
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Full 8-Topic Menu Chips */}
                          {m.showTopicMenu && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
                              {ALL_TOPIC_ORDER.map((id) => {
                                const tp = ASSISTANT_TOPICS[id];
                                const explored = visitedTopics.includes(id);
                                return (
                                  <button
                                    key={id}
                                    type="button"
                                    onClick={() => handleSelectTopic(id)}
                                    className={`text-left px-3 py-2 rounded-xl border text-[11px] font-bold transition-colors flex items-center justify-between gap-1.5 shadow-sm ${
                                      explored
                                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                        : 'bg-white border-slate-200 hover:border-[#D4AF37] text-[#002D62]'
                                    }`}
                                  >
                                    <span className="leading-snug">{tp.shortLabel[lang]}</span>
                                    {explored ? (
                                      <Check size={12} className="text-emerald-600 shrink-0" />
                                    ) : (
                                      <ArrowRight size={11} className="text-[#D4AF37] shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Contextual Follow-Up Chips + Lead CTA */}
                          {m.followUpIds && (
                            <div className="flex flex-wrap gap-1.5 pt-0.5">
                              {m.followUpIds.map((fid) => (
                                <button
                                  key={fid}
                                  type="button"
                                  onClick={() => handleSelectTopic(fid)}
                                  className="px-3 py-1.5 rounded-full bg-white border border-slate-300 hover:border-[#002D62] text-[11px] font-bold text-[#002D62] transition-colors"
                                >
                                  {ASSISTANT_TOPICS[fid].shortLabel[lang]}
                                </button>
                              ))}
                              <button
                                type="button"
                                onClick={handleDownloadPdf}
                                className="px-3 py-1.5 rounded-full bg-amber-50 border border-[#D4AF37] text-[11px] font-black text-[#002D62] inline-flex items-center gap-1 hover:bg-amber-100 transition-colors"
                              >
                                <Download size={11} /> PDF
                              </button>
                            </div>
                          )}

                          {m.showFormPrompt && !showForm && !submitted && (
                            <button
                              type="button"
                              onClick={handleOpenForm}
                              className="w-full px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors flex items-center justify-center gap-2 shadow-sm"
                            >
                              <MessageCircle size={14} />
                              <span>
                                {lang === 'hinglish'
                                  ? 'City Fee & Exclusivity Check (WhatsApp)'
                                  : 'Check My City Fee & Exclusivity'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-white border border-slate-200 p-1 shrink-0">
                      <img src="./favicon-64.png" alt="Q" className="w-full h-full object-contain" />
                    </div>
                    <div className="bg-white border border-slate-200 px-3.5 py-2.5 rounded-2xl rounded-tl-md flex gap-1 shadow-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#002D62]/60 animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#002D62]/60 animate-bounce"
                        style={{ animationDelay: '0.15s' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#002D62]/60 animate-bounce"
                        style={{ animationDelay: '0.3s' }}
                      />
                    </div>
                  </div>
                )}

                {/* Inline Final Lead Capture Form */}
                {showForm && !submitted && (
                  <div className="bg-white rounded-2xl border-2 border-[#D4AF37] p-4 shadow-md space-y-3">
                    <div>
                      <h3 className="text-sm font-black text-[#002D62]">
                        {lang === 'hinglish'
                          ? 'Apni Details Share Karein — Seedha WhatsApp Par'
                          : 'Share Your Details for City Fee & Availability'}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {lang === 'hinglish'
                          ? 'Submit karte hi aapki detail & selected questions Kota HQ ke WhatsApp par bhej diye jayenge.'
                          : 'Your details and explored topics will be sent directly to our Kota HQ WhatsApp.'}
                      </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-2.5">
                      <input
                        type="text"
                        required
                        placeholder={lang === 'hinglish' ? 'Aapka Poora Naam *' : 'Full Name *'}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl outline-none text-xs font-semibold ${getInputClass('name')}`}
                      />
                      <input
                        type="text"
                        required
                        placeholder={
                          lang === 'hinglish'
                            ? 'Institute / School ka Naam *'
                            : 'Institute / School Name *'
                        }
                        value={formData.institute}
                        onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
                        className={`w-full px-3.5 py-2.5 bg-slate-50 border rounded-xl outline-none text-xs font-semibold ${getInputClass('institute')}`}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          required
                          placeholder={lang === 'hinglish' ? 'City / District *' : 'City / District *'}
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className={`w-full px-3 py-2.5 bg-slate-50 border rounded-xl outline-none text-xs font-semibold ${getInputClass('city')}`}
                        />
                        <input
                          type="tel"
                          required
                          placeholder={lang === 'hinglish' ? 'WhatsApp No. *' : '10-Digit Phone *'}
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              phone: e.target.value.replace(/\D/g, '').slice(0, 10),
                            })
                          }
                          className={`w-full px-3 py-2.5 bg-slate-50 border rounded-xl outline-none text-xs font-semibold tabular-nums ${getInputClass('phone')}`}
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-xs shadow-sm transition-colors flex items-center justify-center gap-2"
                      >
                        <MessageCircle size={15} />
                        {lang === 'hinglish'
                          ? 'Submit & Send to WhatsApp'
                          : 'Submit & Open WhatsApp'}
                        <ArrowRight size={14} />
                      </button>
                      <p className="text-[10px] text-center text-slate-400 font-medium">
                        {lang === 'hinglish'
                          ? 'Aapka data safe hai. Clear fee structure request par share hota hai.'
                          : 'We respect your privacy. Clear fee structure shared on request.'}
                      </p>
                    </form>
                  </div>
                )}

                {/* Submitted Confirmation */}
                {submitted && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-center space-y-2">
                    <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <CheckCircle2 size={24} />
                    </div>
                    <h3 className="text-sm font-black text-[#002D62]">
                      {lang === 'hinglish' ? 'Enquiry Sent Successfully!' : 'Enquiry Submitted!'}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {lang === 'hinglish'
                        ? `Thank you ${formData.name.trim()}! WhatsApp par ${formData.city.trim()} ki availability & fee details share ki ja rahi hain.`
                        : `Thank you ${formData.name.trim()}! Opening WhatsApp with your ${formData.city.trim()} enquiry details.`}
                    </p>
                  </div>
                )}

                <div ref={endRef} />
              </div>

              {/* Sticky Bottom Quick-Actions Bar */}
              <div className="bg-white border-t border-slate-200 px-3 py-2.5 flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleShowAllTopics}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#002D62] text-[11px] font-black inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                >
                  <LayoutGrid size={13} />
                  {lang === 'hinglish' ? 'All Topics' : 'All Topics'}
                </button>
                <button
                  type="button"
                  onClick={handleOpenForm}
                  className="flex-1 min-w-0 py-2.5 px-3 rounded-xl bg-[#D4AF37] hover:bg-amber-400 text-[#002D62] text-[11px] font-black inline-flex items-center justify-center gap-1.5 truncate transition-colors"
                >
                  <MessageCircle size={13} className="shrink-0" />
                  <span className="truncate">
                    {lang === 'hinglish'
                      ? 'Fee & City Form'
                      : 'Get Fee & Send to WhatsApp'}
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

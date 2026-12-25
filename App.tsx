import React, { useState, useEffect, useCallback, useMemo, useRef, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Trophy,
  MapPin,
  MessageCircle,
  Smartphone,
  Star,
  Globe,
  Instagram,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Zap,
  Target,
  Users,
  Award,
  BookOpen,
  Download,
  Clock,
  Check,
  Minus,
  CheckCircle2,
  Lock,
  Phone,
  AlertCircle,
  Loader2,
  Building2,
  GraduationCap,
  Briefcase
} from 'lucide-react';

import { FacultyList } from './src/components/FacultyList';
import {
  galleryImages,
  BRAND_NAME,
  LEGAL_ENTITY_NAME,
  FOUNDER_NAME,
  FOUNDER_NICKNAME,
  LOGO_URL,
  FOUNDER_IMAGE,
  PROPOSAL_PDF_URL,
  WHATSAPP_NUMBER,
  CALL_NUMBER
} from './src/constants/faculties';
import {
  ACADEMIC_PROGRAMS,
  INFORMATION_BULLETIN,
  LEGACY_STATS,
  SALIENT_FEATURES,
  SOLO_VS_FRANCHISE
} from './src/constants/franchiseData';
import { ProfitEstimator } from './src/components/ProfitEstimator';
import { SipComparisonSection } from './src/components/SipComparisonSection';
import { ToppersAndRoadmapSection } from './src/components/ToppersAndRoadmapSection';
import { LeadGateModal } from './src/components/LeadGateModal';
import {
  RecurringEnquiryPopup,
  RecurringEnquiryDraft,
} from './src/components/RecurringEnquiryPopup';
import { FranchisePage } from './src/components/FranchisePage';
import { PrivacyPolicyPage } from './src/components/PrivacyPolicyPage';
import studyKitImg from './src/assets/images/study_kit_clean_1797582555964.webp';
import kotaClassroomImg from './src/assets/images/kota_classroom_mentorship_1797582469937.webp';
import { analyticsTracker } from './src/lib/analyticsTracker';
import { FranchiseAssistantPopup } from './src/components/FranchiseAssistantPopup';
import {
  trackFranchiseLeadConversion,
  trackSimpleEvent,
  trackGateEvent,
  openWhatsAppDirect
} from './src/utils/whatsappConversion';
import { normalizeIndianPhone, sanitizePhoneDraft } from './src/utils/phone';
import { applyPageSeo, AppRoute } from './src/utils/seo';
import { getSharedCopy } from './src/constants/translations';
import {
  LeadGateContext,
  LeadGateExtraMeta,
  hasSubmittedLead,
  markLeadSubmitted,
  canShowReminder,
  markReminderShown,
  matchNetworkCity,
  buildGateWhatsAppUrl
} from './src/utils/gateTypes';

const AdminDashboardModal = React.lazy(() =>
  import('./src/components/AdminDashboardModal').then((m) => ({ default: m.AdminDashboardModal }))
);

const SHOW_RESULT_CLAIMS = false;
const SHOW_BADGES = false;

const getActiveRoute = (): AppRoute => {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.replace(/\/+$/, '');
  const params = new URLSearchParams(window.location.search);
  const pageParam = params.get('page');
  if (path === '/privacy' || pageParam === 'privacy') return 'privacy';
  if (path === '/franchise' || pageParam === 'franchise') return 'franchise';
  return 'home';
};

const TRANSLATIONS: Record<string, Record<string, string>> = {
  en: {
    nav_announcement: "India's Most Result-Oriented Academic System",
    nav_estd: "ESTD 2012 · Session 2027–28",
    nav_apply: "Apply Now",
    nav_download: "Download Proposal",
    hero_badge: "Franchise Proposal · Academic Session 2027–28",
    hero_slot_notice: "Territory Allotment Open for Academic Session 2027–28",
    hero_title_p1: "Launch Your ",
    hero_title_p2: " Center",
    hero_desc: "Bring Kota's 14-year academic powerhouse to your city. Empower NEET, IIT-JEE & Foundation students with turnkey study modules, CBT testing, and centralized faculty support led by G.G. Sir.",
    stat_exp: "Founder Exp",
    stat_results: "Students Taught",
    stat_payback: "Estimated Payback",
    payback_note: "Illustrative estimate, not a guarantee",
    form_title: "Partner Enquiry Form",
    form_subtitle: "Receive city availability & exact association fee details on WhatsApp.",
    form_placeholder_name: "Full Name",
    form_placeholder_city: "City / District",
    form_placeholder_phone: "10-Digit WhatsApp Number",
    form_role_school: "School Owner",
    form_role_coaching: "Coaching Owner",
    form_role_investor: "Investor",
    form_role_teacher: "Senior Teacher / Educator",
    form_submit: "Get Partnership Kit",
    cta_download_kit: "Download 2027–28 Proposal",
    urgency_bar: "Academic Session 2027–28 · City Exclusivity & Center Onboarding Open",
    comp_title: "Solo Venture vs. EduQuantum Franchise",
    comp_subtitle: "Comparative operational analysis across 6 critical business pillars.",
    comp_trad_title: "Independent (Solo) Center",
    comp_edu_title: "EduQuantum Kota Partner",
    profit_title: "Financial Architecture & Unit Economics",
    profit_subtitle: "See how centralized Kota operations generate ₹24.40L–₹33.00L in annual value and savings.",
    profit_disclaimer: "Estimated figures based on stated assumptions. Not an income guarantee.",
    success_title: "Partner Center Success Stories",
    results_note: "Partner-reported figures. Individual results vary by city, admissions, fees and costs.",
    founder_badge: "Founder & Academic Director",
    founder_title: "14 Years of Institutional Excellence. 17+ Years of Mentorship.",
    founder_quote: "Established in 2012 in Kota, our mission is to democratize Kota-grade competitive coaching. We empower school owners and entrepreneurs with turnkey study architecture, centralized faculty support, and proven pedagogy so local students achieve national top ranks in their own city.",
    faculty_badge: "The Kota Academic Team",
    faculty_title: "Our Elite Faculty Team",
    faculty_desc: "Structured lecture plans, physical recruitment, and studio support built on Kota's proven classroom methodology.",
    gallery_title: "Campus & Classroom Experience",
    gallery_desc: "High-tech learning environments and structured academic infrastructure built for partner centers.",
    footer_quote: "Empowering Global Minds for India's Premier Institutes — Kota's Academic Legacy in Your City.",
    footer_visit: "Registered & Corporate Office",
    footer_connect: "Connect Online",
    footer_copyright: "ALL RIGHTS RESERVED. FRANCHISE PROPOSAL ACADEMIC SESSION 2027–28.",
    cta_floating: "Speak with Head Office",
    cta_call: "Call Now",
    exp_text: "Years",
    success_udgir: "Udgir, Maharashtra",
    success_amravati: "Amravati, Maharashtra",
    success_mumbai: "Dahisar & Malad, Mumbai",
    success_chandrapur: "Chandrapur, Maharashtra",
    success_hyderabad: "Hyderabad, Telangana",
    success_tirupati: "Tirupati, Andhra Pradesh",
    success_patna: "Patna, Bihar",
    metric_students: "25 to 80+ Students",
    metric_profit: "₹30–40 Lakhs Annual Profit",
    metric_hub: "Integrated SIP & Classroom Hub",
    metric_market: "Partner Center",
    success_desc_udgir: "Achieved rapid student growth from 25 to 80+ learners and strong profitability in a single session.",
    success_desc_amravati: "Landmark regional launch driven by Kota brand equity and structured school seminars.",
    success_desc_generic: "Delivering Kota's structured NEET, IIT-JEE & Foundation system to local students with full head-office backing."
  },
  hi: {
    nav_announcement: "भारत का सबसे परिणाम-केंद्रित अकादमिक सिस्टम",
    nav_estd: "2012 से स्थापित · सत्र 2027–28",
    nav_apply: "अभी आवेदन करें",
    nav_download: "प्रस्ताव डाउनलोड करें",
    hero_badge: "फ्रैंचाइज़ी प्रस्ताव · शैक्षणिक सत्र 2027–28",
    hero_slot_notice: "शैक्षणिक सत्र 2027–28 के लिए टेरिटरी आवंटन शुरू",
    hero_title_p1: "अपना ",
    hero_title_p2: " सेंटर शुरू करें",
    hero_desc: "कोटा के 14 वर्षों के विश्वसनीय अकादमिक सिस्टम को अपने शहर में लाएं। जी.जी. सर के मार्गदर्शन में स्टडी मॉड्यूल, CBT टेस्टिंग और फैकल्टी सपोर्ट के साथ NEET, IIT-JEE और फाउंडेशन बैच चलाएं।",
    stat_exp: "संस्थापक अनुभव",
    stat_results: "शिक्षित छात्र",
    stat_payback: "अनुमानित पेबैक",
    payback_note: "उदाहरणात्मक अनुमान, गारंटी नहीं",
    form_title: "पार्टनर पूछताछ फॉर्म",
    form_subtitle: "WhatsApp पर शहर की उपलब्धता और एसोसिएशन शुल्क की जानकारी पाएं।",
    form_placeholder_name: "पूरा नाम",
    form_placeholder_city: "शहर / जिला",
    form_placeholder_phone: "10-अंकीय WhatsApp नंबर",
    form_role_school: "स्कूल मालिक",
    form_role_coaching: "कोचिंग मालिक",
    form_role_investor: "निवेशक",
    form_role_teacher: "वरिष्ठ शिक्षक",
    form_submit: "पार्टनरशिप किट प्राप्त करें",
    cta_download_kit: "2027–28 प्रस्ताव डाउनलोड करें",
    urgency_bar: "शैक्षणिक सत्र 2027–28 · सिटी एक्सक्लूसिविटी और सेंटर ऑनबोर्डिंग शुरू",
    comp_title: "अकेला कोचिंग केंद्र बनाम एडुकवांटम फ्रैंचाइज़ी",
    comp_subtitle: "6 प्रमुख परिचालन स्तंभों पर तुलनात्मक विश्लेषण।",
    comp_trad_title: "स्वतंत्र (सोलो) कोचिंग केंद्र",
    comp_edu_title: "एडुकवांटम कोटा पार्टनर",
    profit_title: "वित्तीय संरचना और यूनिट इकोनॉमिक्स",
    profit_subtitle: "देखें कि कोटा के सेंट्रलाइज्ड सपोर्ट से प्रति वर्ष ₹24.40L–₹33.00L का आर्थिक लाभ कैसे मिलता है।",
    profit_disclaimer: "दी गई मान्यताओं पर आधारित अनुमानित आंकड़े। यह आय की गारंटी नहीं है।",
    success_title: "पार्टनर सेंटर्स की सफलता की कहानियां",
    results_note: "पार्टनर द्वारा साझा आंकड़े। शहर, एडमिशन, फीस और खर्च के अनुसार परिणाम भिन्न हो सकते हैं।",
    founder_badge: "संस्थापक और अकादमिक निदेशक",
    founder_title: "14 वर्षों की संस्थागत उत्कृष्टता, 17+ वर्षों का मार्गदर्शन",
    founder_quote: "कोटा में 2012 में स्थापित हमारा मिशन कोटा-स्तर की प्रतियोगी शिक्षा को हर शहर तक पहुँचाना है। हम स्कूल मालिकों और निवेशकों को टर्नकी स्टडी मटेरियल, फैकल्टी सपोर्ट और प्रमाणित शिक्षण प्रणाली के साथ सशक्त बनाते हैं।",
    faculty_badge: "कोटा अकादमिक टीम",
    faculty_title: "हमारी विशिष्ट फैकल्टी टीम",
    faculty_desc: "कोटा की प्रमाणित क्लासरूम प्रणाली पर आधारित लेक्चर प्लान, फैकल्टी भर्ती और स्टूडियो सपोर्ट।",
    gallery_title: "कैंपस और क्लासरूम अनुभव",
    gallery_desc: "पार्टनर सेंटर्स के लिए तैयार उच्च तकनीक वाले क्लासरूम और अकादमिक इंफ्रास्ट्रक्चर।",
    footer_quote: "भारत के प्रमुख संस्थानों के लिए ग्लोबल माइंड्स तैयार करना — कोटा की अकादमिक विरासत अब आपके शहर में।",
    footer_visit: "पंजीकृत और कॉर्पोरेट कार्यालय",
    footer_connect: "ऑनलाइन जुड़ें",
    footer_copyright: "सर्वाधिकार सुरक्षित। फ्रैंचाइज़ी प्रस्ताव शैक्षणिक सत्र 2027–28।",
    cta_floating: "हेड ऑफिस से बात करें",
    cta_call: "अभी कॉल करें",
    exp_text: "वर्ष",
    success_udgir: "उदगीर, महाराष्ट्र",
    success_amravati: "अमरावती, महाराष्ट्र",
    success_mumbai: "दहिसर और मलाड, मुंबई",
    success_chandrapur: "चंद्रपुर, महाराष्ट्र",
    success_hyderabad: "हैदराबाद, तेलंगाना",
    success_tirupati: "तिरुपति, आंध्र प्रदेश",
    success_patna: "पटना, बिहार",
    metric_students: "25 से 80+ छात्र",
    metric_profit: "₹30–40 लाख वार्षिक मुनाफा",
    metric_hub: "इंटीग्रेटेड SIP और क्लासरूम हब",
    metric_market: "पार्टनर सेंटर",
    success_desc_udgir: "सिर्फ एक सत्र में 25 से 80+ छात्रों की वृद्धि और शानदार वित्तीय लाभ हासिल किया।",
    success_desc_amravati: "कोटा ब्रांड ट्रस्ट और स्कूल सेमिनारों के दम पर क्षेत्र में ऐतिहासिक लॉन्च सफलता।",
    success_desc_generic: "हेड ऑफिस के पूर्ण सहयोग के साथ स्थानीय छात्रों को कोटा-ग्रेड NEET, IIT-JEE और फाउंडेशन शिक्षा प्रदान करना।"
  },
  mr: {
    nav_announcement: "भारतातील सर्वात निकाल-केंद्रित शैक्षणिक प्रणाली",
    nav_estd: "२०१२ पासून स्थापित · सत्र २०२७–२८",
    nav_apply: "आता अर्ज करा",
    nav_download: "प्रस्ताव डाउनलोड करा",
    hero_badge: "फ्रँचायझी प्रस्ताव · शैक्षणिक सत्र २०२७–२८",
    hero_slot_notice: "शैक्षणिक सत्र २०२७–२८ साठी शहर भागीदारी वाटप सुरू",
    hero_title_p1: "तुमचे ",
    hero_title_p2: " केंद्र सुरू करा",
    hero_desc: "कोटाची १४ वर्षांची विश्वासार्ह शैक्षणिक प्रणाली तुमच्या शहरात आणा. जी.जी. सरांच्या मार्गदर्शनाखाली अभ्यास साहित्य, संगणकीय चाचण्या आणि प्राध्यापक सहकार्यासह NEET, IIT-JEE आणि फाउंडेशन वर्ग चालवा.",
    stat_exp: "संस्थापक अनुभव",
    stat_results: "शिकवलेले विद्यार्थी",
    stat_payback: "अंदाजे परतफेड कालावधी",
    payback_note: "केवळ उदाहरणादाखल अंदाज, हमी नाही",
    form_title: "भागीदार चौकशी अर्ज",
    form_subtitle: "व्हाट्सअ‍ॅपवर शहराची उपलब्धता आणि शुल्क संरचनेची माहिती मिळवा.",
    form_placeholder_name: "पूर्ण नाव",
    form_placeholder_city: "शहर / जिल्हा",
    form_placeholder_phone: "१०-अंकी व्हाट्सअ‍ॅप क्रमांक",
    form_role_school: "शाळा संचालक",
    form_role_coaching: "कोचिंग संचालक",
    form_role_investor: "गुंतवणूकदार",
    form_role_teacher: "वरिष्ठ शिक्षक / प्राध्यापक",
    form_submit: "पार्टनरशिप किट मिळवा",
    cta_download_kit: "२०२७–२८ प्रस्ताव डाउनलोड करा",
    urgency_bar: "शैक्षणिक सत्र २०२७–२८ · शहर भागीदारी नोंदणी सुरू",
    comp_title: "स्वतंत्र केंद्र विरुद्ध एडुक्वांटम फ्रँचायझी",
    comp_subtitle: "६ प्रमुख कार्यप्रणाली स्तंभांवरील तुलनात्मक विश्लेषण.",
    comp_trad_title: "स्वतंत्र (एकल) कोचिंग केंद्र",
    comp_edu_title: "एडुक्वांटम कोटा भागीदार",
    profit_title: "आर्थिक रचना आणि युनिट इकॉनॉमिक्स",
    profit_subtitle: "कोटाच्या केंद्रीय सहाय्यातून दरवर्षी ₹२४.४० लाख ते ₹३३.०० लाख मूल्याची बचत व लाभ कसा तयार होतो ते पहा.",
    profit_disclaimer: "दिलेल्या गृहीतकांवर आधारित अंदाजे आकडेवारी. उत्पन्नाची कोणतीही हमी नाही.",
    success_title: "भागीदार केंद्रांच्या यशोगाथा",
    results_note: "भागीदारांनी नोंदवलेली आकडेवारी. शहर, प्रवेश संख्या, शुल्क आणि खर्चानुसार वैयक्तिक निकाल बदलू शकतात.",
    founder_badge: "संस्थापक आणि शैक्षणिक संचालक",
    founder_title: "१४ वर्षांची संस्थात्मक उत्कृष्टता, १७+ वर्षांचे मार्गदर्शन",
    founder_quote: "२०१२ मध्ये कोटा येथे स्थापन झालेल्या आमच्या संस्थेचे ध्येय कोटा-स्तरीय स्पर्धा परीक्षा प्रशिक्षण प्रत्येक शहरापर्यंत पोहोचवणे हे आहे. आम्ही शाळा संचालक आणि उद्योजकांना संपूर्ण अभ्यास साहित्य, प्राध्यापक सहाय्य आणि सिद्ध अध्यापन प्रणाली देतो.",
    faculty_badge: "कोटा शैक्षणिक संघ",
    faculty_title: "आमची अनुभवी प्राध्यापक टीम",
    faculty_desc: "कोटाच्या सिद्ध वर्गपद्धतीवर आधारित व्याख्यान आराखडा, शिक्षक निवड आणि स्टुडिओ सहाय्य.",
    gallery_title: "कॅम्पस आणि वर्ग अनुभव",
    gallery_desc: "भागीदार केंद्रांसाठी तयार केलेले आधुनिक शिक्षण वातावरण आणि शैक्षणिक पायाभूत सुविधा.",
    footer_quote: "भारताच्या आघाडीच्या संस्थांसाठी सक्षम विद्यार्थी घडवणे — कोटाचा शैक्षणिक वारसा आता तुमच्या शहरात.",
    footer_visit: "नोंदणीकृत आणि मुख्य कार्यालय",
    footer_connect: "ऑनलाइन संपर्क",
    footer_copyright: "सर्व हक्क राखीव. फ्रँचायझी प्रस्ताव शैक्षणिक सत्र २०२७–२८.",
    cta_floating: "मुख्य कार्यालयाशी बोला",
    cta_call: "आता कॉल करा",
    exp_text: "वर्षे",
    success_udgir: "उदगीर, महाराष्ट्र",
    success_amravati: "अमरावती, महाराष्ट्र",
    success_mumbai: "दहिसर आणि मालाड, मुंबई",
    success_chandrapur: "चंद्रपूर, महाराष्ट्र",
    success_hyderabad: "हैदराबाद, तेलंगणा",
    success_tirupati: "तिरुपती, आंध्र प्रदेश",
    success_patna: "पटना, बिहार",
    metric_students: "२५ ते ८०+ विद्यार्थी",
    metric_profit: "₹३०–४० लाख वार्षिक नफा",
    metric_hub: "एकात्मिक शालेय व वर्ग केंद्र",
    metric_market: "भागीदार केंद्र",
    success_desc_udgir: "एकाच शैक्षणिक सत्रात स्थानिक स्तरावर मजबूत विद्यार्थी प्रतिसाद आणि केंद्र प्रगती साध्य केली.",
    success_desc_amravati: "कोटा ब्रँडची विश्वासार्हता आणि शालेय मार्गदर्शन सत्रांच्या जोरावर प्रभावी प्रादेशिक सुरुवात.",
    success_desc_generic: "मुख्य कार्यालयाच्या संपूर्ण सहकार्याने स्थानिक विद्यार्थ्यांना कोटा-स्तरीय NEET, IIT-JEE आणि फाउंडेशन शिक्षण देत आहे."
  },
  gu: {
    nav_announcement: "ભારતની સૌથી પરિણામ-કેન્દ્રિત શૈક્ષણિક પ્રણાલી",
    nav_estd: "૨૦૧૨ થી સ્થાપિત · સત્ર ૨૦૨૭–૨૮",
    nav_apply: "હમણાં અરજી કરો",
    nav_download: "પ્રસ્તાવ ડાઉનલોડ કરો",
    hero_badge: "ફ્રેન્ચાઇઝી પ્રસ્તાવ · શૈક્ષણિક સત્ર ૨૦૨૭–૨૮",
    hero_slot_notice: "શૈક્ષણિક સત્ર ૨૦૨૭–૨૮ માટે શહેર ભાગીદારી ફાળવણી શરૂ",
    hero_title_p1: "તમારું ",
    hero_title_p2: " સેન્ટર શરૂ કરો",
    hero_desc: "કોટાની ૧૪ વર્ષની વિશ્વસનીય શૈક્ષણિક પ્રણાલીને તમારા શહેરમાં લાવો. જી.જી. સરના માર્ગદર્શન હેઠળ અભ્યાસ સામગ્રી, કોમ્પ્યુટર આધારિત ટેસ્ટિંગ અને ફેકલ્ટી સપોર્ટ સાથે NEET, IIT-JEE અને ફાઉન્ડેશન બેચ ચલાવો.",
    stat_exp: "સ્થાપક અનુભવ",
    stat_results: "શિક્ષિત વિદ્યાર્થીઓ",
    stat_payback: "અંદાજિત પેબેક",
    payback_note: "ફક્ત ઉદાહરણરૂપ અંદાજ, ખાતરી નથી",
    form_title: "પાર્ટનર પૂછપરછ ફોર્મ",
    form_subtitle: "વોટ્સએપ પર શહેરની ઉપલબ્ધતા અને ફી માળખાની વિગતો મેળવો.",
    form_placeholder_name: "પૂરું નામ",
    form_placeholder_city: "શહેર / જિલ્લો",
    form_placeholder_phone: "૧૦-અંકનો વોટ્સએપ નંબર",
    form_role_school: "શાળા સંચાલક",
    form_role_coaching: "કોચિંગ સંચાલક",
    form_role_investor: "રોકાણકાર",
    form_role_teacher: "વરિષ્ઠ શિક્ષક / પ્રાધ્યાપક",
    form_submit: "પાર્ટનરશિપ કીટ મેળવો",
    cta_download_kit: "૨૦૨૭–૨૮ પ્રસ્તાવ ડાઉનલોડ કરો",
    urgency_bar: "શૈક્ષણિક સત્ર ૨૦૨૭–૨૮ · શહેર ભાગીદારી નોંધણી શરૂ",
    comp_title: "સ્વતંત્ર સંસ્થા વિરુદ્ધ એડ્યુક્વાન્ટમ ફ્રેન્ચાઇઝી",
    comp_subtitle: "૬ મહત્વપૂર્ણ વ્યાવસાયિક આધારસ્તંભો પર તુલનાત્મક વિશ્લેષણ.",
    comp_trad_title: "સ્વતંત્ર (એકલ) કોચિંગ સેન્ટર",
    comp_edu_title: "એડ્યુક્વાન્ટમ કોટા પાર્ટનર",
    profit_title: "નાણાકીય માળખું અને યુનિટ ઇકોનોમિક્સ",
    profit_subtitle: "જુઓ કે કોટાના કેન્દ્રિય સપોર્ટથી વાર્ષિક ₹૨૪.૪૦ લાખથી ₹૩૩.૦૦ લાખ સુધીનું આર્થિક મૂલ્ય અને બચત કેવી રીતે થાય છે.",
    profit_disclaimer: "જણાવેલી ધારણાઓ પર આધારિત અંદાજિત આંકડા. આવકની કોઈ ખાતરી નથી.",
    success_title: "પાર્ટનર સેન્ટર્સની સફળતાની ગાથાઓ",
    results_note: "પાર્ટનર દ્વારા જણાવેલ આંકડા. શહેર, પ્રવેશ, ફી અને ખર્ચ મુજબ પરિણામો બદલાઈ શકે છે.",
    founder_badge: "સ્થાપક અને શૈક્ષણિક નિયામક",
    founder_title: "૧૪ વર્ષની સંસ્થાકીય શ્રેષ્ઠતા, ૧૭+ વર્ષનું માર્ગદર્શન",
    founder_quote: "૨૦૧૨માં કોટામાં સ્થપાયેલ અમારી સંસ્થાનો ઉદ્દેશ્ય કોટા-સ્તરનું સ્પર્ધાત્મક શિક્ષણ દરેક શહેર સુધી પહોંચાડવાનો છે. અમે શાળા સંચાલકો અને સાહસિકોને સંપૂર્ણ અભ્યાસ સામગ્રી, ફેકલ્ટી સપોર્ટ અને પ્રમાણિત શિક્ષણ પદ્ધતિ પ્રદાન કરીએ છીએ.",
    faculty_badge: "કોટા શૈક્ષણિક ટીમ",
    faculty_title: "અમારી અનુભવી ફેકલ્ટી ટીમ",
    faculty_desc: "કોટાની પ્રમાણિત વર્ગખંડ પદ્ધતિ પર આધારિત લેક્ચર પ્લાન, ફેકલ્ટી પસંદગી અને સ્ટુડિયો સપોર્ટ.",
    gallery_title: "કેમ્પસ અને વર્ગખંડ અનુભવ",
    gallery_desc: "પાર્ટનર સેન્ટર્સ માટે તૈયાર કરાયેલ આધુનિક શિક્ષણ વાતાવરણ અને શૈક્ષણિક માળખાકીય સુવિધા.",
    footer_quote: "ભારતની અગ્રણી સંસ્થાઓ માટે તેજસ્વી વિદ્યાર્થીઓનું ઘડતર — કોટાનો શૈક્ષણિક વારસો હવે તમારા શહેરમાં.",
    footer_visit: "નોંધાયેલ અને મુખ્ય કાર્યાલય",
    footer_connect: "ઓનલાઈન જોડાઓ",
    footer_copyright: "સર્વ હક અનામત. ફ્રેન્ચાઇઝી પ્રસ્તાવ શૈક્ષણિક સત્ર ૨૦૨૭–૨૮.",
    cta_floating: "મુખ્ય કાર્યાલય સાથે વાત કરો",
    cta_call: "હમણાં કૉલ કરો",
    exp_text: "વર્ષ",
    success_udgir: "ઉદગીર, મહારાષ્ટ્ર",
    success_amravati: "અમરાવતી, મહારાષ્ટ્ર",
    success_mumbai: "દહિસર અને મલાડ, મુંબઈ",
    success_chandrapur: "ચંદ્રપુર, મહારાષ્ટ્ર",
    success_hyderabad: "હૈદરાબાદ, તેલંગાણા",
    success_tirupati: "તિરુપતિ, આંધ્ર પ્રદેશ",
    success_patna: "પટના, બિહાર",
    metric_students: "૨૫ થી ૮૦+ વિદ્યાર્થીઓ",
    metric_profit: "₹૩૦–૪૦ લાખ વાર્ષિક નફો",
    metric_hub: "સંકલિત શાળા અને વર્ગખંડ કેન્દ્ર",
    metric_market: "પાર્ટનર સેન્ટર",
    success_desc_udgir: "માત્ર એક જ શૈક્ષણિક સત્રમાં સ્થાનિક સ્તરે નોંધપાત્ર વિદ્યાર્થી પ્રતિસાદ અને કેન્દ્રની પ્રગતિ હાંસલ કરી.",
    success_desc_amravati: "કોટા બ્રાન્ડની વિશ્વસનીયતા અને શાળા સેમિનારોના આધારે પ્રભાવી પ્રાદેશિક શરૂઆત.",
    success_desc_generic: "મુખ્ય કાર્યાલયના સંપૂર્ણ સહયોગ સાથે સ્થાનિક વિદ્યાર્થીઓને કોટા-સ્તરનું NEET, IIT-JEE અને ફાઉન્ડેશન શિક્ષણ આપવું."
  }
};

const languages = [
  { name: 'English', code: 'en' },
  { name: 'हिन्दी', code: 'hi' },
  { name: 'मराठी', code: 'mr' },
  { name: 'ગુજરાતી', code: 'gu' }
];

const App: React.FC = () => {
  const [activeRoute, setActiveRoute] = useState<AppRoute>(getActiveRoute);
  const [currentLang, setCurrentLang] = useState(
    () => (typeof window !== 'undefined' ? localStorage.getItem('preferredLang') : null) || 'en'
  );
  const [formData, setFormData] = useState({ name: '', city: '', phone: '', role: '' });
  const [heroStep, setHeroStep] = useState<1 | 2>(1);
  const [heroStep1Error, setHeroStep1Error] = useState<'role' | 'city' | ''>('');
  const [heroCityMatch, setHeroCityMatch] = useState<string | null>(null);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [currentSlide, setCurrentSlide] = useState(0);
  const [gateState, setGateState] = useState<{
    context: LeadGateContext;
    extraMeta?: LeadGateExtraMeta;
  } | null>(null);
  const [showMobileReminder, setShowMobileReminder] = useState(false);
  const [timeOnPageReached, setTimeOnPageReached] = useState(false);
  const [scrollReached, setScrollReached] = useState(false);
  const [isHeroFormVisible, setIsHeroFormVisible] = useState(true);
  const [isAnyInputFocused, setIsAnyInputFocused] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showAssistant, setShowAssistant] = useState(false);
  const [showRecurringPopup, setShowRecurringPopup] = useState(false);
  const [recurringCycle, setRecurringCycle] = useState(0);
  const [recurringDraft, setRecurringDraft] = useState<RecurringEnquiryDraft>({
    role: '',
    city: '',
    name: '',
    phone: '',
    step: 1,
    cityMatch: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [savedWaUrl, setSavedWaUrl] = useState('');
  const submittingRef = useRef(false);
  const hasTypedInFormRef = useRef(false);
  const hasSubmittedLeadRef = useRef(false);
  const reminderTriggeredRef = useRef(false);
  const isAnyInputFocusedRef = useRef(false);

  const openLeadGate = useCallback(
    (context: LeadGateContext, extraMeta?: LeadGateExtraMeta) => {
      if (hasSubmittedLeadRef.current || hasSubmittedLead()) {
        if (context === 'proposal_pdf') {
          analyticsTracker.trackAction('Opened Proposal PDF (Returning Lead)');
          trackSimpleEvent('proposal_download');
          window.open(PROPOSAL_PDF_URL, '_blank', 'noopener,noreferrer');
        } else {
          analyticsTracker.trackAction(`Opened WhatsApp Directly (${context})`);
          trackSimpleEvent('whatsapp_click');
          openWhatsAppDirect(buildGateWhatsAppUrl(context, { extraMeta }));
        }
        return;
      }
      setShowMobileReminder(false);
      setShowRecurringPopup(false);
      setGateState({ context, extraMeta });
      trackGateEvent('gate_open', context);
    },
    []
  );

  useEffect(() => {
    const onPopState = () => setActiveRoute(getActiveRoute());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyPageSeo(activeRoute);
    if (activeRoute === 'home') {
      analyticsTracker.observeSections();
    }
  }, [activeRoute]);

  useEffect(() => {
    const cleanup = analyticsTracker.init(currentLang);
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const markFormDirty = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('form')) {
        hasTypedInFormRef.current = true;
      }
    };
    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        isAnyInputFocusedRef.current = true;
        setIsAnyInputFocused(true);
      }
    };
    const onFocusOut = () => {
      window.setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        const tag = active?.tagName;
        const focused = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
        isAnyInputFocusedRef.current = focused;
        setIsAnyInputFocused(focused);
      }, 120);
    };
    document.addEventListener('input', markFormDirty, true);
    document.addEventListener('change', markFormDirty, true);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('input', markFormDirty, true);
      document.removeEventListener('change', markFormDirty, true);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
    };
  }, []);

  // Track visibility of hero enquiry form to hide mobile chat launcher while visible
  useEffect(() => {
    if (activeRoute !== 'home' || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsHeroFormVisible(false);
      return;
    }
    const el = document.getElementById('hero-form-card');
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsHeroFormVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeRoute]);

  // Track 40s timer and >50% scroll for gentle mobile reminder
  useEffect(() => {
    const timer = window.setTimeout(() => setTimeOnPageReached(true), 40000);
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && window.scrollY / docHeight > 0.5) {
        setScrollReached(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Keep old mobile reminder disabled so only the recurring enquiry popup prompts visitors
  useEffect(() => {
    void timeOnPageReached;
    void scrollReached;
    void reminderTriggeredRef;
    void canShowReminder;
    void markReminderShown;
  }, [timeOnPageReached, scrollReached]);

  // Recurring Enquiry Popup: opens after 8s, then repeats 25s after each close until ANY lead is submitted
  useEffect(() => {
    if (
      activeRoute === 'privacy' ||
      showRecurringPopup ||
      gateState ||
      showAssistant ||
      showAdminModal ||
      hasSubmittedLeadRef.current ||
      hasSubmittedLead()
    ) {
      return;
    }

    const delayMs = recurringCycle === 0 ? 8000 : 25000;
    const timer = window.setTimeout(() => {
      if (hasSubmittedLeadRef.current || hasSubmittedLead()) return;
      if (isAnyInputFocusedRef.current) {
        // Retry shortly once user finishes typing in any field
        setRecurringCycle((c) => c + 1);
        return;
      }
      setShowMobileReminder(false);
      setShowRecurringPopup(true);
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [activeRoute, showRecurringPopup, recurringCycle, gateState, showAssistant, showAdminModal]);

  // Desktop exit-intent re-opens the recurring enquiry popup immediately if no lead submitted yet
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (
        e.clientY <= 0 &&
        window.innerWidth >= 768 &&
        activeRoute !== 'privacy' &&
        !showRecurringPopup &&
        !gateState &&
        !showAssistant &&
        !showAdminModal &&
        !isAnyInputFocusedRef.current &&
        !hasSubmittedLeadRef.current &&
        !hasSubmittedLead()
      ) {
        setShowMobileReminder(false);
        setShowRecurringPopup(true);
      }
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [activeRoute, showRecurringPopup, gateState, showAssistant, showAdminModal]);

  useEffect(() => {
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  const t = useMemo(
    () => ({ ...TRANSLATIONS.en, ...(TRANSLATIONS[currentLang] || {}) }),
    [currentLang]
  );

  const copy = useMemo(() => getSharedCopy(currentLang), [currentLang]);

  const heroRoleOptions = useMemo(
    () => [
      { value: 'Coaching Owner', label: copy.role_coaching, Icon: Building2 },
      { value: 'School Owner', label: copy.role_school, Icon: GraduationCap },
      { value: 'Investor', label: copy.role_investor, Icon: Briefcase },
      { value: 'Teacher / Educator', label: copy.role_teacher, Icon: BookOpen },
    ],
    [copy]
  );

  const centers = useMemo(
    () => [
      {
        name: t.success_udgir,
        franchisee: "EduQuantum Udgir",
        metric1: t.metric_students,
        metric2: t.metric_profit,
        hasResultClaims: true,
        desc: SHOW_RESULT_CLAIMS ? t.success_desc_udgir : t.success_desc_generic,
        image: "https://lh3.googleusercontent.com/d/1qc0fFJFFtVh8RLyu26if_IER2lnTyIzL"
      },
      {
        name: t.success_amravati,
        franchisee: "EduQuantum Amravati",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_amravati,
        image: galleryImages[0]
      },
      {
        name: t.success_mumbai,
        franchisee: "EduQuantum Mumbai (Dahisar & Malad)",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_generic,
        image: galleryImages[1]
      },
      {
        name: t.success_chandrapur,
        franchisee: "EduQuantum Chandrapur",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_generic,
        image: galleryImages[2]
      },
      {
        name: t.success_hyderabad,
        franchisee: "EduQuantum Hyderabad",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_generic,
        image: galleryImages[3]
      },
      {
        name: t.success_tirupati,
        franchisee: "EduQuantum Tirupati",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_generic,
        image: galleryImages[0]
      },
      {
        name: t.success_patna,
        franchisee: "EduQuantum Patna",
        metric1: t.metric_hub,
        metric2: t.metric_market,
        desc: t.success_desc_generic,
        image: galleryImages[1]
      }
    ],
    [t]
  );

  const normalizedPhone = useMemo(() => normalizeIndianPhone(formData.phone), [formData.phone]);

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!formData.name || formData.name.trim().length < 2) e.name = "Enter full name";
    if (!formData.city || formData.city.trim().length < 2) e.city = "Enter city";
    if (!normalizedPhone) e.phone = "Enter valid 10-digit Indian mobile number";
    return e;
  }, [formData.name, formData.city, normalizedPhone]);

  const openWhatsApp = useCallback((msg: string) => {
    analyticsTracker.trackAction('Clicked WhatsApp Inquiry');
    trackSimpleEvent('whatsapp_click');
    const encodedMsg = encodeURIComponent(msg);
    openWhatsAppDirect(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMsg}`);
  }, []);

  const changeLang = useCallback((code: string) => {
    localStorage.setItem('preferredLang', code);
    setCurrentLang(code);
    analyticsTracker.setLanguage(code);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % centers.length);
  }, [centers.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + centers.length) % centers.length);
  }, [centers.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const buildHeroWaUrl = (cleanName: string, cleanCity: string, cleanPhone: string) => {
    const text = `*New 2027–28 Franchise Inquiry*\n*Name:* ${cleanName}\n*City:* ${cleanCity}\n*Role:* ${formData.role}\n*Phone:* ${cleanPhone}\nPlease share the ${BRAND_NAME} 2027–28 SIP details and association fee.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const handleHeroStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.role) {
      setHeroStep1Error('role');
      return;
    }
    const cleanCity = formData.city.trim();
    if (cleanCity.length < 2) {
      setHeroStep1Error('city');
      return;
    }
    setHeroStep1Error('');
    setHeroCityMatch(matchNetworkCity(cleanCity));
    setHeroStep(2);
  };

  const handleWhatsAppForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current || isSubmitting) return;

    if (Object.keys(errors).length > 0 || !normalizedPhone) {
      setTouched({ name: true, city: true, phone: true });
      return;
    }

    const cleanName = formData.name.trim();
    const cleanCity = formData.city.trim();
    const cleanPhone = normalizedPhone;
    const waUrl = buildHeroWaUrl(cleanName, cleanCity, cleanPhone);

    setSubmitState('idle');
    submittingRef.current = true;
    setIsSubmitting(true);

    const saved = await analyticsTracker.submitPartnerLead({
      name: cleanName,
      city: cleanCity,
      phone: cleanPhone,
      role: formData.role || 'Coaching Owner',
      source: 'Hero Enquiry Form',
    });

    submittingRef.current = false;
    setIsSubmitting(false);

    if (!saved) {
      setSavedWaUrl(waUrl);
      setSubmitState('error');
      return;
    }

    hasSubmittedLeadRef.current = true;
    markLeadSubmitted();
    setGateState(null);
    setShowMobileReminder(false);
    trackFranchiseLeadConversion('hero');
    setSavedWaUrl(waUrl);
    setSubmitState('success');
    openWhatsAppDirect(waUrl);
  };

  const fallbackHeroWaUrl = buildHeroWaUrl(
    formData.name.trim() || 'Partner',
    formData.city.trim() || 'Not specified',
    normalizedPhone || formData.phone.trim() || 'Not specified'
  );

  const getInputBorderClass = (field: string) => {
    if (!touched[field]) return 'border-slate-200 focus:border-[#D4AF37]';
    return errors[field] ? 'border-red-500 bg-red-50/30' : 'border-emerald-500 bg-emerald-50/20';
  };

  const navigateTo = useCallback((target: AppRoute) => {
    if (typeof window !== 'undefined') {
      const url =
        target === 'franchise'
          ? '/franchise'
          : target === 'privacy'
          ? '/privacy'
          : '/';
      window.history.pushState({}, '', url);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setActiveRoute(target);
  }, []);

  if (activeRoute === 'franchise') {
    return (
      <>
        <FranchisePage
          onBackHome={() => navigateTo('home')}
          onOpenPrivacy={() => navigateTo('privacy')}
          lang={currentLang}
          onOpenGate={openLeadGate}
          onLeadSubmitted={() => {
            hasSubmittedLeadRef.current = true;
            markLeadSubmitted();
            setShowRecurringPopup(false);
          }}
        />
        <AnimatePresence>
          {gateState && (
            <LeadGateModal
              context={gateState.context}
              extraMeta={gateState.extraMeta}
              lang={currentLang}
              onClose={() => setGateState(null)}
              onOpenPrivacy={() => {
                setGateState(null);
                navigateTo('privacy');
              }}
              onLeadSubmitted={() => {
                hasSubmittedLeadRef.current = true;
                markLeadSubmitted();
                setShowRecurringPopup(false);
              }}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showRecurringPopup && !gateState && (
            <RecurringEnquiryPopup
              lang={currentLang}
              title={t.form_title}
              subtitle={t.form_subtitle}
              draft={recurringDraft}
              onDraftChange={setRecurringDraft}
              onClose={() => {
                setShowRecurringPopup(false);
                if (!hasSubmittedLeadRef.current && !hasSubmittedLead()) {
                  setRecurringCycle((c) => c + 1);
                }
              }}
              onOpenPrivacy={() => {
                setShowRecurringPopup(false);
                navigateTo('privacy');
              }}
              onLeadSubmitted={() => {
                hasSubmittedLeadRef.current = true;
                markLeadSubmitted();
              }}
            />
          )}
        </AnimatePresence>
      </>
    );
  }

  if (activeRoute === 'privacy') {
    return (
      <PrivacyPolicyPage
        onBackHome={() => navigateTo('home')}
        onOpenFranchise={() => navigateTo('franchise')}
      />
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FDFDFD] text-slate-900 selection:bg-[#D4AF37] selection:text-white pb-24 md:pb-0" lang={currentLang}>
      {/* Session Banner (Non-sticky to preserve mobile viewport) */}
      <div className="bg-[#D4AF37] text-[#002D62] py-2 px-4">
        <div className="container mx-auto flex justify-center items-center gap-2 text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-center">
          <Clock size={14} className="shrink-0" />
          <span>{t.urgency_bar}</span>
        </div>
      </div>

      {/* Institutional Announcement + Language Strip (Non-sticky to preserve mobile viewport) */}
      <div className="bg-[#002D62] text-white py-2 px-4 border-b border-white/10">
        <div className="container mx-auto max-w-7xl flex flex-col sm:flex-row justify-center sm:justify-between items-center gap-2 text-[10px] md:text-xs font-bold tracking-wider">
          <div className="flex items-center justify-center gap-2.5 text-center">
            <span className="flex items-center gap-1.5 text-[#D4AF37]">
              <Star size={12} fill="currentColor" className="shrink-0" /> {t.nav_announcement}
            </span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-slate-200">{t.nav_estd}</span>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 max-w-full overflow-x-auto hide-scroll">
            <Globe size={12} className="text-[#D4AF37] shrink-0" />
            {languages.map((l) => (
              <button
                key={l.code}
                onClick={() => changeLang(l.code)}
                className={`whitespace-nowrap px-2.5 py-1 rounded text-[10px] font-bold transition-colors ${
                  currentLang === l.code
                    ? 'bg-[#D4AF37] text-[#002D62]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/20'
                }`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Compact Single-Row Sticky Navigation Header (3-Zone Top Bar Contract) */}
      <nav className="glass-header sticky top-0 z-50 border-b border-slate-200 py-2.5">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            {/* Zone 1: Brand Mark */}
            <a href="#top" className="shrink-0 flex items-center min-w-0">
              <img
                src={LOGO_URL}
                alt={BRAND_NAME}
                className="h-8 sm:h-9 md:h-11 max-w-[155px] sm:max-w-none object-contain"
                referrerPolicy="no-referrer"
              />
            </a>

            {/* Zone 2: Clean Single-Line Nav Links */}
            <div className="hidden lg:flex items-center gap-6 text-xs font-bold text-[#002D62]">
              <a href="#programs" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Programs</a>
              <a href="#economics" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Unit Economics</a>
              <a href="#models" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">SIP Models</a>
              <a href="#results" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">2026 Toppers</a>
              <a href="#roadmap" className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0">Roadmap</a>
            </div>

            {/* Zone 3: Proposal Download & Apply */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => openLeadGate('proposal_pdf')}
                className="hidden sm:inline-flex items-center gap-1.5 text-[#002D62] font-black text-xs hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download size={15} /> {t.nav_download}
              </button>
              <button
                type="button"
                onClick={() => openLeadGate('apply')}
                className="bg-[#002D62] text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-full font-black text-[11px] sm:text-xs hover:bg-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.nav_apply}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section (Mobile: Headline + short desc -> 2-step form -> extras; Desktop: classic 2-col layout) */}
      <section id="top" className="bg-luxury text-white pt-7 pb-12 lg:pt-24 lg:pb-28 overflow-hidden relative">
        <div className="container mx-auto px-4 max-w-7xl relative z-10 flex flex-col lg:grid lg:grid-cols-12 gap-6 lg:gap-14 lg:items-center">
          <div className="contents lg:block lg:col-span-7 lg:text-left">
            <div className="order-1 text-center lg:text-left">
              <p className="inline-flex items-center justify-center lg:justify-start gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2.5 lg:mb-3.5">
                <Trophy size={14} className="shrink-0" /> {t.hero_badge}
              </p>

              <h1 className="text-[29px] sm:text-5xl lg:text-7xl font-brand font-black leading-[1.1] mb-3 lg:mb-5 [text-wrap:balance]">
                {t.hero_title_p1}
                <span className="text-[#D4AF37]">{BRAND_NAME}</span>
                {t.hero_title_p2}
              </h1>

              <p className="lg:hidden text-sm sm:text-base text-slate-200 max-w-xl mx-auto font-normal leading-snug mb-1">
                {copy.hero_short_desc}
              </p>
              <p className="hidden lg:block text-xl text-slate-200 max-w-2xl font-normal leading-relaxed mb-7">
                {t.hero_desc}
              </p>
            </div>

            <div className="order-3 text-center lg:text-left pt-2 lg:pt-0">
              {/* Unboxed Program Stream Summary */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-2.5 sm:gap-x-3 gap-y-1.5 text-[11px] sm:text-xs font-bold text-[#D4AF37] mb-6 lg:mb-8">
                <span>NEET (UG)</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>JEE (Main + Advanced)</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>JEE (Main)</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Pre-Nurture Class 6th–12th</span>
              </div>

              {/* Lead-Gated Proposal Download CTA */}
              <div className="flex justify-center lg:justify-start mb-8 lg:mb-12">
                <button
                  type="button"
                  onClick={() => openLeadGate('proposal_pdf')}
                  className="w-full sm:w-auto px-7 sm:px-9 py-3.5 sm:py-4 bg-white/10 backdrop-blur-md text-white border border-white/25 rounded-2xl font-black text-xs sm:text-sm hover:bg-white/20 transition-colors inline-flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
                >
                  <Download size={17} /> {t.cta_download_kit}
                </button>
              </div>

              {/* Balanced 3-Column Verified Metrics */}
              <div className="grid grid-cols-3 gap-2.5 sm:gap-6 max-w-xl mx-auto lg:mx-0 pt-5 sm:pt-6 border-t border-white/10">
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="text-xl sm:text-3xl md:text-4xl font-black text-[#D4AF37] tabular-nums whitespace-nowrap">17+</div>
                  <div className="text-[10px] sm:text-[11px] uppercase font-bold text-slate-300 tracking-wide leading-tight">{t.stat_exp}</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium">ESTD 2012 · 14 Yrs</div>
                </div>
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="text-xl sm:text-3xl md:text-4xl font-black text-[#D4AF37] tabular-nums whitespace-nowrap">10,300+</div>
                  <div className="text-[10px] sm:text-[11px] uppercase font-bold text-slate-300 tracking-wide leading-tight">{t.stat_results}</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium">1,800+ IIT / AIIMS</div>
                </div>
                <div className="space-y-0.5 sm:space-y-1">
                  <div className="text-xl sm:text-3xl md:text-4xl font-black text-[#D4AF37] tabular-nums whitespace-nowrap">12–18 Mo</div>
                  <div className="text-[10px] sm:text-[11px] uppercase font-bold text-slate-300 tracking-wide leading-tight">{t.stat_payback}</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-400 font-medium leading-tight">{t.payback_note}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop) / Second Block (Mobile): 2-Step Lead Capture Form */}
          <div className="order-2 lg:col-span-5 w-full">
            <div
              id="hero-form-card"
              className="bg-white rounded-3xl p-5 sm:p-7 md:p-9 shadow-2xl border-t-[6px] border-[#D4AF37] text-slate-900"
            >
              {submitState === 'success' ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 className="text-2xl font-brand font-black text-[#002D62]">
                    {copy.success_title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    {copy.success_saved_note}
                  </p>
                  <a
                    href={savedWaUrl || fallbackHeroWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackSimpleEvent('whatsapp_click')}
                    className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 shadow-md transition-colors"
                  >
                    <MessageCircle size={17} /> {copy.continue_wa_btn}
                  </a>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="text-xl md:text-2xl font-brand font-black text-[#002D62]">
                      {t.form_title}
                    </h2>
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-500 whitespace-nowrap shrink-0">
                      {copy.step_prefix} {heroStep} {copy.of_word} 2
                    </span>
                  </div>

                  {/* 2-Step Progress Bar */}
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden mb-3.5">
                    <div
                      className="h-full bg-[#D4AF37] rounded-full transition-all duration-300"
                      style={{ width: heroStep === 1 ? '50%' : '100%' }}
                    />
                  </div>

                  {heroStep === 1 ? (
                    <form onSubmit={handleHeroStep1Next} className="space-y-3.5" noValidate>
                      <div>
                        <p className="text-xs font-black text-[#002D62] mb-2">{copy.role_prompt}</p>
                        <div className="grid grid-cols-2 gap-2">
                          {heroRoleOptions.map(({ value, label, Icon }) => {
                            const selected = formData.role === value;
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => {
                                  hasTypedInFormRef.current = true;
                                  setFormData((prev) => ({ ...prev, role: value }));
                                  if (heroStep1Error === 'role') setHeroStep1Error('');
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
                        {heroStep1Error === 'role' && (
                          <p className="text-[11px] font-bold text-red-600 mt-1.5">{copy.err_role}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="text"
                          autoComplete="address-level2"
                          placeholder={copy.city_placeholder}
                          required
                          value={formData.city}
                          className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold scroll-mb-28 ${
                            heroStep1Error === 'city'
                              ? 'border-red-500 bg-red-50/30'
                              : 'border-slate-200 focus:border-[#D4AF37]'
                          }`}
                          onChange={(e) => {
                            setFormData({ ...formData, city: e.target.value });
                            if (heroStep1Error === 'city') setHeroStep1Error('');
                          }}
                        />
                        {heroStep1Error === 'city' && (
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
                    <form onSubmit={(e) => void handleWhatsAppForm(e)} className="space-y-3.5" noValidate>
                      {/* Honest city match feedback */}
                      <div className="rounded-xl bg-amber-50 border border-[#D4AF37]/50 px-3.5 py-2.5 text-xs font-bold text-[#002D62] flex items-start gap-2">
                        <MapPin size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <span>
                          {heroCityMatch
                            ? copy.hero_city_matched.replace('{city}', heroCityMatch)
                            : copy.hero_city_other.replace('{city}', formData.city.trim())}
                        </span>
                      </div>

                      <div>
                        <input
                          type="text"
                          autoComplete="name"
                          placeholder={copy.name_placeholder}
                          required
                          value={formData.name}
                          className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold scroll-mb-28 ${getInputBorderClass('name')}`}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        {touched.name && errors.name && (
                          <p className="text-[11px] font-bold text-red-600 mt-1">{copy.err_name}</p>
                        )}
                      </div>

                      <div>
                        <input
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          placeholder={copy.phone_placeholder}
                          required
                          value={formData.phone}
                          className={`w-full px-4 py-3.5 bg-slate-50 border rounded-xl outline-none transition-colors text-sm font-semibold tabular-nums scroll-mb-28 ${getInputBorderClass('phone')}`}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: sanitizePhoneDraft(e.target.value) })
                          }
                        />
                        {touched.phone && errors.phone && (
                          <p className="text-[11px] font-bold text-red-600 mt-1">{copy.err_phone}</p>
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
                              href={savedWaUrl || fallbackHeroWaUrl}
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
                          onClick={() => setHeroStep(1)}
                          className="px-3.5 py-3.5 bg-slate-100 hover:bg-slate-200 text-[#002D62] rounded-xl font-black text-xs inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <ChevronLeft size={15} /> {copy.back_btn}
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 min-w-0 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-black py-3.5 px-3 rounded-xl shadow-lg transition-colors flex items-center justify-center gap-1.5 text-xs sm:text-sm scroll-mb-28 cursor-pointer"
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
                            navigateTo('privacy');
                          }}
                          className="text-[#002D62] font-bold underline hover:text-[#D4AF37]"
                        >
                          {copy.privacy_label}
                        </a>
                      </p>
                    </form>
                  )}

                  {/* Subtle trust line inside/under hero form */}
                  <p className="mt-3.5 pt-3 border-t border-slate-100 text-[11px] font-semibold text-slate-500 text-center flex items-center justify-center gap-1.5">
                    <ShieldCheck size={13} className="text-emerald-600 shrink-0" />
                    <span>{copy.trust_line}</span>
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Clean Trust Bar (Badges gated behind SHOW_BADGES until certificates are verified) */}
      <div className="bg-white py-6 sm:py-8 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-7xl">
          <div
            className={
              SHOW_BADGES
                ? 'grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-4 sm:gap-8 md:gap-14 text-slate-600'
                : 'flex flex-wrap items-center justify-center gap-6 text-slate-600'
            }
          >
            {SHOW_BADGES && (
              <>
                <div className="flex items-center justify-center gap-2 font-black text-xs sm:text-base md:text-lg text-[#002D62]">
                  <ShieldCheck className="text-[#D4AF37] shrink-0" size={18} /> ISO 9001:2015
                </div>
                <div className="flex items-center justify-center gap-2 font-black text-xs sm:text-base md:text-lg text-[#002D62]">
                  <Award className="text-[#D4AF37] shrink-0" size={18} /> Startup India
                </div>
                <div className="flex items-center justify-center gap-2 font-black text-xs sm:text-base md:text-lg text-[#002D62]">
                  <Star className="text-[#D4AF37] shrink-0" size={18} /> 4.9/5 Rating
                </div>
              </>
            )}
            <div className="flex items-center justify-center gap-2 font-black text-xs sm:text-base md:text-lg text-[#002D62]">
              <Trophy className="text-[#D4AF37] shrink-0" size={18} /> 14 Years of Excellence
            </div>
          </div>
        </div>
      </div>

      {/* Academic Programs, Information Bulletin & Verified Legacy Stats (PDF Pages 1–2) */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200" id="programs">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-10 items-start mb-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                Academic Session 2027–28 · Courses & Offerings
              </p>
              <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-6">
                Four High-Demand Academic Tracks
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {ACADEMIC_PROGRAMS.map((prog) => (
                  <div
                    key={prog.title}
                    className="p-6 rounded-2xl bg-slate-50 border border-slate-200"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mb-1">
                      {prog.target}
                    </div>
                    <h3 className="text-lg font-black text-[#002D62]">{prog.title}</h3>
                    <p className="text-xs font-semibold text-slate-500 mt-1">{prog.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#002D62] text-white rounded-3xl overflow-hidden border border-[#002D62]">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-slate-900">
                <img
                  src={studyKitImg}
                  alt="EduQuantum Kota Hard Copy Study Modules, CBT Analytics Tablet, Student Bag & OMR Sheet"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-7 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-1.5">
                  Information Bulletin & Student Kit
                </p>
                <h3 className="text-xl md:text-2xl font-brand font-black mb-5">
                  Turnkey Print + Digital Deliverables
                </h3>
                <ul className="space-y-2.5 mb-6">
                  {INFORMATION_BULLETIN.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm font-bold text-slate-100">
                      <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-white/15">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2.5">
                    Classroom Salient Features
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#D4AF37] font-semibold">
                    {SALIENT_FEATURES.map((feat, idx) => (
                      <React.Fragment key={feat}>
                        <span>{feat}</span>
                        {idx < SALIENT_FEATURES.length - 1 && (
                          <span className="text-white/25" aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Card Legacy Proof Strip (Responsive padding & text scale on mobile) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {LEGACY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-4 sm:p-6 md:p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center"
              >
                <div className="text-2xl sm:text-3xl md:text-4xl font-black text-[#002D62] tabular-nums mb-1">
                  {stat.value}
                </div>
                <div className="text-xs md:text-sm font-black text-[#002D62] mb-1 leading-snug">
                  {stat.label}
                </div>
                <div className="text-[11px] font-semibold text-slate-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparative Operational Analysis: Solo Venture vs. EduQuantum Franchise (PDF Page 3) */}
      <section className="py-16 md:py-24 bg-slate-50 border-b border-slate-200" id="solo_vs_franchise">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10 md:mb-12">
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
                Comparative Operational Analysis
              </p>
              <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
                {t.comp_title}
              </h2>
              <p className="text-slate-600 text-sm md:text-base">{t.comp_subtitle}</p>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-video rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-white">
                <img
                  src={kotaClassroomImg}
                  alt="Kota Smartboard Classroom Mentorship with JEE & NEET Students"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Mobile Card View (Zero Horizontal Cut-Off) */}
          <div className="md:hidden space-y-4">
            {SOLO_VS_FRANCHISE.map((row) => (
              <div
                key={row.pillar}
                className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3 shadow-sm"
              >
                <div className="text-sm font-black text-[#002D62]">{row.pillar}</div>
                <div className="p-3 rounded-xl bg-slate-50 text-xs text-slate-600">
                  <div className="font-bold uppercase tracking-wider text-[10px] text-slate-400 mb-1">
                    {t.comp_trad_title}
                  </div>
                  <div className="flex items-start gap-2">
                    <Minus size={14} className="text-slate-400 mt-0.5 shrink-0" />
                    <span>{row.solo}</span>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-amber-50/60 border border-[#D4AF37]/30 text-xs font-semibold text-[#002D62]">
                  <div className="font-black uppercase tracking-wider text-[10px] text-[#002D62]/70 mb-1">
                    {t.comp_edu_title}
                  </div>
                  <div className="flex items-start gap-2">
                    <Check size={14} className="text-emerald-600 mt-0.5 shrink-0" strokeWidth={3} />
                    <span>{row.eduquantum}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 3-Column Comparison Table */}
          <div className="hidden md:block bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#002D62] text-white text-xs uppercase tracking-wider">
                    <th className="py-5 px-6 font-black">Metric / Operational Pillar</th>
                    <th className="py-5 px-6 font-black text-slate-300">{t.comp_trad_title}</th>
                    <th className="py-5 px-6 font-black bg-[#D4AF37] text-[#002D62]">
                      {t.comp_edu_title}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {SOLO_VS_FRANCHISE.map((row) => (
                    <tr key={row.pillar} className="hover:bg-slate-50/70">
                      <td className="py-5 px-6 font-black text-[#002D62] align-top w-1/4">
                        {row.pillar}
                      </td>
                      <td className="py-5 px-6 text-slate-500 align-top">
                        <div className="flex items-start gap-2.5">
                          <Minus size={15} className="text-slate-400 mt-1 shrink-0" />
                          <span>{row.solo}</span>
                        </div>
                      </td>
                      <td className="py-5 px-6 font-semibold text-[#002D62] bg-amber-50/25 align-top">
                        <div className="flex items-start gap-2.5">
                          <Check size={15} className="text-emerald-600 mt-1 shrink-0" strokeWidth={3} />
                          <span>{row.eduquantum}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Architecture, Unit Economics & Profit Estimator (PDF Page 3) */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200" id="economics">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
              Unit Economics & ROI Model
            </p>
            <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
              {t.profit_title}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">{t.profit_subtitle}</p>
            <p className="text-xs font-semibold text-slate-500 mt-1.5">{t.profit_disclaimer}</p>
          </div>
          <ProfitEstimator onOpenGate={openLeadGate} />
        </div>
      </section>

      {/* SIP Models (18-Point Matrix), Capital/15% Royalty Terms & 7-Unit Architecture (PDF Pages 4–5) */}
      <SipComparisonSection onOpenGate={openLeadGate} />

      {/* Verified 2026 Toppers, Screening & Launch Roadmap, and 11-City Network (PDF Pages 6–8) */}
      <ToppersAndRoadmapSection onOpenGate={openLeadGate} />

      {/* Partner Success Stories Carousel */}
      <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200" id="stories">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
              {t.success_title}
            </h2>
            <div className="w-20 h-1.5 bg-[#D4AF37] mx-auto rounded-full" />
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-lg bg-white border border-slate-200">
              <div
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {centers.map((c, i) => (
                  <div
                    key={i}
                    className="min-w-full p-6 md:p-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
                  >
                    <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden shrink-0 border border-slate-200 bg-slate-100">
                      <img
                        src={c.image}
                        alt={c.name}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="w-full lg:w-1/2 text-left">
                      <div className="text-xs font-black uppercase text-[#D4AF37] mb-1.5 tracking-wider">
                        {c.franchisee}
                      </div>
                      <div className="text-2xl md:text-3xl font-black text-[#002D62] mb-5">
                        {c.name}
                      </div>
                      <div className="space-y-3 mb-6">
                        {(!c.hasResultClaims || SHOW_RESULT_CLAIMS) ? (
                          <>
                            <div className="flex items-center gap-2.5 text-sm font-bold text-[#002D62]">
                              <Zap className="text-[#D4AF37]" size={16} />
                              <span>{c.metric1}</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-sm font-bold text-[#002D62]">
                              <Target className="text-[#D4AF37]" size={16} />
                              <span>{c.metric2}</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center gap-2.5 text-sm font-bold text-[#002D62]">
                              <Zap className="text-[#D4AF37]" size={16} />
                              <span>{t.metric_hub}</span>
                            </div>
                            <div className="flex items-center gap-2.5 text-sm font-bold text-[#002D62]">
                              <Target className="text-[#D4AF37]" size={16} />
                              <span>{t.metric_market}</span>
                            </div>
                          </>
                        )}
                      </div>
                      <p className="text-slate-600 text-sm md:text-base leading-relaxed">
                        {c.desc}
                      </p>
                      {!SHOW_RESULT_CLAIMS && (
                        <p className="mt-4 pt-3 border-t border-slate-100 text-[11px] font-medium text-slate-500">
                          {t.results_note}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={prevSlide}
              aria-label="Previous partner story"
              className="hidden md:flex absolute -left-6 top-1/2 -translate-y-1/2 bg-white text-[#002D62] p-3 rounded-full shadow-lg border border-slate-200 hover:bg-[#D4AF37] transition-colors z-20"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next partner story"
              className="hidden md:flex absolute -right-6 top-1/2 -translate-y-1/2 bg-white text-[#002D62] p-3 rounded-full shadow-lg border border-slate-200 hover:bg-[#D4AF37] transition-colors z-20"
            >
              <ChevronRight size={20} />
            </button>

            {/* Mobile Carousel Controls Below Card (Zero Overlap) */}
            <div className="flex md:hidden items-center justify-center gap-4 mt-5">
              <button
                onClick={prevSlide}
                aria-label="Previous partner story"
                className="bg-white text-[#002D62] p-2.5 rounded-full shadow-sm border border-slate-200 active:bg-slate-100"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="text-xs font-black text-[#002D62] tabular-nums">
                {currentSlide + 1} / {centers.length}
              </span>
              <button
                onClick={nextSlide}
                aria-label="Next partner story"
                className="bg-white text-[#002D62] p-2.5 rounded-full shadow-sm border border-slate-200 active:bg-slate-100"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile (17+ Years, Zero IIT Guwahati Mentions) */}
      <section className="py-16 md:py-24 bg-[#002D62] text-white overflow-hidden" id="founder">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col lg:flex-row items-center gap-10 md:gap-20">
          <div className="lg:w-5/12 relative w-full max-w-md mx-auto lg:max-w-none">
            <img
              src={FOUNDER_IMAGE}
              alt={FOUNDER_NAME}
              width={600}
              height={750}
              loading="lazy"
              decoding="async"
              className="relative z-10 rounded-3xl shadow-2xl border border-white/15 w-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-3 right-3 md:-bottom-7 md:-right-7 bg-white text-[#002D62] px-5 py-3.5 md:px-7 md:py-5 rounded-2xl shadow-2xl z-20 border-2 border-[#D4AF37]">
              <div className="text-2xl md:text-4xl font-black tabular-nums">17+</div>
              <div className="text-[10px] uppercase font-black text-slate-500 tracking-wider">
                {t.exp_text}
              </div>
            </div>
          </div>

          <div className="lg:w-7/12 text-center lg:text-left mt-6 lg:mt-0">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
              {t.founder_badge}
            </p>
            <h2 className="text-3xl md:text-5xl font-brand font-black mb-5 leading-tight [text-wrap:balance]">
              {t.founder_title}
            </h2>
            <h3 className="text-xl md:text-2xl font-bold text-[#D4AF37] mb-6">
              {FOUNDER_NAME} ({FOUNDER_NICKNAME})
            </h3>
            <p className="text-base md:text-lg text-slate-200 leading-relaxed font-normal max-w-2xl mx-auto lg:mx-0">
              “{t.founder_quote}”
            </p>
          </div>
        </div>
      </section>

      {/* Elite Faculty Team Section */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200" id="faculty">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
              <Users size={15} /> {t.faculty_badge}
            </p>
            <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
              {t.faculty_title}
            </h2>
            <p className="text-slate-600 text-sm md:text-base">{t.faculty_desc}</p>
          </div>

          <FacultyList expText={t.exp_text} />
        </div>
      </section>

      {/* Campus Experience Gallery */}
      <section className="py-20 bg-slate-50 border-b border-slate-200" id="gallery">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-3">
              {t.gallery_title}
            </h2>
            <p className="text-slate-500 max-w-lg mx-auto text-sm md:text-base">
              {t.gallery_desc}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {galleryImages.map((img, i) => (
              <div
                key={i}
                className="aspect-video rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-white group"
              >
                <img
                  src={img}
                  alt={`EduQuantum Kota Campus ${i + 1}`}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer CTA Band */}
      <section className="py-12 md:py-16 bg-[#002D62] text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h2 className="text-2xl md:text-4xl font-brand font-black mb-3">
            {copy.cta_band_title}
          </h2>
          <p className="text-xs md:text-sm text-slate-300 mb-7">
            {copy.trust_line}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openLeadGate('fee_structure')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#D4AF37] hover:bg-amber-400 text-[#002D62] rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copy.cta_band_fee_btn} <ArrowRight size={16} />
            </button>
            <a
              href={`tel:${CALL_NUMBER}`}
              onClick={() => {
                analyticsTracker.trackAction('Clicked Call Button (Home CTA Band)');
                trackSimpleEvent('call_click');
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Phone size={16} /> {copy.cta_band_call_btn}
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Footer (Zero Visible Phone Numbers) */}
      <footer className="bg-slate-950 text-slate-400 pt-20 pb-12 text-left">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-10">
            <div className="md:col-span-2 space-y-6">
              <img
                src={LOGO_URL}
                width={200}
                height={56}
                loading="lazy"
                decoding="async"
                className="h-12 md:h-14 filter brightness-0 invert"
                alt={BRAND_NAME}
                referrerPolicy="no-referrer"
              />
              <div>
                <p className="text-xs font-black tracking-wider text-[#D4AF37] uppercase mb-2">
                  {LEGAL_ENTITY_NAME}
                </p>
                <p className="text-sm md:text-base leading-relaxed text-slate-300 max-w-lg">
                  {t.footer_quote}
                </p>
              </div>
              <div className="flex items-start gap-3 pt-2">
                <MapPin className="text-[#D4AF37] mt-0.5 shrink-0" size={18} />
                <div className="text-xs md:text-sm text-slate-300 leading-relaxed">
                  <span className="font-bold text-white block mb-1">{t.footer_visit}:</span>
                  District Centre - Jawahar Nagar, Kota (Rajasthan) - 324005
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-black text-xs uppercase tracking-widest mb-6">
                {t.footer_connect}
              </h4>
              <ul className="space-y-4 text-sm font-semibold">
                <li>
                  <a
                    href="https://eduquantumkota.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <Globe size={16} className="text-[#D4AF37]" /> Official Website
                  </a>
                </li>
                <li>
                  <a
                    href="https://share.google/c7M2pm9VhuvBw0t2l"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <MapPin size={16} className="text-[#D4AF37]" /> Google Business Profile
                  </a>
                </li>
                <li>
                  <a
                    href="https://play.google.com/store/apps/details?id=co.april2019.qtm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <Smartphone size={16} className="text-[#D4AF37]" /> E-Learning Mobile App
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/quantum_kota/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <Instagram size={16} className="text-[#D4AF37]" /> Instagram
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openLeadGate('proposal_pdf')}
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <BookOpen size={16} className="text-[#D4AF37]" /> 2027–28 Proposal PDF
                  </button>
                </li>
                <li>
                  <a
                    href="/franchise"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('franchise');
                    }}
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <ShieldCheck size={16} className="text-[#D4AF37]" /> Franchise Models & FAQ
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${CALL_NUMBER}`}
                    onClick={() => {
                      analyticsTracker.trackAction('Clicked Call Button (Footer)');
                      trackSimpleEvent('call_click');
                    }}
                    className="flex items-center gap-3 hover:text-[#D4AF37] transition-colors cursor-pointer"
                  >
                    <Phone size={16} className="text-[#D4AF37]" /> {t.cta_call}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 text-center sm:text-left">
              © 2026 {LEGAL_ENTITY_NAME}. {t.footer_copyright}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('privacy');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-[#D4AF37] border border-white/10 text-xs font-bold transition-colors shrink-0 cursor-pointer"
              >
                <ShieldCheck size={13} /> Privacy Policy
              </a>
              <button
                type="button"
                onClick={() => setShowAdminModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 hover:text-[#D4AF37] border border-white/10 text-xs font-bold transition-colors shrink-0"
              >
                <Lock size={13} /> Admin Login
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Silent Floating Call & WhatsApp CTAs (Desktop) */}
      <div className="hidden md:flex fixed bottom-8 right-8 z-[90] flex-col gap-3 items-center">
        <a
          href={`tel:${CALL_NUMBER}`}
          onClick={() => {
            analyticsTracker.trackAction('Clicked Call Button (Floating)');
            trackSimpleEvent('call_click');
          }}
          aria-label="Call Now"
          className="relative bg-[#002D62] text-white border-2 border-[#D4AF37] p-4 rounded-full shadow-2xl hover:scale-105 hover:bg-blue-900 transition-transform group flex items-center justify-center"
        >
          <Phone className="w-6 h-6 text-[#D4AF37]" />
          <span className="absolute right-full mr-4 bg-white text-[#002D62] px-4 py-2.5 rounded-xl text-xs font-black shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-200">
            {t.cta_call}
          </span>
        </a>
        <button
          onClick={() =>
            openWhatsApp(
              `Hi ${FOUNDER_NICKNAME}, I am interested in opening an EduQuantum Kota 2027–28 center in my city. Please share details.`
            )
          }
          aria-label="Chat on WhatsApp"
          className="relative bg-emerald-600 text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-transform group flex items-center justify-center"
        >
          <MessageCircle className="w-7 h-7" fill="white" />
          <span className="absolute right-full mr-4 bg-white text-[#002D62] px-4 py-2.5 rounded-xl text-xs font-black shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-slate-200">
            {t.cta_floating}
          </span>
        </button>
      </div>

      {/* Compact Sticky Mobile CTA Bar (hidden while gate, reminder, recurring popup, or chatbot is open) */}
      {!gateState && !showMobileReminder && !showRecurringPopup && !showAssistant && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-[95] px-2.5 sm:px-4 py-2.5 bg-white/95 backdrop-blur-md border-t border-slate-200 flex gap-2">
          <a
            href={`tel:${CALL_NUMBER}`}
            onClick={() => {
              analyticsTracker.trackAction('Clicked Call Button (Mobile Bar)');
              trackSimpleEvent('call_click');
            }}
            aria-label={t.cta_call}
            className="bg-emerald-600 text-white px-3 sm:px-4 py-3 rounded-xl font-black text-[11px] sm:text-xs inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 shadow-sm"
          >
            <Phone size={15} /> {t.cta_call}
          </a>
          <button
            type="button"
            onClick={() => openLeadGate('fee_structure')}
            className="flex-1 min-w-0 bg-[#002D62] text-white px-2.5 py-3 rounded-xl font-black text-[11px] sm:text-xs shadow-sm truncate cursor-pointer"
          >
            {copy.mobile_fee_btn}
          </button>
          <button
            type="button"
            onClick={() => openLeadGate('proposal_pdf')}
            aria-label={copy.mobile_pdf_btn}
            className="bg-[#D4AF37] text-[#002D62] px-3 sm:px-4 py-3 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download size={15} /> {copy.mobile_pdf_btn}
          </button>
        </div>
      )}

      {/* Gentle Mobile Reminder Sheet (<= 40% height, once per 7 days, after 40s + 50% scroll) */}
      <AnimatePresence>
        {showMobileReminder && !gateState && !showAssistant && (
          <div className="md:hidden fixed inset-x-0 bottom-0 z-[105] p-3">
            <div
              role="dialog"
              aria-label={copy.reminder_title}
              className="bg-white rounded-2xl border-2 border-[#D4AF37] shadow-2xl p-4 max-h-[40dvh] flex flex-col gap-3"
            >
              <p className="text-sm font-black text-[#002D62] text-center leading-snug">
                {copy.reminder_title}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    markReminderShown();
                    setShowMobileReminder(false);
                  }}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 rounded-xl font-bold text-xs shrink-0 cursor-pointer"
                >
                  {copy.reminder_dismiss}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    markReminderShown();
                    setShowMobileReminder(false);
                    openLeadGate('fee_structure');
                  }}
                  className="flex-1 py-2.5 bg-[#002D62] text-white rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copy.reminder_cta} <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {gateState && (
          <LeadGateModal
            context={gateState.context}
            extraMeta={gateState.extraMeta}
            lang={currentLang}
            onClose={() => setGateState(null)}
            onOpenPrivacy={() => {
              setGateState(null);
              navigateTo('privacy');
            }}
            onLeadSubmitted={() => {
              hasSubmittedLeadRef.current = true;
              markLeadSubmitted();
              setShowRecurringPopup(false);
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRecurringPopup && !gateState && !showAssistant && !showAdminModal && (
          <RecurringEnquiryPopup
            lang={currentLang}
            title={t.form_title}
            subtitle={t.form_subtitle}
            draft={recurringDraft}
            onDraftChange={setRecurringDraft}
            onClose={() => {
              setShowRecurringPopup(false);
              if (!hasSubmittedLeadRef.current && !hasSubmittedLead()) {
                setRecurringCycle((c) => c + 1);
              }
            }}
            onOpenPrivacy={() => {
              setShowRecurringPopup(false);
              navigateTo('privacy');
            }}
            onLeadSubmitted={() => {
              hasSubmittedLeadRef.current = true;
              markLeadSubmitted();
            }}
          />
        )}
      </AnimatePresence>

      {showAdminModal && (
        <Suspense fallback={null}>
          <AdminDashboardModal
            isOpen={showAdminModal}
            onClose={() => setShowAdminModal(false)}
          />
        </Suspense>
      )}

      <FranchiseAssistantPopup
        isOpen={showAssistant}
        onOpen={() => {
          setShowMobileReminder(false);
          setShowRecurringPopup(false);
          setShowAssistant(true);
        }}
        onClose={() => setShowAssistant(false)}
        initialLang={currentLang}
        hideLauncherMobile={
          isHeroFormVisible ||
          isAnyInputFocused ||
          Boolean(gateState) ||
          showMobileReminder ||
          showRecurringPopup
        }
        onOpenPrivacy={() => navigateTo('privacy')}
        onLeadSubmitted={() => {
          hasSubmittedLeadRef.current = true;
          markLeadSubmitted();
          setGateState(null);
          setShowMobileReminder(false);
          setShowRecurringPopup(false);
        }}
      />

      <style>{`
        .hide-scroll::-webkit-scrollbar { display: none; }
        .hide-scroll { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
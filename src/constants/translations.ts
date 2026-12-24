import { LeadGateContext } from '../utils/gateTypes';

export type UiLang = 'en' | 'hi' | 'mr' | 'gu';

export interface GateContextCopy {
  title: string;
  subtitle: string;
  cta: string;
}

export interface SharedUiCopy {
  trust_line: string;
  role_prompt: string;
  role_coaching: string;
  role_school: string;
  role_investor: string;
  role_teacher: string;
  city_placeholder: string;
  name_placeholder: string;
  phone_placeholder: string;
  call_time_label: string;
  call_time_optional: string;
  call_morning: string;
  call_afternoon: string;
  call_evening: string;
  step_prefix: string;
  of_word: string;
  next_btn: string;
  back_btn: string;
  hero_step1_btn: string;
  hero_step2_btn: string;
  hero_short_desc: string;
  hero_city_matched: string;
  hero_city_other: string;
  err_role: string;
  err_city: string;
  err_name: string;
  err_phone: string;
  loading_text: string;
  success_title: string;
  success_saved_note: string;
  open_pdf_btn: string;
  continue_wa_btn: string;
  error_title: string;
  try_again_btn: string;
  wa_btn: string;
  call_btn: string;
  consent_prefix: string;
  privacy_label: string;
  close_label: string;
  reminder_title: string;
  reminder_cta: string;
  reminder_dismiss: string;
  mobile_fee_btn: string;
  mobile_pdf_btn: string;
  cta_band_title: string;
  cta_band_fee_btn: string;
  cta_band_call_btn: string;
  gate_contexts: Record<LeadGateContext, GateContextCopy>;
}

export const SHARED_TRANSLATIONS: Record<UiLang, SharedUiCopy> = {
  en: {
    trust_line: 'Since 2012, 10,300+ students taught, Kota head office support',
    role_prompt: 'You are a...',
    role_coaching: 'Coaching Owner',
    role_school: 'School Owner',
    role_investor: 'Investor',
    role_teacher: 'Teacher / Educator',
    city_placeholder: 'City / District',
    name_placeholder: 'Full Name',
    phone_placeholder: '10-Digit WhatsApp Number',
    call_time_label: 'Best time to call',
    call_time_optional: 'Optional',
    call_morning: 'Morning',
    call_afternoon: 'Afternoon',
    call_evening: 'Evening',
    step_prefix: 'Step',
    of_word: 'of',
    next_btn: 'Continue',
    back_btn: 'Back',
    hero_step1_btn: 'Check My City',
    hero_step2_btn: 'Get Fee & Availability on WhatsApp',
    hero_short_desc: 'Bring Kota’s NEET, JEE & Foundation system to your city with full faculty and study module support.',
    hero_city_matched: 'We already have a partner centre in {city}. Our team will confirm nearby options.',
    hero_city_other: '{city} noted. Our head office will confirm availability for your city.',
    err_role: 'Please choose your role',
    err_city: 'Please enter your city or district',
    err_name: 'Please enter your full name',
    err_phone: 'Please enter a valid 10-digit Indian mobile number',
    loading_text: 'Please wait...',
    success_title: 'Thank you! Our team will contact you soon.',
    success_saved_note: 'Your details are saved safely.',
    open_pdf_btn: 'Open PDF',
    continue_wa_btn: 'Continue on WhatsApp',
    error_title: 'Could not save your details right now. Please try again or reach us directly.',
    try_again_btn: 'Try Again',
    wa_btn: 'WhatsApp',
    call_btn: 'Call Now',
    consent_prefix: 'By submitting, you agree to be contacted about the franchise.',
    privacy_label: 'Privacy Policy',
    close_label: 'Close',
    reminder_title: 'Want the fee structure for your city?',
    reminder_cta: 'Get Fee Details',
    reminder_dismiss: 'Not now',
    mobile_fee_btn: 'Get Fee Details',
    mobile_pdf_btn: 'PDF',
    cta_band_title: 'Still have questions? Talk to our team.',
    cta_band_fee_btn: 'Get Fee Details',
    cta_band_call_btn: 'Call Now',
    gate_contexts: {
      proposal_pdf: {
        title: 'Get the 2027–28 Franchise Proposal (PDF)',
        subtitle: 'Enter 2 quick details to open the complete proposal PDF immediately.',
        cta: 'Get the PDF',
      },
      fee_structure: {
        title: 'Get the fee structure for your city',
        subtitle: 'Our head office will share city-tier association fee and terms on WhatsApp.',
        cta: 'Get Fee Details',
      },
      financial_sheet: {
        title: 'Get your Detailed Financial Sheet',
        subtitle: 'We will share the full cost breakdown using your selected student count and fee.',
        cta: 'Get Financial Sheet',
      },
      premium_model: {
        title: 'Get Premium Model Details',
        subtitle: 'Full details on faculty backup, 6 seminars, E-Learning App and fee terms.',
        cta: 'Get Premium Details',
      },
      advance_model: {
        title: 'Get Advance Model Details',
        subtitle: 'Full details on inclusions, study material, 2 seminars and fee terms.',
        cta: 'Get Advance Details',
      },
      blueprint: {
        title: 'Get Your Track-Specific Blueprint',
        subtitle: 'Receive the launch roadmap tailored for your school or coaching centre.',
        cta: 'Get Blueprint',
      },
      screening: {
        title: 'Book a Profile Screening Call',
        subtitle: 'Speak with our Kota head office team about your city and readiness.',
        cta: 'Book Screening Call',
      },
      city_check: {
        title: 'Check Nearby City Options',
        subtitle: 'Our team will confirm current partner zones and nearby city options.',
        cta: 'Check Availability',
      },
      apply: {
        title: 'Apply for 2027–28 Partnership',
        subtitle: 'Share your basic details so our onboarding team can connect with you.',
        cta: 'Request Partnership Details',
      },
    },
  },
  hi: {
    trust_line: '2012 से, 10,300+ छात्र पढ़ाए गए, कोटा हेड ऑफिस सपोर्ट',
    role_prompt: 'आप कौन हैं?',
    role_coaching: 'कोचिंग मालिक',
    role_school: 'स्कूल मालिक',
    role_investor: 'निवेशक',
    role_teacher: 'शिक्षक / अध्यापक',
    city_placeholder: 'शहर / जिला',
    name_placeholder: 'पूरा नाम',
    phone_placeholder: '10-अंकों का WhatsApp नंबर',
    call_time_label: 'कॉल करने का सही समय',
    call_time_optional: 'वैकल्पिक',
    call_morning: 'सुबह',
    call_afternoon: 'दोपहर',
    call_evening: 'शाम',
    step_prefix: 'स्टेप',
    of_word: 'में से',
    next_btn: 'आगे बढ़ें',
    back_btn: 'पीछे जाएं',
    hero_step1_btn: 'मेरा शहर चेक करें',
    hero_step2_btn: 'WhatsApp पर फीस और उपलब्धता पाएं',
    hero_short_desc: 'कोटा का NEET, JEE और फाउंडेशन सिस्टम फैकल्टी व स्टडी मॉड्यूल सपोर्ट के साथ अपने शहर में लाएं।',
    hero_city_matched: '{city} में हमारा पार्टनर सेंटर पहले से है। हमारी टीम नजदीकी विकल्प बताएगी।',
    hero_city_other: '{city} नोट कर लिया गया है। हमारा हेड ऑफिस आपके शहर की उपलब्धता कन्फर्म करेगा।',
    err_role: 'कृपया अपनी भूमिका चुनें',
    err_city: 'कृपया अपने शहर या जिले का नाम लिखें',
    err_name: 'कृपया अपना पूरा नाम लिखें',
    err_phone: 'कृपया सही 10-अंकों का भारतीय मोबाइल नंबर डालें',
    loading_text: 'कृपया प्रतीक्षा करें...',
    success_title: 'Thank you! Our team will contact you soon.',
    success_saved_note: 'आपकी जानकारी सुरक्षित सेव हो गई है।',
    open_pdf_btn: 'PDF खोलें',
    continue_wa_btn: 'WhatsApp पर जारी रखें',
    error_title: 'अभी आपकी जानकारी सेव नहीं हो सकी। कृपया दोबारा प्रयास करें या सीधे संपर्क करें।',
    try_again_btn: 'दोबारा कोशिश करें',
    wa_btn: 'WhatsApp',
    call_btn: 'अभी कॉल करें',
    consent_prefix: 'सबमिट करके आप फ्रैंचाइज़ी के लिए संपर्क किए जाने पर सहमति देते हैं।',
    privacy_label: 'गोपनीयता नीति',
    close_label: 'बंद करें',
    reminder_title: 'क्या आप अपने शहर की फीस जानना चाहते हैं?',
    reminder_cta: 'फीस डिटेल पाएं',
    reminder_dismiss: 'अभी नहीं',
    mobile_fee_btn: 'फीस डिटेल पाएं',
    mobile_pdf_btn: 'PDF',
    cta_band_title: 'क्या कोई सवाल है? हमारी टीम से बात करें।',
    cta_band_fee_btn: 'फीस डिटेल पाएं',
    cta_band_call_btn: 'अभी कॉल करें',
    gate_contexts: {
      proposal_pdf: {
        title: '2027–28 फ्रैंचाइज़ी प्रस्ताव (PDF) प्राप्त करें',
        subtitle: 'पूरा प्रस्ताव PDF तुरंत खोलने के लिए 2 आसान जानकारी भरें।',
        cta: 'PDF प्राप्त करें',
      },
      fee_structure: {
        title: 'अपने शहर की फीस संरचना जानें',
        subtitle: 'हमारा हेड ऑफिस WhatsApp पर आपके शहर के अनुसार एसोसिएशन शुल्क बताएगा।',
        cta: 'फीस डिटेल पाएं',
      },
      financial_sheet: {
        title: 'विस्तृत वित्तीय शीट प्राप्त करें',
        subtitle: 'आपके चुने हुए छात्रों की संख्या और फीस के अनुसार पूरा विवरण मिलेगा।',
        cta: 'वित्तीय शीट पाएं',
      },
      premium_model: {
        title: 'प्रीमियम मॉडल की पूरी जानकारी पाएं',
        subtitle: 'फैकल्टी बैकअप, 6 सेमिनार, ई-लर्निंग ऐप और शुल्क की पूरी जानकारी।',
        cta: 'प्रीमियम डिटेल पाएं',
      },
      advance_model: {
        title: 'एडवांस मॉडल की पूरी जानकारी पाएं',
        subtitle: 'स्टडी मटेरियल, 2 सेमिनार, मार्केटिंग सपोर्ट और शुल्क की पूरी जानकारी।',
        cta: 'एडवांस डिटेल पाएं',
      },
      blueprint: {
        title: 'अपने ट्रैक का ब्लूप्रिंट प्राप्त करें',
        subtitle: 'अपने स्कूल या कोचिंग सेंटर के लिए लॉन्च रोडमैप पाएं।',
        cta: 'ब्लूप्रिंट पाएं',
      },
      screening: {
        title: 'प्रोफाइल स्क्रीनिंग कॉल बुक करें',
        subtitle: 'अपने शहर और तैयारी के बारे में कोटा हेड ऑफिस टीम से बात करें।',
        cta: 'स्क्रीनिंग कॉल बुक करें',
      },
      city_check: {
        title: 'नजदीकी शहर के विकल्प जानें',
        subtitle: 'हमारी टीम नजदीकी उपलब्ध क्षेत्रों की जानकारी कन्फर्म करेगी।',
        cta: 'उपलब्धता चेक करें',
      },
      apply: {
        title: '2027–28 पार्टनरशिप के लिए आवेदन करें',
        subtitle: 'अपनी बुनियादी जानकारी दें ताकि हमारी टीम आपसे संपर्क कर सके।',
        cta: 'पार्टनरशिप डिटेल पाएं',
      },
    },
  },
  mr: {
    trust_line: '२०१२ पासून, १०,३००+ विद्यार्थी शिकवले, कोटा मुख्य कार्यालय सहाय्य',
    role_prompt: 'तुम्ही कोण आहात?',
    role_coaching: 'कोचिंग संचालक',
    role_school: 'शाळा संचालक',
    role_investor: 'गुंतवणूकदार',
    role_teacher: 'शिक्षक / प्राध्यापक',
    city_placeholder: 'शहर / जिल्हा',
    name_placeholder: 'पूर्ण नाव',
    phone_placeholder: '१०-अंकी WhatsApp क्रमांक',
    call_time_label: 'कॉल करण्याची योग्य वेळ',
    call_time_optional: 'ऐच्छिक',
    call_morning: 'सकाळी',
    call_afternoon: 'दुपारी',
    call_evening: 'संध्याकाळी',
    step_prefix: 'टप्पा',
    of_word: 'पैकी',
    next_btn: 'पुढे जा',
    back_btn: 'मागे जा',
    hero_step1_btn: 'माझे शहर तपासा',
    hero_step2_btn: 'WhatsApp वर शुल्क व उपलब्धता मिळवा',
    hero_short_desc: 'कोटाची NEET, JEE आणि फाउंडेशन प्रणाली प्राध्यापक व अभ्यास साहित्यासह तुमच्या शहरात आणा.',
    hero_city_matched: '{city} मध्ये आमचे भागीदार केंद्र आधीच आहे. आमची टीम जवळचे पर्याय सांगेल.',
    hero_city_other: '{city} नोंदवले आहे. आमचे मुख्य कार्यालय तुमच्या शहराची उपलब्धता निश्चित करेल.',
    err_role: 'कृपया तुमची भूमिका निवडा',
    err_city: 'कृपया तुमचे शहर किंवा जिल्हा लिहा',
    err_name: 'कृपया तुमचे पूर्ण नाव लिहा',
    err_phone: 'कृपया वैध १०-अंकी भारतीय मोबाइल क्रमांक टाका',
    loading_text: 'कृपया थांबा...',
    success_title: 'Thank you! Our team will contact you soon.',
    success_saved_note: 'तुमची माहिती सुरक्षित जतन झाली आहे.',
    open_pdf_btn: 'PDF उघडा',
    continue_wa_btn: 'WhatsApp वर पुढे जा',
    error_title: 'सध्या माहिती जतन करता आली नाही. कृपया पुन्हा प्रयत्न करा किंवा थेट संपर्क साधा.',
    try_again_btn: 'पुन्हा प्रयत्न करा',
    wa_btn: 'WhatsApp',
    call_btn: 'आता कॉल करा',
    consent_prefix: 'सबमिट करून तुम्ही फ्रँचायझीबद्दल संपर्क साधण्यास संमती देता.',
    privacy_label: 'गोपनीयता धोरण',
    close_label: 'बंद करा',
    reminder_title: 'तुमच्या शहराचे शुल्क जाणून घ्यायचे आहे का?',
    reminder_cta: 'शुल्क माहिती घ्या',
    reminder_dismiss: 'आत्ता नको',
    mobile_fee_btn: 'शुल्क माहिती घ्या',
    mobile_pdf_btn: 'PDF',
    cta_band_title: 'अजून काही प्रश्न आहेत का? आमच्या टीमशी बोला.',
    cta_band_fee_btn: 'शुल्क माहिती घ्या',
    cta_band_call_btn: 'आता कॉल करा',
    gate_contexts: {
      proposal_pdf: {
        title: '२०२७–२८ फ्रँचायझी प्रस्ताव (PDF) मिळवा',
        subtitle: 'संपूर्ण प्रस्ताव PDF लगेच उघडण्यासाठी २ सोपी माहिती भरा.',
        cta: 'PDF मिळवा',
      },
      fee_structure: {
        title: 'तुमच्या शहराची शुल्क रचना मिळवा',
        subtitle: 'आमचे मुख्य कार्यालय WhatsApp वर तुमच्या शहराप्रमाणे शुल्क सांगेल.',
        cta: 'शुल्क माहिती घ्या',
      },
      financial_sheet: {
        title: 'सविस्तर आर्थिक पत्रक मिळवा',
        subtitle: 'तुम्ही निवडलेल्या विद्यार्थी संख्या आणि शुल्कानुसार पूर्ण तपशील मिळवा.',
        cta: 'आर्थिक पत्रक घ्या',
      },
      premium_model: {
        title: 'प्रीमियम मॉडेलची संपूर्ण माहिती मिळवा',
        subtitle: 'प्राध्यापक बॅकअप, ६ सेमिनार, ई-लर्निंग अ‍ॅप आणि शुल्क तपशील.',
        cta: 'प्रीमियम माहिती घ्या',
      },
      advance_model: {
        title: 'अ‍ॅडव्हान्स मॉडेलची संपूर्ण माहिती मिळवा',
        subtitle: 'अभ्यास साहित्य, २ सेमिनार, मार्केटिंग सहाय्य आणि शुल्क तपशील.',
        cta: 'अ‍ॅडव्हान्स माहिती घ्या',
      },
      blueprint: {
        title: 'तुमच्या ट्रॅकचा ब्लूप्रिंट मिळवा',
        subtitle: 'तुमच्या शाळेसाठी किंवा कोचिंग सेंटरसाठी लॉन्च आराखडा मिळवा.',
        cta: 'ब्लूप्रिंट घ्या',
      },
      screening: {
        title: 'प्रोफाइल स्क्रीनिंग कॉल बुक करा',
        subtitle: 'तुमचे शहर आणि तयारीबाबत कोटा मुख्य कार्यालयाशी बोला.',
        cta: 'स्क्रीनिंग कॉल बुक करा',
      },
      city_check: {
        title: 'जवळच्या शहरांचे पर्याय तपासा',
        subtitle: 'आमची टीम जवळच्या उपलब्ध भागांची माहिती निश्चित करेल.',
        cta: 'उपलब्धता तपासा',
      },
      apply: {
        title: '२०२७–२८ भागीदारीसाठी अर्ज करा',
        subtitle: 'तुमची प्राथमिक माहिती द्या जेणेकरून आमची टीम संपर्क साधेल.',
        cta: 'भागीदारी माहिती घ्या',
      },
    },
  },
  gu: {
    trust_line: '૨૦૧૨ થી, ૧૦,૩૦૦+ વિદ્યાર્થીઓ શિક્ષિત, કોટા હેડ ઓફિસ સપોર્ટ',
    role_prompt: 'તમે કોણ છો?',
    role_coaching: 'કોચિંગ સંચાલક',
    role_school: 'શાળા સંચાલક',
    role_investor: 'રોકાણકાર',
    role_teacher: 'શિક્ષક / પ્રાધ્યાપક',
    city_placeholder: 'શહેર / જિલ્લો',
    name_placeholder: 'પૂરું નામ',
    phone_placeholder: '૧૦-અંકનો WhatsApp નંબર',
    call_time_label: 'કૉલ કરવાનો યોગ્ય સમય',
    call_time_optional: 'વૈકલ્પિક',
    call_morning: 'સવારે',
    call_afternoon: 'બપોરે',
    call_evening: 'સાંજે',
    step_prefix: 'પગલું',
    of_word: 'માંથી',
    next_btn: 'આગળ વધો',
    back_btn: 'પાછા જાઓ',
    hero_step1_btn: 'મારું શહેર તપાસો',
    hero_step2_btn: 'WhatsApp પર ફી અને ઉપલબ્ધતા મેળવો',
    hero_short_desc: 'કોટાની NEET, JEE અને ફાઉન્ડેશન સિસ્ટમ ફેકલ્ટી અને સ્ટડી મોડ્યુલ સપોર્ટ સાથે તમારા શહેરમાં લાવો.',
    hero_city_matched: '{city} માં અમારું પાર્ટનર સેન્ટર પહેલેથી છે. અમારી ટીમ નજીકના વિકલ્પો જણાવશે.',
    hero_city_other: '{city} નોંધવામાં આવ્યું છે. અમારી હેડ ઓફિસ તમારા શહેરની ઉપલબ્ધતા જણાવશે.',
    err_role: 'કૃપા કરીને તમારી ભૂમિકા પસંદ કરો',
    err_city: 'કૃપા કરીને તમારા શહેર અથવા જિલ્લાનું નામ લખો',
    err_name: 'કૃપા કરીને તમારું પૂરું નામ લખો',
    err_phone: 'કૃપા કરીને માન્ય ૧૦-અંકનો ભારતીય મોબાઇલ નંબર દાખલ કરો',
    loading_text: 'કૃપા કરીને રાહ જુઓ...',
    success_title: 'Thank you! Our team will contact you soon.',
    success_saved_note: 'તમારી વિગતો સુરક્ષિત રીતે સેવ થઈ ગઈ છે.',
    open_pdf_btn: 'PDF ખોલો',
    continue_wa_btn: 'WhatsApp પર ચાલુ રાખો',
    error_title: 'હાલમાં વિગતો સેવ થઈ શકી નથી. કૃપા કરીને ફરી પ્રયાસ કરો અથવા સીધો સંપર્ક કરો.',
    try_again_btn: 'ફરી પ્રયાસ કરો',
    wa_btn: 'WhatsApp',
    call_btn: 'હમણાં કૉલ કરો',
    consent_prefix: 'સબમિટ કરીને તમે ફ્રેન્ચાઇઝી અંગે સંપર્ક કરવા માટે સંમતિ આપો છો.',
    privacy_label: 'ગોપનીયતા નીતિ',
    close_label: 'બંધ કરો',
    reminder_title: 'તમારા શહેરનું ફી માળખું જાણવા માંગો છો?',
    reminder_cta: 'ફી વિગત મેળવો',
    reminder_dismiss: 'હમણાં નહીં',
    mobile_fee_btn: 'ફી વિગત મેળવો',
    mobile_pdf_btn: 'PDF',
    cta_band_title: 'હજી કોઈ પ્રશ્ન છે? અમારી ટીમ સાથે વાત કરો.',
    cta_band_fee_btn: 'ફી વિગત મેળવો',
    cta_band_call_btn: 'હમણાં કૉલ કરો',
    gate_contexts: {
      proposal_pdf: {
        title: '૨૦૨૭–૨૮ ફ્રેન્ચાઇઝી પ્રસ્તાવ (PDF) મેળવો',
        subtitle: 'સંપૂર્ણ પ્રસ્તાવ PDF તરત ખોલવા માટે ૨ સરળ વિગતો ભરો.',
        cta: 'PDF મેળવો',
      },
      fee_structure: {
        title: 'તમારા શહેરનું ફી માળખું મેળવો',
        subtitle: 'અમારી હેડ ઓફિસ WhatsApp પર તમારા શહેર મુજબ ફી વિગતો આપશે.',
        cta: 'ફી વિગત મેળવો',
      },
      financial_sheet: {
        title: 'વિગતવાર નાણાકીય શીટ મેળવો',
        subtitle: 'તમે પસંદ કરેલ વિદ્યાર્થી સંખ્યા અને ફી મુજબ સંપૂર્ણ વિગત મેળવો.',
        cta: 'નાણાકીય શીટ મેળવો',
      },
      premium_model: {
        title: 'પ્રીમિયમ મોડેલની સંપૂર્ણ વિગતો મેળવો',
        subtitle: 'ફેકલ્ટી બેકઅપ, ૬ સેમિનાર, ઈ-લર્નિંગ એપ અને ફીની વિગતો.',
        cta: 'પ્રીમિયમ વિગતો મેળવો',
      },
      advance_model: {
        title: 'એડવાન્સ મોડેલની સંપૂર્ણ વિગતો મેળવો',
        subtitle: 'સ્ટડી મટિરિયલ, ૨ સેમિનાર, માર્કેટિંગ સપોર્ટ અને ફીની વિગતો.',
        cta: 'એડવાન્સ વિગતો મેળવો',
      },
      blueprint: {
        title: 'તમારા ટ્રેકનો બ્લુપ્રિન્ટ મેળવો',
        subtitle: 'તમારી શાળા અથવા કોચિંગ સેન્ટર માટે લોન્ચ રોડમેપ મેળવો.',
        cta: 'બ્લુપ્રિન્ટ મેળવો',
      },
      screening: {
        title: 'પ્રોફાઇલ સ્ક્રીનિંગ કૉલ બુક કરો',
        subtitle: 'તમારા શહેર અને તૈયારી અંગે કોટા હેડ ઓફિસ ટીમ સાથે વાત કરો.',
        cta: 'સ્ક્રીનિંગ કૉલ બુક કરો',
      },
      city_check: {
        title: 'નજીકના શહેરના વિકલ્પો તપાસો',
        subtitle: 'અમારી ટીમ નજીકના ઉપલબ્ધ વિસ્તારોની માહિતી આપશે.',
        cta: 'ઉપલબ્ધતા તપાસો',
      },
      apply: {
        title: '૨૦૨૭–૨૮ ભાગીદારી માટે અરજી કરો',
        subtitle: 'તમારી પ્રાથમિક વિગતો આપો જેથી અમારી ટીમ તમારો સંપર્ક કરી શકે.',
        cta: 'ભાગીદારી વિગતો મેળવો',
      },
    },
  },
};

export function getSharedCopy(lang: string): SharedUiCopy {
  if (lang === 'hi' || lang === 'mr' || lang === 'gu') {
    return SHARED_TRANSLATIONS[lang];
  }
  return SHARED_TRANSLATIONS.en;
}

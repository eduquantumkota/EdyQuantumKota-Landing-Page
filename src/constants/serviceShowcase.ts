import { INVESTMENT_RANGE, ANNUAL_ROYALTY_RATE } from './faculties';

export type ShowcaseLang = 'en' | 'hi' | 'mr' | 'gu';

export interface AudienceCardCopy {
  id: 'owners' | 'teachers' | 'investors';
  roleValue: string;
  title: string;
  summary: string;
  points: [string, string, string];
  cta: string;
}

export interface CoreServiceCopy {
  num: string;
  title: string;
  desc: string;
  outcome: string;
  featured?: boolean;
}

export interface LaunchStepCopy {
  num: string;
  title: string;
  desc: string;
}

export interface ModelCardCopy {
  key: 'advance' | 'premium';
  kicker: string;
  title: string;
  subtitle: string;
  highlights: string[];
  cta: string;
  recommended?: boolean;
}

export interface FaqItemCopy {
  q: string;
  a: string;
}

export interface ServiceShowcaseCopy {
  nav_services: string;
  nav_models: string;
  nav_team: string;
  nav_stories: string;
  nav_cta: string;
  hero_kicker: string;
  hero_headline_before: string;
  hero_headline_after: string;
  hero_sub: string;
  hero_short: string;
  hero_tracks: string;
  hero_investment_line: string;
  hero_investment_note: string;
  hero_trust_note: string;
  audience_kicker: string;
  audience_title: string;
  audience_subtitle: string;
  audiences: [AudienceCardCopy, AudienceCardCopy, AudienceCardCopy];
  services_kicker: string;
  services_title: string;
  services_subtitle: string;
  services_tracks_label: string;
  services_tracks_list: string;
  services: [
    CoreServiceCopy,
    CoreServiceCopy,
    CoreServiceCopy,
    CoreServiceCopy,
    CoreServiceCopy,
    CoreServiceCopy
  ];
  process_kicker: string;
  process_title: string;
  process_cta: string;
  steps: [LaunchStepCopy, LaunchStepCopy, LaunchStepCopy];
  models_kicker: string;
  models_title: string;
  models_subtitle: string;
  models_royalty_note: string;
  models_page_link: string;
  models: [ModelCardCopy, ModelCardCopy];
  network_label: string;
  franchise_hero_title: string;
  franchise_hero_sub: string;
  franchise_faq_title: string;
  franchise_faqs: FaqItemCopy[];
}

export const SERVICE_SHOWCASE: Record<ShowcaseLang, ServiceShowcaseCopy> = {
  en: {
    nav_services: 'Services',
    nav_models: 'Models',
    nav_team: 'Team',
    nav_stories: 'Stories',
    nav_cta: 'Get Details',
    hero_kicker: 'Kota Academic Franchise · Session 2027–28',
    hero_headline_before: 'Run a ',
    hero_headline_after: ' Center With Full Kota Support',
    hero_sub:
      'We handle the hard parts of running a NEET, JEE & Foundation institute — study modules, faculty support, CBT testing, and launch marketing — so you can focus on students and growth.',
    hero_short:
      'Ready-made NEET, JEE & Foundation system with Kota study modules, faculty support, and launch marketing.',
    hero_tracks: 'NEET (UG) · JEE (Main + Advanced) · Foundation 6th–12th',
    hero_investment_line: `*Total investment ${INVESTMENT_RANGE}* · ${ANNUAL_ROYALTY_RATE} annual royalty`,
    hero_investment_note: '*Exact fee depends on city tier and model',
    hero_trust_note: 'For Coaching Owners, School Owners, Teachers & Investors',
    audience_kicker: 'Who We Partner With',
    audience_title: 'Built for Owners, Teachers & Investors',
    audience_subtitle:
      'You bring local trust and space. Our Kota head office supplies the complete academic and operational backbone.',
    audiences: [
      {
        id: 'owners',
        roleValue: 'Coaching Owner',
        title: 'Coaching & School Owners',
        summary: 'Upgrade your existing institute or add a NEET & JEE wing without building content or test systems from scratch.',
        points: [
          'Printed modules, DPPs & test papers',
          'Centralized faculty hiring & backup',
          'School-integrated program support',
        ],
        cta: 'Enquire as Owner',
      },
      {
        id: 'teachers',
        roleValue: 'Teacher / Educator',
        title: 'Senior Teachers & Educators',
        summary: 'Turn your teaching reputation into your own branded center with our technology, staff training, and study material.',
        points: [
          'Ready-to-teach lecture plans & app',
          'Counselor & telecaller hiring help',
          'First 100 digital leads from HO',
        ],
        cta: 'Enquire as Teacher',
      },
      {
        id: 'investors',
        roleValue: 'Investor',
        title: 'Investors & Entrepreneurs',
        summary: 'Launch a structured education center even without an academic background — guided step by step by Kota experts.',
        points: [
          'Location check & center setup guide',
          'Complete academic team recruitment',
          'Ongoing day-to-day operational help',
        ],
        cta: 'Enquire as Investor',
      },
    ],
    services_kicker: 'Our Core Services',
    services_title: 'Everything You Need to Run a Successful Center',
    services_subtitle:
      'Six practical services delivered directly by our Kota head office — no confusing jargon, no fragmented vendors.',
    services_tracks_label: 'Programs covered:',
    services_tracks_list: 'NEET (UG) · JEE (Main + Advanced) · JEE (Main) · Pre-Nurture & Foundation (Class 6th–12th)',
    services: [
      {
        num: '01',
        title: 'Kota Study Material & Student Kit',
        desc: 'Updated NEET, JEE & Foundation printed modules, Daily Practice Problems (DPPs), test papers, branded student bags, and T-shirts.',
        outcome: 'Saves years of content creation and alignment effort.',
        featured: true,
      },
      {
        num: '02',
        title: 'Faculty Recruitment, Training & Backup',
        desc: 'We help hire vetted subject teachers, train them on structured lecture plans, and provide replacement and emergency backup support.',
        outcome: 'Reduces teacher dependency and sudden batch disruptions.',
        featured: true,
      },
      {
        num: '03',
        title: 'App, Recorded Lectures & CBT Testing',
        desc: 'Turnkey E-Learning mobile app, recorded Kota classroom lectures, notes, and computer-based test series (AIOTS & DPR).',
        outcome: 'Gives your students a full hybrid learning experience.',
      },
      {
        num: '04',
        title: 'Marketing & First 100 Digital Leads',
        desc: 'Local ad campaigns, Google & social media setup, printable promotional designs, school seminars, and first 100 leads from Head Office.',
        outcome: 'Kickstarts admissions right from launch season.',
      },
      {
        num: '05',
        title: 'Center Staff & Management Support',
        desc: 'Guidance to hire and train telecallers, counselors, and center managers so daily enquiry handling stays organized.',
        outcome: 'Improves enquiry follow-up and admission discipline.',
      },
      {
        num: '06',
        title: 'Launch & Day-to-Day Guidance',
        desc: 'Site selection advice, classroom branding guidelines, live student orientation, and ongoing mentorship from Kota Head Office.',
        outcome: 'Take your center from agreement to first batch smoothly.',
      },
    ],
    process_kicker: 'How It Works',
    process_title: 'Launch Your Center in 3 Clear Steps',
    process_cta: 'Check My City Availability',
    steps: [
      {
        num: '01',
        title: 'Connect & Check Your City',
        desc: 'Share your city and background. Our team confirms territory availability and walks you through Advance vs. Premium terms.',
      },
      {
        num: '02',
        title: 'Setup, Branding & Hiring',
        desc: 'Finalize your space with our layout guidelines, recruit faculty and staff, and launch your first local ad campaign.',
      },
      {
        num: '03',
        title: 'Inaugurate & Teach With Backing',
        desc: 'Start batches with printed study kits, app access, CBT tests, and regular academic mentorship from Kota.',
      },
    ],
    models_kicker: 'Partnership Formats',
    models_title: 'Two Simple Franchise Models',
    models_subtitle:
      'Pick the support level that matches your city and goals. Request the exact fee structure for your city in one minute.',
    models_royalty_note:
      'Transparent 15% annual royalty applies on total center revenue. Exact city-tier fee sheet shared on request.',
    models_page_link: 'View model details & FAQ',
    models: [
      {
        key: 'advance',
        kicker: 'Essential Launch Format',
        title: 'Advance Model',
        subtitle: 'Ideal for established teachers and local centers adding Kota academic backing.',
        highlights: [
          'Brand rights & infrastructure setup guidance',
          'Faculty recruitment & structured training',
          'Hard copy study material, DPPs & student kit',
          '2 offline school seminars + printable designs',
          'Partial E-Learning App access & CBT tests',
          'First 100 digital leads via Head Office ads',
        ],
        cta: 'Get Advance Fee Sheet',
      },
      {
        key: 'premium',
        kicker: 'Most Complete Support',
        title: 'Premium Model',
        subtitle: 'Built for owners and investors seeking end-to-end backup, app access, and faster launch.',
        recommended: true,
        highlights: [
          'Everything in Advance Model included',
          'Full E-Learning App access & recorded lectures',
          'Faculty replacement & emergency damage-control backup',
          '6 offline school seminars (vs 2 in Advance)',
          'Dedicated management & operational handholding',
          'First 100 digital leads + full promotional kit',
        ],
        cta: 'Get Premium Fee Sheet',
      },
    ],
    network_label: 'Active partner presence across:',
    franchise_hero_title: 'Simple, Transparent Franchise Models',
    franchise_hero_sub:
      'Compare Advance and Premium support at a glance — no hidden terms. Request the exact association fee sheet for your city.',
    franchise_faq_title: 'Common Partnership Questions',
    franchise_faqs: [
      {
        q: 'What is the Association & Setup Fee for my city?',
        a: 'Fees depend on your city tier and chosen model (Advance or Premium). Share your city in the form and our head office will send the clear fee structure directly on WhatsApp.',
      },
      {
        q: 'How does the 15% annual royalty work?',
        a: 'Partners pay a transparent 15% annual royalty on total center revenue. It covers continuous study material updates, DPPs, CBT testing platform access, academic guidance, and brand marketing support.',
      },
      {
        q: 'What is the main difference between Premium and Advance?',
        a: 'Both models give you brand rights, study material, recruitment, training, and the first 100 digital leads. Premium adds emergency faculty backup & replacement, 6 offline school seminars (vs 2), and full E-Learning App access.',
      },
      {
        q: 'Do I need to be a teacher to partner?',
        a: 'No. We partner equally with coaching owners, school owners, senior teachers, and non-teaching investors. Our team helps hire your faculty, counselors, and center staff.',
      },
    ],
  },
  hi: {
    nav_services: 'सेवाएं',
    nav_models: 'मॉडल',
    nav_team: 'टीम',
    nav_stories: 'सेंटर',
    nav_cta: 'डिटेल्स पाएं',
    hero_kicker: 'कोटा अकादमिक फ्रैंचाइज़ी · सत्र 2027–28',
    hero_headline_before: 'कोटा के पूरे सपोर्ट के साथ अपना ',
    hero_headline_after: ' सेंटर चलाएं',
    hero_sub:
      'NEET, JEE और फाउंडेशन इंस्टिट्यूट चलाने के सबसे कठिन काम हम संभालते हैं — स्टडी मॉड्यूल, फैकल्टी सपोर्ट, CBT टेस्टिंग और लॉन्च मार्केटिंग — ताकि आप छात्रों और ग्रोथ पर ध्यान दे सकें।',
    hero_short:
      'कोटा स्टडी मॉड्यूल, फैकल्टी सपोर्ट और लॉन्च मार्केटिंग के साथ तैयार NEET, JEE और फाउंडेशन सिस्टम।',
    hero_tracks: 'NEET (UG) · JEE (Main + Advanced) · फाउंडेशन कक्षा 6 से 12',
    hero_investment_line: `*कुल निवेश ${INVESTMENT_RANGE}* · ${ANNUAL_ROYALTY_RATE} वार्षिक रॉयल्टी`,
    hero_investment_note: '*सटीक शुल्क शहर टियर और मॉडल पर निर्भर करता है',
    hero_trust_note: 'कोचिंग मालिकों, स्कूल मालिकों, शिक्षकों और निवेशकों के लिए',
    audience_kicker: 'हम किसके साथ काम करते हैं',
    audience_title: 'मालिकों, शिक्षकों और निवेशकों के लिए बना सिस्टम',
    audience_subtitle:
      'आप स्थानीय भरोसा और जगह लाते हैं। हमारा कोटा हेड ऑफिस पूरा अकादमिक और ऑपरेशनल सिस्टम देता है।',
    audiences: [
      {
        id: 'owners',
        roleValue: 'Coaching Owner',
        title: 'कोचिंग व स्कूल मालिक',
        summary: 'नया कंटेंट या टेस्ट सिस्टम बनाए बिना अपने मौजूदा संस्थान को अपग्रेड करें या NEET/JEE विंग शुरू करें।',
        points: [
          'प्रिंटेड मॉड्यूल, DPP और टेस्ट पेपर',
          'सेंट्रलाइज्ड फैकल्टी हायरिंग व बैकअप',
          'स्कूल इंटीग्रेटेड प्रोग्राम सपोर्ट',
        ],
        cta: 'मालिक के रूप में जुड़ें',
      },
      {
        id: 'teachers',
        roleValue: 'Teacher / Educator',
        title: 'वरिष्ठ शिक्षक / एजुकेटर',
        summary: 'हमारी टेक्नोलॉजी, स्टाफ ट्रेनिंग और स्टडी मटेरियल के साथ अपनी पहचान को खुद के ब्रांडेड सेंटर में बदलें।',
        points: [
          'रेडी लेक्चर प्लान और मोबाइल ऐप',
          'काउंसलर व टेलीकॉलर हायरिंग मदद',
          'हेड ऑफिस से पहले 100 डिजिटल लीड्स',
        ],
        cta: 'शिक्षक के रूप में जुड़ें',
      },
      {
        id: 'investors',
        roleValue: 'Investor',
        title: 'निवेशक व उद्यमी',
        summary: 'बिना टीचिंग बैकग्राउंड के भी एक व्यवस्थित एजुकेशन सेंटर शुरू करें — कोटा विशेषज्ञों के मार्गदर्शन में।',
        points: [
          'लोकेशन जांच और सेंटर सेटअप गाइड',
          'पूरी अकादमिक टीम की भर्ती में मदद',
          'रोज़मर्रा के संचालन में निरंतर सहयोग',
        ],
        cta: 'निवेशक के रूप में जुड़ें',
      },
    ],
    services_kicker: 'हमारी मुख्य सेवाएं',
    services_title: 'सफल सेंटर चलाने के लिए ज़रूरी हर चीज़',
    services_subtitle:
      'कोटा हेड ऑफिस से सीधे मिलने वाली 6 आसान और व्यावहारिक सेवाएं — बिना किसी उलझन के।',
    services_tracks_label: 'उपलब्ध कोर्स:',
    services_tracks_list: 'NEET (UG) · JEE (Main + Advanced) · JEE (Main) · फाउंडेशन (कक्षा 6 से 12)',
    services: [
      {
        num: '01',
        title: 'कोटा स्टडी मटेरियल व स्टूडेंट किट',
        desc: 'अपडेटेड NEET, JEE व फाउंडेशन प्रिंटेड मॉड्यूल, DPP, टेस्ट पेपर, ब्रांडेड बैग और टी-शर्ट।',
        outcome: 'कंटेंट तैयार करने के कई साल और भारी खर्च बचाता है।',
        featured: true,
      },
      {
        num: '02',
        title: 'फैकल्टी भर्ती, ट्रेनिंग और बैकअप',
        desc: 'अनुभवी शिक्षकों की भर्ती, लेक्चर प्लान पर ट्रेनिंग और ज़रूरत पड़ने पर रिप्लेसमेंट व इमरजेंसी बैकअप सपोर्ट।',
        outcome: 'लोकल टीचर निर्भरता और बैच रुकने का जोखिम कम करता है।',
        featured: true,
      },
      {
        num: '03',
        title: 'ऐप, रिकॉर्डेड लेक्चर और CBT टेस्ट',
        desc: 'तैयार E-Learning मोबाइल ऐप, कोटा क्लासरूम रिकॉर्डेड लेक्चर, नोट्स और कंप्यूटर आधारित टेस्ट सीरीज़ (AIOTS/DPR)।',
        outcome: 'छात्रों को पूरा हाइब्रिड लर्निंग अनुभव मिलता है।',
      },
      {
        num: '04',
        title: 'मार्केटिंग और पहले 100 डिजिटल लीड्स',
        desc: 'लोकल ऐड कैंपेन, Google व सोशल मीडिया सेटअप, प्रमोशनल डिज़ाइन, स्कूल सेमिनार और हेड ऑफिस से पहले 100 लीड्स।',
        outcome: 'लॉन्च के पहले ही महीने से एडमिशन की शुरुआत होती है।',
      },
      {
        num: '05',
        title: 'स्टाफ और मैनेजमेंट सपोर्ट',
        desc: 'टेलीकॉलर, काउंसलर और सेंटर मैनेजर की भर्ती व ट्रेनिंग में मार्गदर्शन ताकि हर पूछताछ सही से संभले।',
        outcome: 'लीड फॉलो-अप और एडमिशन अनुशासन बेहतर होता है।',
      },
      {
        num: '06',
        title: 'लॉन्च और रोज़ाना संचालन मार्गदर्शन',
        desc: 'साइट सिलेक्शन सलाह, क्लासरूम ब्रांडिंग गाइड, लाइव स्टूडेंट ओरिएंटेशन और कोटा हेड ऑफिस से निरंतर मेंटरशिप।',
        outcome: 'एग्रीमेंट से पहले बैच तक की पूरी प्रक्रिया आसान बनती है।',
      },
    ],
    process_kicker: 'कैसे शुरू करें',
    process_title: 'सिर्फ 3 आसान स्टेप्स में अपना सेंटर शुरू करें',
    process_cta: 'मेरे शहर की उपलब्धता जांचें',
    steps: [
      {
        num: '01',
        title: 'संपर्क करें और शहर जांचें',
        desc: 'अपना शहर और बैकग्राउंड बताएं। हमारी टीम टेरिटरी उपलब्धता और एडवांस/प्रीमियम शर्तें समझाएगी।',
      },
      {
        num: '02',
        title: 'सेटअप, ब्रांडिंग और भर्ती',
        desc: 'गाइडलाइंस के अनुसार जगह तैयार करें, फैकल्टी व स्टाफ हायर करें और लोकल मार्केटिंग शुरू करें।',
      },
      {
        num: '03',
        title: 'लॉन्च करें और कोटा सपोर्ट पाएं',
        desc: 'प्रिंटेड किट, ऐप एक्सेस, CBT टेस्ट और नियमित अकादमिक मेंटरशिप के साथ बैच शुरू करें।',
      },
    ],
    models_kicker: 'पार्टनरशिप मॉडल',
    models_title: 'दो आसान फ्रैंचाइज़ी मॉडल',
    models_subtitle:
      'अपने शहर और ज़रूरत के हिसाब से सही सपोर्ट स्तर चुनें। 1 मिनट में शहर की सटीक फीस शीट पाएं।',
    models_royalty_note:
      'कुल सेंटर रेवेन्यू पर 15% वार्षिक रॉयल्टी लागू होती है। सटीक फीस संरचना अनुरोध पर साझा की जाती है।',
    models_page_link: 'मॉडल विवरण और FAQ देखें',
    models: [
      {
        key: 'advance',
        kicker: 'जरूरी लॉन्च फॉर्मेट',
        title: 'Advance मॉडल',
        subtitle: 'उन शिक्षकों और लोकल सेंटर्स के लिए जो कोटा अकादमिक सपोर्ट जोड़ना चाहते हैं।',
        highlights: [
          'ब्रांड अधिकार और सेटअप गाइडेंस',
          'फैकल्टी भर्ती और ट्रेनिंग',
          'हार्ड कॉपी स्टडी मटेरियल, DPP और स्टूडेंट किट',
          '2 ऑफलाइन स्कूल सेमिनार व प्रिंटेबल डिज़ाइन',
          'सीमित E-Learning ऐप एक्सेस व CBT टेस्ट',
          'हेड ऑफिस ऐड से पहले 100 डिजिटल लीड्स',
        ],
        cta: 'Advance फीस शीट पाएं',
      },
      {
        key: 'premium',
        kicker: 'सबसे पूरा सपोर्ट',
        title: 'Premium मॉडल',
        subtitle: 'उन मालिकों और निवेशकों के लिए जो फुल ऐप एक्सेस और इमरजेंसी बैकअप चाहते हैं।',
        recommended: true,
        highlights: [
          'Advance मॉडल की सभी सुविधाएं शामिल',
          'फुल E-Learning ऐप एक्सेस व रिकॉर्डेड लेक्चर',
          'फैकल्टी रिप्लेसमेंट और इमरजेंसी बैकअप',
          '6 ऑफलाइन स्कूल सेमिनार (Advance में 2)',
          'समर्पित मैनेजमेंट और ऑपरेशनल सहयोग',
          'पहले 100 डिजिटल लीड्स + पूरा प्रमोशनल किट',
        ],
        cta: 'Premium फीस शीट पाएं',
      },
    ],
    network_label: 'हमारे सक्रिय पार्टनर शहर:',
    franchise_hero_title: 'आसान और पारदर्शी फ्रैंचाइज़ी मॉडल',
    franchise_hero_sub:
      'Advance और Premium सपोर्ट की तुलना एक नज़र में करें। अपने शहर की सटीक फीस शीट सीधे WhatsApp पर पाएं।',
    franchise_faq_title: 'अक्सर पूछे जाने वाले सवाल',
    franchise_faqs: [
      {
        q: 'मेरे शहर के लिए एसोसिएशन और सेटअप फीस कितनी होगी?',
        a: 'फीस आपके शहर के टियर और चुने गए मॉडल (Advance या Premium) पर निर्भर करती है। फॉर्म में अपना शहर भरें और सटीक विवरण WhatsApp पर प्राप्त करें।',
      },
      {
        q: '15% वार्षिक रॉयल्टी कैसे काम करती है?',
        a: 'कुल सेंटर रेवेन्यू पर 15% वार्षिक रॉयल्टी लागू होती है। इसमें लगातार स्टडी मटेरियल अपडेट, DPP, CBT टेस्ट प्लेटफ़ॉर्म, अकादमिक गाइडेंस और ब्रांड मार्केटिंग शामिल है।',
      },
      {
        q: 'Premium और Advance में मुख्य अंतर क्या है?',
        a: 'दोनों में ब्रांड अधिकार, स्टडी मटेरियल, भर्ती, ट्रेनिंग और पहले 100 लीड्स मिलते हैं। Premium में इमरजेंसी फैकल्टी बैकअप व रिप्लेसमेंट, 6 स्कूल सेमिनार (2 के बजाय) और फुल ऐप एक्सेस अतिरिक्त मिलता है।',
      },
      {
        q: 'क्या पार्टनर बनने के लिए शिक्षक होना ज़रूरी है?',
        a: 'नहीं। हम कोचिंग मालिकों, स्कूल मालिकों, शिक्षकों और निवेशकों — सभी के साथ पार्टनरशिप करते हैं। हमारी टीम फैकल्टी और स्टाफ भर्ती में पूरी मदद करती है।',
      },
    ],
  },
  mr: {
    nav_services: 'सेवा',
    nav_models: 'मॉडेल्स',
    nav_team: 'टीम',
    nav_stories: 'केंद्रे',
    nav_cta: 'माहिती घ्या',
    hero_kicker: 'कोटा शैक्षणिक फ्रँचायझी · सत्र २०२७–२८',
    hero_headline_before: 'कोटाच्या पूर्ण सहकार्याने तुमचे ',
    hero_headline_after: ' केंद्र चालवा',
    hero_sub:
      'NEET, JEE आणि फाउंडेशन केंद्र चालवण्याची मुख्य जबाबदारी आम्ही घेतो — अभ्यास साहित्य, प्राध्यापक सहकार्य, CBT चाचण्या आणि लॉन्च मार्केटिंग — जेणेकरून तुम्ही विद्यार्थ्यांवर लक्ष देऊ शकाल.',
    hero_short:
      'कोटा अभ्यास साहित्य, प्राध्यापक सहकार्य आणि मार्केटिंग सपोर्टसह तयार NEET, JEE व फाउंडेशन प्रणाली.',
    hero_tracks: 'NEET (UG) · JEE (Main + Advanced) · फाउंडेशन ६वी ते १२वी',
    hero_investment_line: `*एकूण गुंतवणूक ${INVESTMENT_RANGE}* · ${ANNUAL_ROYALTY_RATE} वार्षिक रॉयल्टी`,
    hero_investment_note: '*अचूक शुल्क शहराचा प्रकार आणि मॉडेलवर अवलंबून असते',
    hero_trust_note: 'कोचिंग मालक, शाळा मालक, शिक्षक आणि गुंतवणूकदारांसाठी',
    audience_kicker: 'आम्ही कोणासोबत भागीदारी करतो',
    audience_title: 'मालक, शिक्षक आणि गुंतवणूकदारांसाठी तयार प्रणाली',
    audience_subtitle:
      'तुम्ही स्थानिक विश्वास आणि जागा द्या. आमचे कोटा हेड ऑफिस संपूर्ण शैक्षणिक व व्यवस्थापन सहकार्य देते.',
    audiences: [
      {
        id: 'owners',
        roleValue: 'Coaching Owner',
        title: 'कोचिंग व शाळा मालक',
        summary: 'नवीन साहित्य किंवा चाचणी प्रणाली न बनवता तुमच्या संस्थेत NEET व JEE विभाग सुरू करा.',
        points: [
          'छापील मॉड्युल्स, DPP आणि चाचणी पत्रिका',
          'केंद्रीकृत प्राध्यापक भरती व बॅकअप',
          'शाळा संलग्न कार्यक्रम सहकार्य',
        ],
        cta: 'मालक म्हणून चौकशी करा',
      },
      {
        id: 'teachers',
        roleValue: 'Teacher / Educator',
        title: 'वरिष्ठ शिक्षक / प्रशिक्षक',
        summary: 'आमच्या तंत्रज्ञान, प्रशिक्षण आणि अभ्यास साहित्याच्या मदतीने स्वतःचे ब्रँडेड केंद्र सुरू करा.',
        points: [
          'तयार लेक्चर प्लॅन आणि मोबाइल अ‍ॅप',
          'काउन्सिलर व टेलीकॉलर भरती मदत',
          'हेड ऑफिसकडून पहिले १०० डिजिटल लीड्स',
        ],
        cta: 'शिक्षक म्हणून चौकशी करा',
      },
      {
        id: 'investors',
        roleValue: 'Investor',
        title: 'गुंतवणूकदार व उद्योजक',
        summary: 'शैक्षणिक अनुभव नसला तरीही कोटा तज्ज्ञांच्या मार्गदर्शनाखाली सुव्यवस्थित केंद्र सुरू करा.',
        points: [
          'जागा निवड व सेटअप मार्गदर्शन',
          'संपूर्ण शैक्षणिक टीमची भरती मदत',
          'दैनंदिन कामकाजासाठी सतत सहकार्य',
        ],
        cta: 'गुंतवणूकदार म्हणून चौकशी करा',
      },
    ],
    services_kicker: 'आमच्या मुख्य सेवा',
    services_title: 'यशस्वी केंद्रासाठी आवश्यक सर्व काही',
    services_subtitle:
      'कोटा हेड ऑफिसकडून थेट मिळणाऱ्या ६ सोप्या आणि उपयुक्त सेवा.',
    services_tracks_label: 'समाविष्ट अभ्यासक्रम:',
    services_tracks_list: 'NEET (UG) · JEE (Main + Advanced) · JEE (Main) · फाउंडेशन (६वी–१२वी)',
    services: [
      {
        num: '01',
        title: 'कोटा अभ्यास साहित्य व विद्यार्थी किट',
        desc: 'अद्ययावत NEET, JEE व फाउंडेशन छापील मॉड्युल्स, DPP, चाचणी पत्रिका, ब्रँडेड बॅग आणि टी-शर्ट.',
        outcome: 'साहित्य निर्मितीचा वेळ आणि मोठा खर्च वाचतो.',
        featured: true,
      },
      {
        num: '02',
        title: 'प्राध्यापक भरती, प्रशिक्षण व बॅकअप',
        desc: 'तज्ज्ञ शिक्षकांची निवड, लेक्चर प्लॅनचे प्रशिक्षण आणि आवश्यकतेनुसार आपत्कालीन बॅकअप सहकार्य.',
        outcome: 'स्थानिक शिक्षकांवरील अवलंबित्व कमी होते.',
        featured: true,
      },
      {
        num: '03',
        title: 'अ‍ॅप, रेकॉर्डेड व्याख्याने व CBT चाचण्या',
        desc: 'E-Learning मोबाइल अ‍ॅप, कोटा वर्गांची रेकॉर्डेड व्याख्याने आणि संगणकीय चाचणी मालिका.',
        outcome: 'विद्यार्थ्यांना पूर्ण हायब्रिड शिक्षणाचा लाभ मिळतो.',
      },
      {
        num: '04',
        title: 'मार्केटिंग व पहिले १०० डिजिटल लीड्स',
        desc: 'स्थानिक जाहिराती, Google व सोशल मीडिया सेटअप, डिझाइन्स, शालेय सेमिनार आणि पहिले १०० लीड्स.',
        outcome: 'सुरुवातीपासूनच प्रवेश प्रक्रियेला वेग मिळतो.',
      },
      {
        num: '05',
        title: 'कर्मचारी व व्यवस्थापन सहकार्य',
        desc: 'टेलीकॉलर, काउन्सिलर आणि सेंटर मॅनेजर भरती व प्रशिक्षणासाठी मार्गदर्शन.',
        outcome: 'चौकशी व्यवस्थापन अधिक शिस्तबद्ध होते.',
      },
      {
        num: '06',
        title: 'लॉन्च व दैनंदिन मार्गदर्शन',
        desc: 'जागा मार्गदर्शन, ब्रँडिंग, विद्यार्थी अभिमुखता आणि कोटा हेड ऑफिसकडून सतत सल्ला.',
        outcome: 'करारापासून पहिल्या बॅचपर्यंतचा प्रवास सोपा होतो.',
      },
    ],
    process_kicker: 'कार्यपद्धती',
    process_title: 'फक्त ३ सोप्या टप्प्यांत केंद्र सुरू करा',
    process_cta: 'माझ्या शहराची उपलब्धता तपासा',
    steps: [
      {
        num: '01',
        title: 'संपर्क करा व शहर तपासा',
        desc: 'तुमचे शहर आणि माहिती पाठवा. आमची टीम उपलब्धता आणि Advance/Premium अटी समजावून सांगेल.',
      },
      {
        num: '02',
        title: 'सेटअप, ब्रँडिंग व भरती',
        desc: 'मार्गदर्शनानुसार वर्ग तयार करा, प्राध्यापक व कर्मचारी नेमा आणि स्थानिक जाहिरात सुरू करा.',
      },
      {
        num: '03',
        title: 'सुरुवात व कोटा सहकार्य',
        desc: 'छापील किट, अ‍ॅप, CBT चाचण्या आणि नियमित मार्गदर्शनासह बॅच सुरू करा.',
      },
    ],
    models_kicker: 'भागीदारी मॉडेल्स',
    models_title: 'दोन सोपी फ्रँचायझी मॉडेल्स',
    models_subtitle:
      'तुमच्या शहरानुसार योग्य सहकार्य निवडा आणि अचूक शुल्क पत्रक मागवा.',
    models_royalty_note:
      'एकूण केंद्र महसुलावर १५% वार्षिक रॉयल्टी लागू. अचूक शुल्क माहिती विनंतीनुसार दिली जाते.',
    models_page_link: 'मॉडेल तपशील व प्रश्नोत्तरे पहा',
    models: [
      {
        key: 'advance',
        kicker: 'आवश्यक लॉन्च स्वरूप',
        title: 'Advance मॉडेल',
        subtitle: 'कोटा शैक्षणिक सहकार्य जोडू इच्छिणाऱ्या शिक्षक आणि स्थानिक केंद्रांसाठी.',
        highlights: [
          'ब्रँड अधिकार व सेटअप मार्गदर्शन',
          'प्राध्यापक भरती व प्रशिक्षण',
          'छापील अभ्यास साहित्य, DPP व किट',
          '२ ऑफलाइन शालेय सेमिनार व डिझाइन्स',
          'मर्यादित E-Learning अ‍ॅप व CBT चाचण्या',
          'हेड ऑफिस जाहिरातींतून पहिले १०० लीड्स',
        ],
        cta: 'Advance शुल्क माहिती घ्या',
      },
      {
        key: 'premium',
        kicker: 'सर्वाधिक पूर्ण सहकार्य',
        title: 'Premium मॉडेल',
        subtitle: 'पूर्ण अ‍ॅप प्रवेश आणि आपत्कालीन बॅकअप इच्छिणाऱ्या मालक व गुंतवणूकदारांसाठी.',
        recommended: true,
        highlights: [
          'Advance मॉडेलमधील सर्व सुविधा समाविष्ट',
          'पूर्ण E-Learning अ‍ॅप व रेकॉर्डेड व्याख्याने',
          'प्राध्यापक बदल व आपत्कालीन बॅकअप सहकार्य',
          '६ ऑफलाइन शालेय सेमिनार (Advance मध्ये २)',
          'संपूर्ण व्यवस्थापन व कामकाज सहकार्य',
          'पहिले १०० डिजिटल लीड्स + प्रमोशनल किट',
        ],
        cta: 'Premium शुल्क माहिती घ्या',
      },
    ],
    network_label: 'आमची सक्रिय भागीदार शहरे:',
    franchise_hero_title: 'सोपी व पारदर्शक फ्रँचायझी मॉडेल्स',
    franchise_hero_sub:
      'Advance आणि Premium सहकार्याची एका नजरेत तुलना करा आणि तुमच्या शहराची अचूक शुल्क माहिती मागवा.',
    franchise_faq_title: 'नेहमी विचारले जाणारे प्रश्न',
    franchise_faqs: [
      {
        q: 'माझ्या शहरासाठी शुल्क किती असेल?',
        a: 'शुल्क तुमच्या शहराचा प्रकार आणि निवडलेल्या मॉडेलवर अवलंबून असते. अर्जात शहर भरा आणि WhatsApp वर अचूक माहिती मिळवा.',
      },
      {
        q: '१५% वार्षिक रॉयल्टी कशी लागू होते?',
        a: 'एकूण केंद्र महसुलावर १५% वार्षिक रॉयल्टी लागू होते. यामध्ये अभ्यास साहित्य अद्यतने, DPP, CBT प्लॅटफॉर्म आणि मार्केटिंग सहकार्य येते.',
      },
      {
        q: 'Premium आणि Advance मध्ये काय फरक आहे?',
        a: 'दोन्हीमध्ये ब्रँड, साहित्य, भरती आणि पहिले १०० लीड्स मिळतात. Premium मध्ये आपत्कालीन प्राध्यापक बॅकअप, ६ सेमिनार (२ ऐवजी) आणि पूर्ण अ‍ॅप प्रवेश मिळतो.',
      },
      {
        q: 'भागीदारीसाठी शिक्षक असणे आवश्यक आहे का?',
        a: 'नाही. आम्ही कोचिंग मालक, शाळा मालक, शिक्षक आणि गुंतवणूकदार सर्वांसोबत काम करतो.',
      },
    ],
  },
  gu: {
    nav_services: 'સેવાઓ',
    nav_models: 'મોડેલ્સ',
    nav_team: 'ટીમ',
    nav_stories: 'કેન્દ્રો',
    nav_cta: 'વિગતો મેળવો',
    hero_kicker: 'કોટા શૈક્ષણિક ફ્રેન્ચાઇઝી · સત્ર 2027–28',
    hero_headline_before: 'કોટાના સંપૂર્ણ સપોર્ટ સાથે તમારું ',
    hero_headline_after: ' સેન્ટર ચલાવો',
    hero_sub:
      'NEET, JEE અને ફાઉન્ડેશન સેન્ટર ચલાવવાની મુશ્કેલ બાબતો અમે સંભાળીએ છીએ — સ્ટડી મોડ્યુલ્સ, ફેકલ્ટી સપોર્ટ, CBT ટેસ્ટિંગ અને લોન્ચ માર્કેટિંગ.',
    hero_short:
      'કોટા સ્ટડી મોડ્યુલ્સ, ફેકલ્ટી સપોર્ટ અને માર્કેટિંગ સાથે તૈયાર NEET, JEE અને ફાઉન્ડેશન સિસ્ટમ.',
    hero_tracks: 'NEET (UG) · JEE (Main + Advanced) · ફાઉન્ડેશન ધો. 6 થી 12',
    hero_investment_line: `*કુલ રોકાણ ${INVESTMENT_RANGE}* · ${ANNUAL_ROYALTY_RATE} વાર્ષિક રોયલ્ટી`,
    hero_investment_note: '*ચોક્કસ ફી શહેરના ટિયર અને મોડેલ પર આધારિત છે',
    hero_trust_note: 'કોચિંગ માલિકો, શાળા માલિકો, શિક્ષકો અને રોકાણકારો માટે',
    audience_kicker: 'અમે કોની સાથે ભાગીદારી કરીએ છીએ',
    audience_title: 'માલિકો, શિક્ષકો અને રોકાણકારો માટે બનાવેલ સિસ્ટમ',
    audience_subtitle:
      'તમે સ્થાનિક વિશ્વાસ અને જગ્યા લાવો. અમારું કોટા હેડ ઓફિસ સંપૂર્ણ શૈક્ષણિક અને ઓપરેશનલ સપોર્ટ આપે છે.',
    audiences: [
      {
        id: 'owners',
        roleValue: 'Coaching Owner',
        title: 'કોચિંગ અને શાળા માલિકો',
        summary: 'નવું કન્ટેન્ટ કે ટેસ્ટ સિસ્ટમ બનાવ્યા વગર તમારા સંસ્થાનમાં NEET અને JEE વિભાગ શરૂ કરો.',
        points: [
          'પ્રિન્ટેડ મોડ્યુલ્સ, DPP અને ટેસ્ટ પેપર્સ',
          'સેન્ટ્રલાઈઝ્ડ ફેકલ્ટી ભરતી અને બેકઅપ',
          'સ્કૂલ ઈન્ટિગ્રેટેડ પ્રોગ્રામ સપોર્ટ',
        ],
        cta: 'માલિક તરીકે પૂછપરછ કરો',
      },
      {
        id: 'teachers',
        roleValue: 'Teacher / Educator',
        title: 'વરિષ્ઠ શિક્ષકો / એજ્યુકેટર્સ',
        summary: 'અમારી ટેકનોલોજી, સ્ટાફ ટ્રેનિંગ અને સ્ટડી મટિરિયલ સાથે પોતાનું બ્રાન્ડેડ સેન્ટર શરૂ કરો.',
        points: [
          'તૈયાર લેક્ચર પ્લાન અને મોબાઇલ એપ',
          'કાઉન્સેલર અને ટેલિકોલર ભરતી સહાય',
          'હેડ ઓફિસ તરફથી પ્રથમ 100 ડિજિટલ લીડ્સ',
        ],
        cta: 'શિક્ષક તરીકે પૂછપરછ કરો',
      },
      {
        id: 'investors',
        roleValue: 'Investor',
        title: 'રોકાણકારો અને ઉદ્યોગસાહસિકો',
        summary: 'શૈક્ષણિક અનુભવ વગર પણ કોટા નિષ્ણાતોના માર્ગદર્શન હેઠળ વ્યવસ્થિત એજ્યુકેશન સેન્ટર શરૂ કરો.',
        points: [
          'સ્થળ પસંદગી અને સેટઅપ ગાઈડ',
          'સંપૂર્ણ શૈક્ષણિક ટીમની ભરતી સહાય',
          'રોજબરોજના સંચાલનમાં સતત મદદ',
        ],
        cta: 'રોકાણકાર તરીકે પૂછપરછ કરો',
      },
    ],
    services_kicker: 'અમારી મુખ્ય સેવાઓ',
    services_title: 'સફળ સેન્ટર ચલાવવા માટે જરૂરી બધું જ',
    services_subtitle:
      'કોટા હેડ ઓફિસ તરફથી સીધી મળતી 6 સરળ અને વ્યવહારુ સેવાઓ.',
    services_tracks_label: 'ઉપલબ્ધ કોર્સ:',
    services_tracks_list: 'NEET (UG) · JEE (Main + Advanced) · JEE (Main) · ફાઉન્ડેશન (ધો. 6–12)',
    services: [
      {
        num: '01',
        title: 'કોટા સ્ટડી મટિરિયલ અને સ્ટુડન્ટ કિટ',
        desc: 'અપડેટેડ NEET, JEE અને ફાઉન્ડેશન પ્રિન્ટેડ મોડ્યુલ્સ, DPP, ટેસ્ટ પેપર્સ, બ્રાન્ડેડ બેગ અને ટી-શર્ટ.',
        outcome: 'કન્ટેન્ટ બનાવવાનો સમય અને મોટો ખર્ચ બચે છે.',
        featured: true,
      },
      {
        num: '02',
        title: 'ફેકલ્ટી ભરતી, ટ્રેનિંગ અને બેકઅપ',
        desc: 'અનુભવી શિક્ષકોની પસંદગી, લેક્ચર પ્લાન ટ્રેનિંગ અને જરૂર પડ્યે ઈમરજન્સી બેકઅપ સપોર્ટ.',
        outcome: 'સ્થાનિક શિક્ષકો પરની નિર્ભરતા ઘટે છે.',
        featured: true,
      },
      {
        num: '03',
        title: 'એપ, રેકોર્ડેડ લેક્ચર અને CBT ટેસ્ટ',
        desc: 'E-Learning મોબાઇલ એપ, કોટા ક્લાસરૂમ રેકોર્ડેડ લેક્ચર્સ અને ઓનલાઇન CBT ટેસ્ટ સીરીઝ.',
        outcome: 'વિદ્યાર્થીઓને સંપૂર્ણ હાઇબ્રિડ શિક્ષણ મળે છે.',
      },
      {
        num: '04',
        title: 'માર્કેટિંગ અને પ્રથમ 100 ડિજિટલ લીડ્સ',
        desc: 'સ્થાનિક જાહેરાતો, Google અને સોશિયલ મીડિયા સેટઅપ, ડિઝાઇન્સ, સ્કૂલ સેમિનાર અને પ્રથમ 100 લીડ્સ.',
        outcome: 'શરૂઆતથી જ એડમિશન પ્રક્રિયા શરૂ થાય છે.',
      },
      {
        num: '05',
        title: 'સ્ટાફ અને મેનેજમેન્ટ સપોર્ટ',
        desc: 'ટેલિકોલર, કાઉન્સેલર અને સેન્ટર મેનેજરની ભરતી અને ટ્રેનિંગ માટે માર્ગદર્શન.',
        outcome: 'પૂછપરછનું ફોલો-અપ અને એડમિશન સુધરે છે.',
      },
      {
        num: '06',
        title: 'લોન્ચ અને રોજબરોજનું માર્ગદર્શન',
        desc: 'સ્થળ સલાહ, ક્લાસરૂમ બ્રાન્ડિંગ, લાઈવ ઓરિએન્ટેશન અને કોટા હેડ ઓફિસથી સતત મેન્ટરશિપ.',
        outcome: 'કરારથી પ્રથમ બેચ સુધીની પ્રક્રિયા સરળ બને છે.',
      },
    ],
    process_kicker: 'કેવી રીતે શરૂ કરવું',
    process_title: 'ફક્ત 3 સરળ સ્ટેપ્સમાં સેન્ટર શરૂ કરો',
    process_cta: 'મારા શહેરની ઉપલબ્ધતા તપાસો',
    steps: [
      {
        num: '01',
        title: 'સંપર્ક કરો અને શહેર તપાસો',
        desc: 'તમારું શહેર અને વિગતો આપો. અમારી ટીમ ઉપલબ્ધતા અને Advance/Premium શરતો સમજાવશે.',
      },
      {
        num: '02',
        title: 'સેટઅપ, બ્રાન્ડિંગ અને ભરતી',
        desc: 'ગાઈડલાઇન મુજબ જગ્યા તૈયાર કરો, ફેકલ્ટી અને સ્ટાફ હાયર કરો અને સ્થાનિક માર્કેટિંગ શરૂ કરો.',
      },
      {
        num: '03',
        title: 'લોન્ચ કરો અને કોટા સપોર્ટ મેળવો',
        desc: 'પ્રિન્ટેડ કિટ, એપ, CBT ટેસ્ટ અને નિયમિત માર્ગદર્શન સાથે બેચ શરૂ કરો.',
      },
    ],
    models_kicker: 'પાર્ટનરશિપ મોડેલ્સ',
    models_title: 'બે સરળ ફ્રેન્ચાઇઝી મોડેલ્સ',
    models_subtitle:
      'તમારા શહેર અને જરૂરિયાત મુજબ યોગ્ય સપોર્ટ પસંદ કરો અને સચોટ ફી શીટ મેળવો.',
    models_royalty_note:
      'કુલ સેન્ટર આવક પર 15% વાર્ષિક રોયલ્ટી લાગુ પડે છે. સચોટ ફી વિગતો વિનંતી પર આપવામાં આવે છે.',
    models_page_link: 'મોડેલ વિગતો અને FAQ જુઓ',
    models: [
      {
        key: 'advance',
        kicker: 'મૂળભૂત લોન્ચ ફોર્મેટ',
        title: 'Advance મોડેલ',
        subtitle: 'કોટા શૈક્ષણિક સપોર્ટ ઉમેરવા માંગતા શિક્ષકો અને સ્થાનિક સેન્ટર્સ માટે.',
        highlights: [
          'બ્રાન્ડ અધિકારો અને સેટઅપ માર્ગદર્શન',
          'ફેકલ્ટી ભરતી અને ટ્રેનિંગ',
          'પ્રિન્ટેડ સ્ટડી મટિરિયલ, DPP અને કિટ',
          '2 ઓફલાઈન સ્કૂલ સેમિનાર અને ડિઝાઇન્સ',
          'મર્યાદિત E-Learning એપ અને CBT ટેસ્ટ',
          'હેડ ઓફિસ જાહેરાતથી પ્રથમ 100 લીડ્સ',
        ],
        cta: 'Advance ફી શીટ મેળવો',
      },
      {
        key: 'premium',
        kicker: 'સંપૂર્ણ સપોર્ટ મોડેલ',
        title: 'Premium મોડેલ',
        subtitle: 'ફુલ એપ એક્સેસ અને ઈમરજન્સી બેકઅપ ઈચ્છતા માલિકો અને રોકાણકારો માટે.',
        recommended: true,
        highlights: [
          'Advance મોડેલની બધી સુવિધાઓ સામેલ',
          'ફુલ E-Learning એપ અને રેકોર્ડેડ લેક્ચર',
          'ફેકલ્ટી રિપ્લેસમેન્ટ અને ઈમરજન્સી બેકઅપ',
          '6 ઓફલાઈન સ્કૂલ સેમિનાર (Advance માં 2)',
          'સમર્પિત મેનેજમેન્ટ અને ઓપરેશનલ સપોર્ટ',
          'પ્રથમ 100 ડિજિટલ લીડ્સ + પ્રમોશનલ કિટ',
        ],
        cta: 'Premium ફી શીટ મેળવો',
      },
    ],
    network_label: 'અમારા સક્રિય પાર્ટનર શહેરો:',
    franchise_hero_title: 'સરળ અને પારદર્શક ફ્રેન્ચાઇઝી મોડેલ્સ',
    franchise_hero_sub:
      'Advance અને Premium સપોર્ટની એક નજરમાં સરખામણી કરો અને તમારા શહેરની સચોટ ફી શીટ મેળવો.',
    franchise_faq_title: 'વારંવાર પૂછાતા પ્રશ્નો',
    franchise_faqs: [
      {
        q: 'મારા શહેર માટે ફી કેટલી રહેશે?',
        a: 'ફી તમારા શહેરના ટિયર અને પસંદ કરેલા મોડેલ પર આધારિત છે. ફોર્મમાં શહેર લખો અને WhatsApp પર સચોટ માહિતી મેળવો.',
      },
      {
        q: '15% વાર્ષિક રોયલ્ટી કેવી રીતે લાગુ પડે છે?',
        a: 'કુલ સેન્ટર આવક પર 15% વાર્ષિક રોયલ્ટી લાગુ પડે છે. તેમાં મટિરિયલ અપડેટ્સ, DPP, CBT પ્લેટફોર્મ અને માર્કેટિંગ સપોર્ટ સામેલ છે.',
      },
      {
        q: 'Premium અને Advance વચ્ચે શું તફાવત છે?',
        a: 'બંનેમાં બ્રાન્ડ, મટિરિયલ, ભરતી અને પ્રથમ 100 લીડ્સ મળે છે. Premium માં ઈમરજન્સી ફેકલ્ટી બેકઅપ, 6 સેમિનાર (2 ને બદલે) અને ફુલ એપ એક્સેસ મળે છે.',
      },
      {
        q: 'શું પાર્ટનર બનવા માટે શિક્ષક હોવું જરૂરી છે?',
        a: 'ના. અમે કોચિંગ માલિકો, શાળા માલિકો, શિક્ષકો અને રોકાણકારો બધા સાથે ભાગીદારી કરીએ છીએ.',
      },
    ],
  },
};

export function getServiceShowcase(lang: string): ServiceShowcaseCopy {
  if (lang === 'hi' || lang === 'mr' || lang === 'gu') {
    return SERVICE_SHOWCASE[lang];
  }
  return SERVICE_SHOWCASE.en;
}

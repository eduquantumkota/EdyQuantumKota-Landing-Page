export type AssistantLang = 'en' | 'hinglish';

export type AssistantTopicId =
  | 'investment'
  | 'models'
  | 'faculty'
  | 'marketing'
  | 'courses'
  | 'results'
  | 'roadmap'
  | 'economics';

export interface BilingualText {
  en: string;
  hinglish: string;
}

export interface PersonaOption {
  id: 'school' | 'coaching' | 'investor';
  label: BilingualText;
  roleValue: string;
  reply: BilingualText;
}

export interface ComparisonRow {
  label: BilingualText;
  premium: string;
  advance: string;
}

export interface MetricItem {
  value: string;
  label: BilingualText;
}

export interface TopicContent {
  id: AssistantTopicId;
  shortLabel: BilingualText;
  questionBubble: BilingualText;
  title: BilingualText;
  intro: BilingualText;
  bullets: BilingualText[];
  metrics?: MetricItem[];
  comparison?: ComparisonRow[];
  disclaimer?: BilingualText;
  followUps: AssistantTopicId[];
  pdfPageRef: string;
}

export const PERSONA_OPTIONS: PersonaOption[] = [
  {
    id: 'school',
    label: {
      en: 'School / Jr. College Owner (SIP)',
      hinglish: 'School / Jr. College Owner (SIP)',
    },
    roleValue: 'School Owner',
    reply: {
      en: 'Welcome! Our School Integrated Program (SIP) lets you run Kota-grade NEET, JEE & Foundation classes right inside your campus timetable so students stay enrolled with you. What would you like to explore first?',
      hinglish: 'Welcome Sir/Ma’am! Hamara School Integrated Program (SIP) aapke campus timetable ke andar hi Kota-level NEET, JEE aur Foundation classes chalata hai — taaki students kahin bahar na jaayein. Aap pehle kya jaanna chahte hain?',
    },
  },
  {
    id: 'coaching',
    label: {
      en: 'Coaching Owner / Senior Educator',
      hinglish: 'Coaching Owner / Senior Teacher',
    },
    roleValue: 'Coaching Owner',
    reply: {
      en: 'Great to connect! Upgrade your local institute with EduQuantum Kota’s 14-year brand trust, centralized faculty support, study modules, CBT testing & 100 initial digital leads. Pick any question below:',
      hinglish: 'Bahut badhiya! Apne institute ko EduQuantum Kota ke 14-year brand trust, faculty support, study modules, CBT testing aur 100 initial digital leads ke saath upgrade karein. Niche se koi bhi sawal chunein:',
    },
  },
  {
    id: 'investor',
    label: {
      en: 'Investor / Starting New City Center',
      hinglish: 'Investor / Naya City Center',
    },
    roleValue: 'Investor',
    reply: {
      en: 'Welcome! You don’t need to manage academics alone — our Kota Head Office handles site guidance, faculty hiring, manager onboarding, marketing & study material. Choose a topic to understand the full model:',
      hinglish: 'Welcome! Aapko academics akele manage karne ki zaroorat nahi hai — Kota Head Office site guidance, faculty hiring, marketing, management aur study material sab support karta hai. Neeche se sawal chunein:',
    },
  },
];

export const ASSISTANT_TOPICS: Record<AssistantTopicId, TopicContent> = {
  investment: {
    id: 'investment',
    shortLabel: {
      en: 'Fees, Capital & 15% Royalty',
      hinglish: 'Fees, Capital & 15% Royalty',
    },
    questionBubble: {
      en: 'What is the investment, fee structure & royalty?',
      hinglish: 'Investment, fee structure aur royalty kitni hai?',
    },
    title: {
      en: 'Transparent Investment & 15% Royalty Terms',
      hinglish: 'Clear Investment & 15% Annual Royalty Structure',
    },
    intro: {
      en: 'As per our 2027–28 Franchise Proposal, there are 3 clear financial components:',
      hinglish: 'Hamare 2027–28 Proposal PDF ke mutabik 3 clear financial components hain:',
    },
    bullets: [
      {
        en: 'Initial Capital Investment: One-time Association Fee + Center Setup Cost (tailored to your city tier and Advance vs. Premium model).',
        hinglish: 'Initial Capital Investment: Association Fee + Center Setup Cost (aapke city tier aur Advance/Premium model ke hisab se).',
      },
      {
        en: 'Fixed Operational Expenses: Local staff salaries, electricity, facility rent, and study material distribution at your center.',
        hinglish: 'Fixed Operational Expenses: Local staff salary, electricity, rent aur study material cost.',
      },
      {
        en: 'Annual Royalty: Transparent 15% annual royalty on total center revenue for ongoing Kota academics, test updates, tech & brand support.',
        hinglish: 'Annual Royalty: Total center revenue par transparent 15% annual royalty (ongoing Kota academics, DPPs, tests & support ke liye).',
      },
      {
        en: 'Clear fee structure shared on request privately on WhatsApp after checking your city availability.',
        hinglish: 'Aapki city availability check karne ke baad exact Association Fee WhatsApp par privately share ki jaati hai.',
      },
    ],
    followUps: ['models', 'economics', 'roadmap'],
    pdfPageRef: 'PDF p.4',
  },
  models: {
    id: 'models',
    shortLabel: {
      en: 'Premium vs. Advance Model',
      hinglish: 'Premium vs. Advance Model',
    },
    questionBubble: {
      en: 'What is the difference between Premium & Advance models?',
      hinglish: 'Premium aur Advance model mein kya farq hai?',
    },
    title: {
      en: 'Premium vs. Advance Comparison (18 Facilities)',
      hinglish: 'Premium vs. Advance Model — Main Differences',
    },
    intro: {
      en: 'Both models share core Kota academics (Brand Rights, Setup Guidance, Faculty Hiring & Training, Hard-Copy Study Material, DPPs, Test Papers, Student Kit, Live Orientation, Printable Designs & First 100 Digital Leads). Key differences:',
      hinglish: 'Dono models mein Brand, Setup Guidance, Faculty Hiring/Training, Hard-Copy Material, DPP, Test Papers, Student Kit, Orientation aur First 100 Digital Leads milte hain. Main farq yeh hain:',
    },
    comparison: [
      {
        label: { en: 'Faculty Replacement', hinglish: 'Faculty Replacement' },
        premium: '✓ Full',
        advance: '✓* Terms',
      },
      {
        label: { en: 'Damage Control Backup', hinglish: 'Damage Control Backup' },
        premium: '✓ Yes',
        advance: '✗ No',
      },
      {
        label: { en: 'Offline School Seminars', hinglish: 'Offline School Seminars' },
        premium: '6 Seminars',
        advance: '2 Seminars',
      },
      {
        label: { en: 'E-Learning App Access', hinglish: 'E-Learning App Access' },
        premium: '✓ Full',
        advance: 'Partial',
      },
    ],
    bullets: [
      {
        en: 'Premium Model also includes 10 days on-site availability of our Manager + hiring/training for telecallers, counsellors & center manager.',
        hinglish: 'Premium Model mein hamare manager ki 10 days availability + telecallers, counsellors aur manager hiring/training bhi milti hai.',
      },
    ],
    followUps: ['faculty', 'marketing', 'investment'],
    pdfPageRef: 'PDF p.4–5',
  },
  faculty: {
    id: 'faculty',
    shortLabel: {
      en: 'Faculty Hiring & Backup',
      hinglish: 'Faculty Hiring & Backup',
    },
    questionBubble: {
      en: 'How will we get good Kota faculty & prevent teacher leaving issues?',
      hinglish: 'Achhi faculty kaise milegi aur teacher chhod de to kya hoga?',
    },
    title: {
      en: 'Centralized Faculty Recruitment & Backup System',
      hinglish: 'Kota Faculty Hiring, Training & Backup Support',
    },
    intro: {
      en: 'Faculty stability is the #1 pain point of independent institutes. EduQuantum solves it end-to-end:',
      hinglish: 'Local coaching centers ki sabse badi dikkat hoti hai faculty poaching ya mid-session drop. Hamara system ise solve karta hai:',
    },
    bullets: [
      {
        en: 'Centralized Physical Recruitment: Head Office sources, interviews & recruits teachers directly from Kota standards.',
        hinglish: 'Centralized Recruitment: Head Office Kota standards ke hisab se faculty shortlist aur recruit karta hai.',
      },
      {
        en: 'Faculty Salary Optimization: Estimated savings of ₹60,000–₹80,000/month (₹7.20L–₹9.60L/year) via centralized negotiation across 4 faculties.',
        hinglish: 'Salary Optimization: 4 faculties par centralized negotiation se approx ₹60k–₹80k/month (₹7.20L–₹9.60L/year) tak estimated bachat.',
      },
      {
        en: 'Replacement & Damage Control: Full replacement & emergency faculty backup/audit included in the Premium Model (*terms apply in Advance).',
        hinglish: 'Replacement & Damage Control: Premium Model mein emergency faculty backup aur audit shamil hai (Advance mein *terms ke saath replacement).',
      },
      {
        en: 'Structured Training: Standardized lecture plans, Kota classroom notes & recorded video libraries keep batches uninterrupted.',
        hinglish: 'Training & Recorded Library: Lecture plan, Kota notes aur recorded videos se classes kabhi rukti nahi.',
      },
    ],
    disclaimer: {
      en: 'Savings figures are illustrative estimates based on proposal assumptions, not a guarantee.',
      hinglish: 'Bachat ke figures assumptions par based estimate hain, guarantee nahi.',
    },
    followUps: ['models', 'courses', 'marketing'],
    pdfPageRef: 'PDF p.3–5',
  },
  marketing: {
    id: 'marketing',
    shortLabel: {
      en: 'Admissions & 100 Leads',
      hinglish: 'Admissions & 100 Leads',
    },
    questionBubble: {
      en: 'How will EduQuantum help us get student admissions?',
      hinglish: 'Student admissions aur marketing mein kya support milega?',
    },
    title: {
      en: 'Offline + Online Marketing & 7-Unit Launch Engine',
      hinglish: 'Offline + Online Admissions & First 100 Leads Engine',
    },
    intro: {
      en: 'You get both physical ground execution and digital lead generation from Kota Head Office:',
      hinglish: 'Head Office ground marketing aur digital ads dono ka structured support deta hai:',
    },
    bullets: [
      {
        en: 'First 100 Digital Leads: Generated directly by Head Office via targeted visibility ad campaigns (both Advance & Premium models).',
        hinglish: 'First 100 Digital Leads: Head Office visibility ad campaigns ke zariye shuruati 100 leads generate karta hai (dono models mein).',
      },
      {
        en: 'School Career Seminars: 6 in-person school seminars in Premium (2 in Advance) + area & location mapping.',
        hinglish: 'School Seminars: Premium mein 6 offline school seminars (Advance mein 2) + area aur location mapping.',
      },
      {
        en: 'Launch Manager & Staff Setup: 10 days availability of our manager, Google/social profile creation, printable banners/flyers, plus hiring & training for telecallers, counsellors & marketing staff.',
        hinglish: 'Launch Support: Hamare manager ki 10 din availability, Google/social profile setup, banners/flyers, telecaller aur counsellor hiring & training.',
      },
    ],
    followUps: ['roadmap', 'investment', 'results'],
    pdfPageRef: 'PDF p.4–5',
  },
  courses: {
    id: 'courses',
    shortLabel: {
      en: 'Courses, Material & App',
      hinglish: 'Courses, Material & App',
    },
    questionBubble: {
      en: 'Which courses, study material & tech tools are included?',
      hinglish: 'Kaunse courses, study material aur app milte hain?',
    },
    title: {
      en: '4 Academic Tracks + Print & Digital Ecosystem',
      hinglish: '4 Courses + Turnkey Print & Digital Package',
    },
    intro: {
      en: 'Run complete Kota-pattern coaching for school & competitive aspirants under one roof:',
      hinglish: 'Ek hi roof ke neeche complete Kota-pattern coaching chalayein:',
    },
    bullets: [
      {
        en: 'Programs: NEET (UG) Pre-Medical, JEE (Main + Advanced), JEE (Main), and Pre-Nurture & Foundation (Class 6th to 12th CBSE & Olympiads).',
        hinglish: 'Courses: NEET (UG), JEE (Main + Advanced), JEE (Main), aur Pre-Nurture Foundation (Class 6th se 12th CBSE & Olympiads).',
      },
      {
        en: 'Study Materials Package: Research Modules, Test Papers, DPPs, AIOTS, DPR, plus branded Student Bag & T-shirt.',
        hinglish: 'Study Kit: Printed Modules, Test Papers, DPPs, AIOTS, DPR, aur branded Bag + T-shirt.',
      },
      {
        en: 'Hybrid Tech & Testing: E-Learning Mobile App (Full access in Premium; Partial in Advance), Recorded Video Lectures, Computer Based Tests (CBT) & Kota classroom notes.',
        hinglish: 'Tech & CBT: E-Learning Mobile App (Premium mein Full Access), Recorded Video Lectures, CBT Online Tests aur Kota notes.',
      },
      {
        en: 'Classroom System: Dedicated doubt-clearing system, regular assessments & structured feedback.',
        hinglish: 'Classroom Features: Doubt-clearing system, regular tests aur structured parent/student feedback.',
      },
    ],
    followUps: ['models', 'results', 'faculty'],
    pdfPageRef: 'PDF p.1, 2, 5',
  },
  results: {
    id: 'results',
    shortLabel: {
      en: 'Legacy, Toppers & 11 Cities',
      hinglish: 'Legacy, Toppers & 11 Cities',
    },
    questionBubble: {
      en: 'What is EduQuantum’s track record, results & city network?',
      hinglish: 'EduQuantum ka legacy, 2026 results aur network kaisa hai?',
    },
    title: {
      en: '14 Years of Kota Legacy & 11-City Network',
      hinglish: '14 Saal ki Kota Virasat aur 11 Cities Network',
    },
    intro: {
      en: 'Founded in 2012 in Kota by Gorkey Godara (G.G. Sir, 17+ years mentorship experience):',
      hinglish: '2012 mein Kota mein Gorkey Godara (G.G. Sir, 17+ saal ka experience) dwara sthapit:',
    },
    metrics: [
      { value: '10,300+', label: { en: 'Students Taught', hinglish: 'Students Taught' } },
      { value: '1,800+', label: { en: 'IIT & AIIMS Seats', hinglish: 'IIT & AIIMS Seats' } },
      { value: '6,500+', label: { en: 'Engg / Med Qualified', hinglish: 'Engg / Med Qualified' } },
      { value: '11 Cities', label: { en: 'Active Network', hinglish: 'Active Network' } },
    ],
    bullets: [
      {
        en: '2026 NEET-UG Toppers: Umaang (AIR 66), Aakriti (AIR 82), Sansthitha (AIR 208), Swanchi (AIR 258), Gargi (AIR 446), Sumit (AIR 1109) + scores up to 639.',
        hinglish: '2026 NEET-UG Toppers: Umaang (AIR 66), Aakriti (AIR 82), Sansthitha (AIR 208), Swanchi (AIR 258), Gargi (AIR 446), Sumit (AIR 1109).',
      },
      {
        en: '2026 IIT-JEE / Main Toppers: Aarav Jha (100%ile), Abhishek (99.9%ile), Abdhesh (99.9%ile), Jacob (99.45%ile), Ronak (99.2%ile) & Sarthak (99.98%ile).',
        hinglish: '2026 IIT-JEE Toppers: Aarav Jha (100%ile), Abhishek & Abdhesh (99.9%ile), Jacob (99.45%ile), Ronak (99.2%ile).',
      },
      {
        en: 'Presence in 11 Cities: Dahisar, Malad, Udgir, Amravati, Kinwat, Nandura, Hinganghat, Chandrapur (MH), Hyderabad (TS), Tirupati (AP) & Patna (BR).',
        hinglish: '11 Franchise Cities: Dahisar, Malad, Udgir, Amravati, Kinwat, Nandura, Hinganghat, Chandrapur (MH), Hyderabad, Tirupati aur Patna.',
      },
    ],
    followUps: ['roadmap', 'investment', 'courses'],
    pdfPageRef: 'PDF p.2, 6, 8',
  },
  roadmap: {
    id: 'roadmap',
    shortLabel: {
      en: 'Launch Steps & Exclusivity',
      hinglish: 'Launch Steps & Exclusivity',
    },
    questionBubble: {
      en: 'How do I start & check if my city is available?',
      hinglish: 'Shuru kaise karein aur city availability kaise check karein?',
    },
    title: {
      en: '4-Stage Screening & 7-Step City Launch Roadmap',
      hinglish: '4 Screening Stages & 7-Step Launch Roadmap',
    },
    intro: {
      en: 'Onboarding follows a clear, structured process for Academic Session 2027–28:',
      hinglish: 'Academic Session 2027–28 ke liye hamara onboarding process bilkul structured hai:',
    },
    bullets: [
      {
        en: '4 Partner Screening Steps: 1) Profile Screening → 2) Compliance Verification → 3) Management Interaction (Kota HQ) → 4) Signing In & City Exclusivity.',
        hinglish: '4 Screening Steps: 1) Profile Screening → 2) Compliance → 3) Management Interaction → 4) Signing In & City Exclusivity.',
      },
      {
        en: '7-Step Launch Plan: Proposal Review → Site Finalization → Amount Transfer & MOU → Site Development → Local Ads & Staff Hiring → Inauguration Date → Launch!',
        hinglish: '7-Step Launch: Proposal Samajhna → Site Final → MOU Sign → Site Setup → Ads & Hiring → Inauguration Date → Center Launch!',
      },
      {
        en: 'Ready to check if your district is open? Share your Name, Institute Name, City & WhatsApp number below.',
        hinglish: 'Apne district ki availability aur exact fee jaanne ke liye neeche apna Name, Institute Name, City aur WhatsApp number bhejein.',
      },
    ],
    followUps: ['investment', 'marketing', 'models'],
    pdfPageRef: 'PDF p.7',
  },
  economics: {
    id: 'economics',
    shortLabel: {
      en: 'Unit Economics & Payback',
      hinglish: 'Unit Economics & Payback',
    },
    questionBubble: {
      en: 'Why partner vs. starting solo? What is the estimated benefit?',
      hinglish: 'Akele shuru karne se better kyun hai? Estimated fayda kya hai?',
    },
    title: {
      en: 'Unit Economics: ₹24.40L–₹33.00L Estimated Annual Value',
      hinglish: 'Unit Economics: ₹24.40L–₹33.00L Estimated Value',
    },
    intro: {
      en: 'Centralized Kota operations help reduce solo trial-and-error costs across key heads:',
      hinglish: 'Solo center ke comparison mein centralized Kota support se yeh estimated annual value create hoti hai:',
    },
    bullets: [
      {
        en: 'Operational Support: ₹4.80L/yr (₹40k/mo handholding) & Support Staff Savings: ₹2.40L–₹3.60L/yr (2 fewer staff).',
        hinglish: 'Operational Support: ₹4.80L/yr (₹40k/mo) & Support Staff Bachat: ₹2.40L–₹3.60L/yr (2 kam staff).',
      },
      {
        en: 'Faculty Optimization: ₹7.20L–₹9.60L/yr + Tech Stack/LMS/CBT: ₹5.00L–₹10.00L (one-time) + Guided Marketing: ₹5.00L.',
        hinglish: 'Faculty Savings: ₹7.20L–₹9.60L/yr + Tech/LMS/CBT Setup: ₹5L–₹10L + Guided Marketing: ₹5.00L.',
      },
      {
        en: 'Estimated Payback: ~12–18 months vs. 18–36 months typically faced by solo startups.',
        hinglish: 'Estimated Payback: ~12–18 months (solo center mein aksar 18–36 months lagte hain).',
      },
    ],
    disclaimer: {
      en: 'Illustrative estimates based on stated assumptions. Individual results vary by city, admissions, fees & costs. Not an income guarantee.',
      hinglish: 'Yeh assumptions par based illustrative estimates hain. Actual results city, admissions, fees aur expenses par depend karte hain — income guarantee nahi hai.',
    },
    followUps: ['investment', 'models', 'roadmap'],
    pdfPageRef: 'PDF p.3',
  },
};

export const ALL_TOPIC_ORDER: AssistantTopicId[] = [
  'investment',
  'models',
  'faculty',
  'marketing',
  'courses',
  'results',
  'roadmap',
  'economics',
];

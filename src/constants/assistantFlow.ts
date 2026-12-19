export type PopupLang = 'en' | 'hinglish';

export interface BiText {
  en: string;
  hinglish: string;
}

export type QualificationStep =
  | 'intent'
  | 'city'
  | 'students'
  | 'otherTalk'
  | 'timeline'
  | 'budget'
  | 'contact'
  | 'nonFranchiseContact'
  | 'done';

export type IntentId = 'franchise' | 'job' | 'student' | 'other';

export interface SimpleChoice {
  id: string;
  label: BiText;
  reply: BiText;
  dashboardValue: string;
}

export interface IntentChoice extends SimpleChoice {
  id: IntentId;
  dashboardTag: string;
  isFranchise: boolean;
}

export const POPUP_COPY = {
  launcher: {
    en: 'Franchise Guide',
    hinglish: 'Franchise Guide',
  },
  headerSubNonFranchise: {
    en: 'Quick Contact Help',
    hinglish: 'Quick Contact Help',
  },
  headerSubDone: {
    en: 'Details Received!',
    hinglish: 'Detail Mil Gayi!',
  },
  headerStepPrefix: {
    en: 'Quick Chat · Step',
    hinglish: 'Chhoti Baatcheet · Step',
  },
  greeting: {
    en: 'Hi! Would you like to understand the EduQuantum Kota franchise model, or are you interested in partnering?',
    hinglish:
      'Namaste! Kya aap EduQuantum Kota ka franchise model samajhna chahte hain ya ismein interested hain?',
  },
  askCity: {
    en: 'Which city or district are you from?',
    hinglish: 'Aapka shehar / district kaunsa hai?',
  },
  cityLabel: {
    en: 'Your City / District',
    hinglish: 'Shehar / District ka naam',
  },
  cityPlaceholder: {
    en: 'e.g., Jaipur, Indore, Sikar...',
    hinglish: 'Jaise: Jaipur, Indore, Sikar...',
  },
  cityNext: {
    en: 'Next',
    hinglish: 'Aage',
  },
  cityError: {
    en: 'Please enter your city name',
    hinglish: 'Kripya apne shehar ka naam likhein',
  },
  askStudentsPrefix: {
    en: 'Got it,',
    hinglish: 'Accha,',
  },
  askStudentsSuffix: {
    en: '! Roughly how many students do you currently teach?',
    hinglish: '! Abhi aapke paas lagbhag kitne students (bacche) hain?',
  },
  askOtherTalk: {
    en: 'Have you already spoken with any other institute about a franchise?',
    hinglish: 'Kya aapki abhi kisi aur institute ki franchise ke baare mein baat hui hai?',
  },
  askTimeline: {
    en: 'When are you planning to start this project?',
    hinglish: 'Aap is project ko kab tak shuru karna chahte hain?',
  },
  askBudget: {
    en: 'What is your approximate starting budget?',
    hinglish: 'Aapka shuruati budget lagbhag kitna hai?',
  },
  askContact: {
    en: 'Almost done! Share your Name, Institute Name, and WhatsApp Number—our team will explain everything clearly on call or WhatsApp.',
    hinglish:
      'Bas aakhiri step! Apna Naam, Institute ka Naam aur WhatsApp Number daal dein—humari team seedhe call/WhatsApp par poori detail samjha degi.',
  },
  contactHeading: {
    en: 'Enter Your Contact Details',
    hinglish: 'Apni Contact Detail Dalein',
  },
  namePlaceholder: {
    en: 'Your Full Name *',
    hinglish: 'Aapka Poora Naam *',
  },
  institutePlaceholder: {
    en: "School / Coaching Name (or 'New Center')",
    hinglish: "School / Coaching ka Naam (Naya ho to 'Naya Center')",
  },
  cityFieldPlaceholder: {
    en: 'Your City *',
    hinglish: 'Aapka Shehar *',
  },
  phonePlaceholder: {
    en: '10-Digit WhatsApp Number *',
    hinglish: '10-Digit WhatsApp Number *',
  },
  phonePlainPlaceholder: {
    en: '10-Digit Mobile Number *',
    hinglish: '10-Digit Mobile Number *',
  },
  reasonPlaceholder: {
    en: 'Short message / reason (Optional)',
    hinglish: 'Chhota message / kaam (Optional)',
  },
  errName: {
    en: 'Please enter your name',
    hinglish: 'Apna naam likhein',
  },
  errCity: {
    en: 'Please enter your city',
    hinglish: 'Apne shehar ka naam likhein',
  },
  errPhone: {
    en: 'Enter a valid 10-digit mobile number',
    hinglish: '10-digit sahi mobile number dalein',
  },
  submitFranchise: {
    en: 'Send Details on WhatsApp',
    hinglish: 'WhatsApp par Detail Bhejein',
  },
  submitFranchiseLoading: {
    en: 'Sending...',
    hinglish: 'Bhej rahe hain...',
  },
  submitOther: {
    en: 'Submit Details',
    hinglish: 'Detail Submit Karein',
  },
  submitOtherLoading: {
    en: 'Saving...',
    hinglish: 'Save ho raha hai...',
  },
  doneTitle: {
    en: 'Details Submitted!',
    hinglish: 'Detail Submit Ho Gayi!',
  },
  doneDesc: {
    en: 'Our team will contact you shortly. You can also continue chatting directly on WhatsApp.',
    hinglish:
      'Hamari team jald aapse contact karegi. Aap chaho to seedha WhatsApp par bhi baat kar sakte hain.',
  },
  doneBtn: {
    en: 'Explore Website',
    hinglish: 'Website Dekhein',
  },
  footer: {
    en: 'EduQuantum Kota · Direct Call & WhatsApp Support',
    hinglish: 'EduQuantum Kota · Direct Call / WhatsApp Support',
  },
} satisfies Record<string, BiText>;

export const INTENT_OPTIONS: IntentChoice[] = [
  {
    id: 'franchise',
    dashboardTag: 'Franchise Lead',
    dashboardValue: 'Franchise Lead',
    isFranchise: true,
    label: {
      en: 'Yes, I want to understand the franchise',
      hinglish: 'Haan, franchise samajhna hai',
    },
    reply: {
      en: 'Great! We will keep it very simple. Please share 4–5 quick details so our team can suggest the right plan for you.',
      hinglish:
        'Bahut badhiya! Hum aapko aasaan bhasha mein samjhayenge. Pehle 4–5 chhoti jaankari de dein taaki humari team aapko sahi plan bata sake.',
    },
  },
  {
    id: 'job',
    dashboardTag: 'Job Seeker',
    dashboardValue: 'Job Seeker',
    isFranchise: false,
    label: {
      en: 'Looking for a job / teaching role',
      hinglish: 'Job / Teaching dekh raha hoon',
    },
    reply: {
      en: 'No problem! Our team will contact you soon. Please leave your quick contact details below.',
      hinglish:
        'Koi baat nahi! Hamari team aapko jaldi contact karegi. Kripya apni chhoti si contact detail chhod dein.',
    },
  },
  {
    id: 'student',
    dashboardTag: 'Student / Parent',
    dashboardValue: 'Student / Parent',
    isFranchise: false,
    label: {
      en: 'Student / Parent inquiry',
      hinglish: 'Student / Parent jaankari chahiye',
    },
    reply: {
      en: 'Sure! Our team will get in touch shortly. Please share your contact details below.',
      hinglish:
        'Zaroor! Hamari team aapko jaldi contact karegi. Kripya apni contact detail neeche bhar dein.',
    },
  },
  {
    id: 'other',
    dashboardTag: 'Other Query',
    dashboardValue: 'Other Query',
    isFranchise: false,
    label: {
      en: 'Visiting for something else',
      hinglish: 'Kuch aur kaam se aaya hoon',
    },
    reply: {
      en: 'No worries! Our team will reach out soon. Please leave your contact details so we can help.',
      hinglish:
        'Koi baat nahi! Hamari team aapko jaldi contact karegi. Kripya apni detail chhod dein taaki hum sahi madad kar sakein.',
    },
  },
];

export const STUDENT_COUNT_OPTIONS: SimpleChoice[] = [
  {
    id: '0_new',
    dashboardValue: '0 (New Center)',
    label: {
      en: '0 (Starting a new center)',
      hinglish: '0 (Naya shuru karna hai)',
    },
    reply: {
      en: 'That’s completely fine! Many partners start fresh, and we support you from setup to your very first batch.',
      hinglish:
        'Bilkul sahi hai! Bahut se partners bilkul naye center se hi shuru karte hain. Hum setup se lekar pehle batch tak saath dete hain.',
    },
  },
  {
    id: '1_25',
    dashboardValue: '1–25 Students',
    label: {
      en: '1–25 students',
      hinglish: '1–25 bacche',
    },
    reply: {
      en: 'Great start! You get ready Kota notes, tests, and trusted brand support to help grow your batches.',
      hinglish:
        'Shandaar shuruat! Chhote batch ko aage badhane ke liye aapko Kota ke ready notes, tests aur brand naam ka poora support milega.',
    },
  },
  {
    id: '25_60',
    dashboardValue: '25–60 Students',
    label: {
      en: '25–60 students',
      hinglish: '25–60 bacche',
    },
    reply: {
      en: 'Nice! You already have a good base. With Kota’s trusted system, you can grow faster in your city.',
      hinglish:
        'Aapke paas pehle se accha base hai! Kota ke bharose aur system ke saath aap apne shehar mein aur tezi se aage badh sakte hain.',
    },
  },
  {
    id: '60_150',
    dashboardValue: '60–150 Students',
    label: {
      en: '60–150 students',
      hinglish: '60–150 bacche',
    },
    reply: {
      en: 'Very good! You are already running a strong and trusted coaching setup.',
      hinglish:
        'Bahut badhiya! Itne bacchon ke saath aap ek mazboot aur vishwasniya coaching center chala rahe hain.',
    },
  },
  {
    id: '150_plus',
    dashboardValue: '150+ Students',
    label: {
      en: '150+ students',
      hinglish: '150+ bacche',
    },
    reply: {
      en: 'Impressive! Our team will share a customized partnership plan tailored for your scale.',
      hinglish:
        'Shandaar! Aap bade star par kaam kar rahe hain. Hamari team aapke liye specially customize plan share karegi.',
    },
  },
];

export const OTHER_TALK_OPTIONS: SimpleChoice[] = [
  {
    id: 'no_first',
    dashboardValue: 'No (First Time)',
    label: {
      en: 'No, exploring for the first time',
      hinglish: 'Nahi, pehli baar dekh raha hoon',
    },
    reply: {
      en: 'Glad you reached out first! On the call, we will explain everything plainly with zero confusion.',
      hinglish:
        'Accha hua aapne pehle humse baat ki! Phone par hum bina kisi confusion ke sab kuch seedhe samjha denge.',
    },
  },
  {
    id: 'yes_talking',
    dashboardValue: 'Yes (Comparing)',
    label: {
      en: 'Yes, talking to others too',
      hinglish: 'Haan, baat chal rahi hai',
    },
    reply: {
      en: 'Smart to compare! On call, we will clearly explain how our support is different.',
      hinglish:
        'Bilkul sahi! Aap comparison zaroor karein. Call par hum aapko clear fark aur sahi support detail bata denge.',
    },
  },
  {
    id: 'just_exploring',
    dashboardValue: 'Just Gathering Info',
    label: {
      en: 'Just gathering information',
      hinglish: 'Bas jaankari ikattha kar raha hoon',
    },
    reply: {
      en: 'No rush at all! Getting the right info first is always smart. Just 2 quick questions left.',
      hinglish:
        'Koi jaldi nahi! Pehle sahi jaankari lena bahut zaroori hai. Aage ke 2 chhote sawal aur poochh lein?',
    },
  },
];

export const TIMELINE_OPTIONS: SimpleChoice[] = [
  {
    id: 'this_month',
    dashboardValue: 'This Month',
    label: {
      en: 'Immediately / this month',
      hinglish: 'Turant / isi mahine',
    },
    reply: {
      en: 'Great! We will check availability in your city right away.',
      hinglish: 'Bahut accha! Hum aapke shehar ki availability sabse pehle check karenge.',
    },
  },
  {
    id: '1_2_months',
    dashboardValue: '1–2 Months',
    label: {
      en: 'Within 1–2 months',
      hinglish: '1–2 mahine ke andar',
    },
    reply: {
      en: 'Perfect timing for planning and getting everything ready smoothly.',
      hinglish: 'Perfect timing hai! Planning aur taiyari ke liye yeh bilkul sahi samay hai.',
    },
  },
  {
    id: 'next_session',
    dashboardValue: 'Next Session (2027–28)',
    label: {
      en: 'Next session (2027–28)',
      hinglish: 'Agle session (2027–28) mein',
    },
    reply: {
      en: 'Smart planning! Starting early gives you plenty of time to launch smoothly for 2027–28.',
      hinglish:
        'Shandaar soch! Abhi se plan karne se aapko agle session (2027–28) ke liye sabse accha time mil jata hai.',
    },
  },
  {
    id: 'just_planning',
    dashboardValue: 'Just Planning',
    label: {
      en: 'Just planning for now',
      hinglish: 'Abhi sirf plan kar raha hoon',
    },
    reply: {
      en: 'Totally fine! Understanding everything first is the best way to decide.',
      hinglish: 'Bilkul theek! Jaankari lekar aaram se faisla lena hi sabse samajhdari hai.',
    },
  },
];

export const BUDGET_OPTIONS: SimpleChoice[] = [
  {
    id: 'under_5l',
    dashboardValue: 'Under ₹5L',
    label: { en: 'Under ₹5L', hinglish: 'Under ₹5L' },
    reply: {
      en: 'Understood! We will discuss the most practical options for your budget on call.',
      hinglish:
        'Samajh gaye! Aapke budget ke hisaab se hum best aur practical options call par discuss karenge.',
    },
  },
  {
    id: '5_10l',
    dashboardValue: '₹5–10L',
    label: { en: '₹5–10L', hinglish: '₹5–10L' },
    reply: {
      en: 'Great! Our team will share the best model and exact cost for this range on call.',
      hinglish:
        'Bahut sahi! Is budget range mein hamari team aapko best model aur exact kharcha call par bata degi.',
    },
  },
  {
    id: '10_20l',
    dashboardValue: '₹10–20L',
    label: { en: '₹10–20L', hinglish: '₹10–20L' },
    reply: {
      en: 'Awesome! With this budget you can plan a strong, well-equipped center.',
      hinglish:
        'Shandaar! Is range mein aap mazboot aur well-equipped center plan kar sakte hain.',
    },
  },
  {
    id: '20l_plus',
    dashboardValue: '₹20L+',
    label: { en: '₹20L+', hinglish: '₹20L+' },
    reply: {
      en: 'Excellent! Our senior team will share a full center plan for your city.',
      hinglish:
        'Bahut badhiya! Hamari senior team aapke shehar ke liye full center plan share karegi.',
    },
  },
];

export function buildStructuredNotes(params: {
  intentTag: string;
  isFranchise: boolean;
  institute?: string;
  students?: string;
  otherTalk?: string;
  timeline?: string;
  budget?: string;
  reason?: string;
}): string {
  const parts: string[] = [];
  if (params.isFranchise) {
    parts.push('Type: Franchise');
    if (params.institute?.trim()) {
      parts.push(`Institute: ${params.institute.trim().slice(0, 70)}`);
    }
    if (params.students) parts.push(`Students: ${params.students}`);
    if (params.otherTalk) parts.push(`Other Talk: ${params.otherTalk}`);
    if (params.timeline) parts.push(`Timeline: ${params.timeline}`);
    if (params.budget) parts.push(`Budget: ${params.budget}`);
  } else {
    parts.push(`Type: ${params.intentTag}`);
    if (params.reason?.trim()) {
      parts.push(`Reason: ${params.reason.trim().slice(0, 180)}`);
    }
  }
  return parts.join(' | ').slice(0, 500);
}

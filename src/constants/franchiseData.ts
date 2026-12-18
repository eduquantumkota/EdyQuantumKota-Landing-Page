export interface AcademicProgram {
  title: string;
  subtitle: string;
  target: string;
}

export const ACADEMIC_PROGRAMS: AcademicProgram[] = [
  { title: "NEET (UG)", subtitle: "Pre-Medical", target: "Medical Aspirants" },
  { title: "JEE (Main + Advanced)", subtitle: "IIT-JEE", target: "Engineering Aspirants" },
  { title: "JEE (Main)", subtitle: "NITs & IIITs", target: "Engineering Track" },
  { title: "Pre-Nurture & Career Foundation", subtitle: "Class 6th to 12th", target: "CBSE & Olympiads" }
];

export const INFORMATION_BULLETIN: string[] = [
  "Study Material",
  "Test Series",
  "Computer Based Test (CBT)",
  "Recorded Video Lectures",
  "Joint Package"
];

export const LEGACY_STATS = [
  { value: "10,300+", label: "Students Taught Till Date", detail: "Since 2012" },
  { value: "1,800+", label: "Secured Seat in IITs & AIIMS", detail: "Premier Selections" },
  { value: "6,500+", label: "Qualified in Engg. & Medical", detail: "National Ranks" },
  { value: "14 Yrs", label: "Institutional Excellence", detail: "Kota Academic Heritage" }
];

export const SALIENT_FEATURES = [
  "Best Teaching Methodology",
  "Kota-Standard Study Material",
  "Regular Tests & Assessments",
  "Dedicated Doubt Clearing System",
  "Structured Feedback System"
];

export interface ComparisonPillar {
  pillar: string;
  solo: string;
  eduquantum: string;
}

export const SOLO_VS_FRANCHISE: ComparisonPillar[] = [
  {
    pillar: "Brand Recognition & Trust",
    solo: "Zero baseline trust; requires 3–5 years of continuous rank generation to build local credibility",
    eduquantum: "Instant national brand equity backed by Kota's 14+ year academic legacy and proven track record"
  },
  {
    pillar: "Curriculum & Study Material",
    solo: "Sourced piecemeal; high cost of typesetting, proofreading, and continuous NTA pattern alignment",
    eduquantum: "Turn-key \"Book Architecture,\" static/dynamic DPPs, and Kota-standard research modules"
  },
  {
    pillar: "Faculty Sourcing & Security",
    solo: "Dependent on local teachers; high risk of salary inflation, poaching, and sudden center disruption",
    eduquantum: "Centralized physical recruitment, Kota studio live streams, recorded libraries, and standardized training"
  },
  {
    pillar: "Technology & Analytics",
    solo: "Manual management or fragmented third-party software; lacks predictive student analytics",
    eduquantum: "Center management, hybrid online testing engines, and performance dashboards"
  },
  {
    pillar: "Marketing & Lead Pipeline",
    solo: "High CAC; reliant on traditional print ads and local word-of-mouth with low conversion efficiency",
    eduquantum: "Turn-key digital engine, custom web infrastructure, targeted ad campaigns, and automated lead pipelines"
  },
  {
    pillar: "Time-to-Market & Break-Even",
    solo: "18–36 months to establish operational stability; high risk of cash flow exhaustion",
    eduquantum: "Rapid setup; target payback period of 12–18 months with higher margin retention"
  }
];

export interface UnitEconomicRow {
  head: string;
  monthlyImpact: string;
  annualValue: string;
  driver: string;
  maxLakhs: number;
  isTotal?: boolean;
}

export const UNIT_ECONOMICS: UnitEconomicRow[] = [
  {
    head: "Operational Support",
    monthlyImpact: "₹40,000 / month",
    annualValue: "₹4.80 Lakh",
    driver: "Full operational handholding for 12 months",
    maxLakhs: 4.8
  },
  {
    head: "Faculty Salary Optimization",
    monthlyImpact: "₹60,000 – ₹80,000 / month",
    annualValue: "₹7.20 L – ₹9.60 Lakh",
    driver: "Centralized negotiation savings across 4 faculties",
    maxLakhs: 9.6
  },
  {
    head: "Support Staff Optimization",
    monthlyImpact: "₹20,000 – ₹30,000 / month",
    annualValue: "₹2.40 L – ₹3.60 Lakh",
    driver: "Lean operations requiring 2 fewer support staff",
    maxLakhs: 3.6
  },
  {
    head: "Tech Stack & Online Infrastructure",
    monthlyImpact: "One-time setup",
    annualValue: "₹5.00 L – ₹10.00 Lakh",
    driver: "Turnkey LMS, mobile app, and testing platform",
    maxLakhs: 10.0
  },
  {
    head: "Guided Marketing & Media Strategy",
    monthlyImpact: "Strategic allocation",
    annualValue: "₹5.00 Lakh",
    driver: "Expert ad placement & agency cost elimination",
    maxLakhs: 5.0
  },
  {
    head: "Brand-Driven Revenue Boost",
    monthlyImpact: "Student Admissions",
    annualValue: "Generated Revenue",
    driver: "High conversions via brand seminars & webinars",
    maxLakhs: 8.5
  },
  {
    head: "Total Annual Economic Impact",
    monthlyImpact: "Combined Advantage",
    annualValue: "₹24.40 L – ₹33.00 Lakh",
    driver: "Combined savings and extra revenue generated",
    maxLakhs: 33.0,
    isTotal: true
  }
];

export type MatrixValue = boolean | string;

export interface SipMatrixRow {
  facility: string;
  premium: MatrixValue;
  advance: MatrixValue;
  isHighlight?: boolean;
}

export const SIP_MATRIX_ROWS: SipMatrixRow[] = [
  { facility: "Brand Recognition", premium: true, advance: true },
  { facility: "Infrastructure Setup Guidance", premium: true, advance: true },
  { facility: "Faculty Recruitment", premium: true, advance: true },
  { facility: "Faculty Replacement", premium: true, advance: "✓*", isHighlight: true },
  { facility: "Damage Control (Emergency Faculty Backup & Audit)", premium: true, advance: false, isHighlight: true },
  { facility: "Faculty Training", premium: true, advance: true },
  { facility: "Management Support", premium: true, advance: true },
  { facility: "Operational Support", premium: true, advance: true },
  { facility: "Hard Copy Study Material & Student Kit", premium: true, advance: true, isHighlight: true },
  { facility: "Test Paper & DPP", premium: true, advance: true },
  { facility: "Student Kit", premium: true, advance: true },
  { facility: "Live Orientation Session", premium: true, advance: true },
  { facility: "Offline & Online Marketing Support", premium: true, advance: true },
  { facility: "Offline Seminar", premium: "6 Seminars", advance: "2 Seminars", isHighlight: true },
  { facility: "E-Learning App Full Access", premium: true, advance: false, isHighlight: true },
  { facility: "E-Learning App Partial Access", premium: true, advance: true },
  { facility: "First 100 Leads Via Digital Ads", premium: true, advance: true, isHighlight: true },
  { facility: "Printable Promotional Design (Soft Copy)", premium: true, advance: true }
];

export interface OperationalUnit {
  id: string;
  title: string;
  items: string[];
  accent: string;
}

export const OPERATIONAL_UNITS: OperationalUnit[] = [
  {
    id: "offline",
    title: "Offline Marketing",
    items: [
      "Area & location mapping",
      "6 Seminars in schools",
      "10 Days availability of our manager",
      "Offline training & hiring of marketing staff"
    ],
    accent: "navy"
  },
  {
    id: "online",
    title: "Online Marketing",
    items: [
      "Google profile & social media profile creation",
      "100 leads generated by Head Office",
      "Visibility Ad campaigns",
      "Webinar support"
    ],
    accent: "gold"
  },
  {
    id: "management",
    title: "Management",
    items: [
      "Telecallers (Hire & Training)",
      "Counsellors (Hire & Training)",
      "Center Manager (Hire & Training)"
    ],
    accent: "navy"
  },
  {
    id: "faculty",
    title: "Faculty Support",
    items: [
      "Centralized Recruitment",
      "Faculty Replacement",
      "Damage control",
      "Training, Lecture Plan & Guidance"
    ],
    accent: "navy"
  },
  {
    id: "operations",
    title: "Operational Support",
    items: [
      "Soft copy printable designs",
      "Customised banners & marketing flyers",
      "Day-to-day operation support",
      "Continuous training & guidance"
    ],
    accent: "gold"
  },
  {
    id: "tech",
    title: "Online Support",
    items: [
      "Full App access",
      "Recorded video lectures",
      "Online Test Series (CBT)",
      "Kota classroom notes"
    ],
    accent: "navy"
  },
  {
    id: "material",
    title: "Study Materials Package",
    items: [
      "Research Modules & Test Papers",
      "Daily Practice Problems (DPP)",
      "AIOTS & DPR",
      "Branded Bag + T-shirt"
    ],
    accent: "gold"
  }
];

export interface TopperRecord {
  name: string;
  achievement: string;
  category: "rank" | "achiever";
  appNo?: string;
}

export const NEET_TOPPERS: TopperRecord[] = [
  { name: "Umaang", achievement: "AIR 66", category: "rank" },
  { name: "Aakriti", achievement: "AIR 82", category: "rank" },
  { name: "Sansthitha", achievement: "AIR 208", category: "rank" },
  { name: "Swanchi", achievement: "AIR 258", category: "rank" },
  { name: "Gargi", achievement: "AIR 446", category: "rank" },
  { name: "Sumit", achievement: "AIR 1109", category: "rank" },
  { name: "Mehul Mishra", achievement: "Score 639", category: "achiever", appNo: "xxxx127" },
  { name: "Narendra Karwasra", achievement: "Score 636", category: "achiever", appNo: "xxxx176" },
  { name: "Tejasvi Chauhan", achievement: "Score 620", category: "achiever", appNo: "xxxx467" },
  { name: "Subhankar Nandi", achievement: "Score 615", category: "achiever", appNo: "xxxx334" },
  { name: "Nitya", achievement: "Score 612", category: "achiever", appNo: "xxxx557" },
  { name: "Sumit Saini", achievement: "Score 604", category: "achiever", appNo: "xxxx048" }
];

export const JEE_TOPPERS: TopperRecord[] = [
  { name: "Aarav Jha", achievement: "100%ile", category: "rank" },
  { name: "Abhishek", achievement: "99.9%ile", category: "rank" },
  { name: "Abdhesh", achievement: "99.9%ile", category: "rank" },
  { name: "Jacob", achievement: "99.45%ile", category: "rank" },
  { name: "Ronak", achievement: "99.2%ile", category: "rank" },
  { name: "Sarthak Chaudhary", achievement: "99.98%ile", category: "achiever" },
  { name: "Aditya Raj", achievement: "99.56%ile", category: "achiever" },
  { name: "Vishesh Chaudhary", achievement: "98.42%ile", category: "achiever" },
  { name: "Jogendra", achievement: "98.17%ile", category: "achiever" },
  { name: "Subodh Sharma", achievement: "98.04%ile", category: "achiever" },
  { name: "Kundan Pathak", achievement: "97.72%ile", category: "achiever" },
  { name: "Dhairya", achievement: "97.96%ile", category: "achiever" },
  { name: "Pushkar Verma", achievement: "97.16%ile", category: "achiever" },
  { name: "Anoop Chaudhary", achievement: "96.37%ile", category: "achiever" },
  { name: "Ayush Kumar", achievement: "96.13%ile", category: "achiever" },
  { name: "Pratik Anand", achievement: "96.02%ile", category: "achiever" },
  { name: "Om Kumar Gupta", achievement: "95.00%ile", category: "achiever" }
];

export const SCREENING_STEPS = [
  { step: "01", title: "Profile Screening", desc: "Initial territory and partner readiness assessment" },
  { step: "02", title: "Compliance", desc: "Academic space, facility, and legal verification" },
  { step: "03", title: "Interaction with Management", desc: "Direct academic & ROI briefing with Kota Head Office" },
  { step: "04", title: "Signing In", desc: "Official partnership onboarding & city exclusivity" }
];

export const LAUNCH_ROADMAP = [
  { step: "01", title: "Understanding the Business Proposal", desc: "Review Advance vs. Premium SIP architecture and unit economics" },
  { step: "02", title: "Finalizing the Site for Quantum Centre", desc: "Area mapping & footfall validation guided by our launch team" },
  { step: "03", title: "Transferring Amount & Signing the MOU", desc: "Formalizing city partnership agreement and launch timeline" },
  { step: "04", title: "Site Development per Company Guidelines", desc: "Classroom branding, reception setup & hybrid CBT/LMS integration" },
  { step: "05", title: "Local Advertisement & Staff Recruitment", desc: "First 100 digital leads pipeline + telecaller, counsellor & faculty hiring" },
  { step: "06", title: "Date for Inauguration Selected", desc: "School seminars, local press outreach & orientation scheduling" },
  { step: "07", title: "Welcome to Quantum — Center Launch", desc: "Live classes, study modules & Kota academic support go live" }
];

export interface NetworkCity {
  city: string;
  state: string;
  highlight: string;
}

export const NETWORK_CITIES: NetworkCity[] = [
  { city: "Dahisar", state: "Maharashtra", highlight: "Mumbai Suburban Hub" },
  { city: "Malad", state: "Maharashtra", highlight: "Western Suburbs Center" },
  { city: "Udgir", state: "Maharashtra", highlight: "25 to 80+ Students · ₹30–40L Profit" },
  { city: "Amravati", state: "Maharashtra", highlight: "Vidarbha Flagship Hub" },
  { city: "Kinwat", state: "Maharashtra", highlight: "Regional Academic Center" },
  { city: "Nandura", state: "Maharashtra", highlight: "Foundation & JEE/NEET Hub" },
  { city: "Hinganghat", state: "Maharashtra", highlight: "Dominant Local Market Share" },
  { city: "Chandrapur", state: "Maharashtra", highlight: "Integrated School Partner" },
  { city: "Hyderabad", state: "Telangana", highlight: "South Metro Expansion Hub" },
  { city: "Tirupati", state: "Andhra Pradesh", highlight: "AP Academic Alliance" },
  { city: "Patna", state: "Bihar", highlight: "East India Kota Extension" }
];

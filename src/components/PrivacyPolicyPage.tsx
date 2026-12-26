import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Mail,
  MapPin,
  FileText,
  Database,
  Eye,
  Lock,
  Globe,
  Clock,
  ChevronRight
} from 'lucide-react';
import { BRAND_NAME, LEGAL_ENTITY_NAME, LOGO_URL, SHOW_OFFICIAL_WEBSITE_LINK } from '../constants/faculties';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
  onOpenFranchise: () => void;
}

const PRIVACY_EMAIL = 'eduquantumkota@gmail.com';
const LAST_UPDATED = 'December 22, 2026';

const TOC_SECTIONS = [
  { id: 'section-1', num: '01', title: 'Scope & Legal Entity' },
  { id: 'section-2', num: '02', title: 'Information You Provide' },
  { id: 'section-3', num: '03', title: 'Anonymous Analytics Data' },
  { id: 'section-4', num: '04', title: 'Local Storage & Cookies' },
  { id: 'section-5', num: '05', title: 'Google Ads & GTM Tracking' },
  { id: 'section-6', num: '06', title: 'How We Use Your Data' },
  { id: 'section-7', num: '07', title: 'Third-Party Services & Links' },
  { id: 'section-8', num: '08', title: 'Storage, Security & Access' },
  { id: 'section-9', num: '09', title: 'ROI Calculator & Estimates' },
  { id: 'section-10', num: '10', title: 'Retention, Minors & Rights' },
  { id: 'section-11', num: '11', title: 'Grievance Contact & Law' },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({
  onBackHome,
  onOpenFranchise,
}) => {
  const [activeSection, setActiveSection] = useState<string>('section-1');

  useEffect(() => {
    const prevLang = document.documentElement.lang;
    document.documentElement.lang = 'en';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.05 }
    );

    TOC_SECTIONS.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      document.documentElement.lang = prevLang || 'en';
    };
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FDFDFD] text-slate-900" lang="en">
      {/* Minimal Sticky Route Bar */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 sticky top-0 z-40">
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
              className="h-8 sm:h-9 md:h-11 object-contain"
              referrerPolicy="no-referrer"
            />
          </a>
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href="/franchise"
              onClick={(e) => {
                e.preventDefault();
                onOpenFranchise();
              }}
              className="hidden sm:inline-flex text-xs font-bold text-[#002D62] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              Franchise Models
            </a>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 bg-[#002D62] text-white px-4 py-2 rounded-full text-xs font-black hover:bg-blue-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft size={14} /> Back to Home
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Navy Hero Banner */}
      <section className="bg-luxury text-white py-12 sm:py-16 md:py-20 border-b border-[#D4AF37]/30">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
            <ShieldCheck size={15} /> Legal & Data Protection Disclosure
          </p>
          <h1 className="text-3xl sm:text-5xl font-brand font-black leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed mb-6">
            This Privacy Policy explains transparently how <strong>{LEGAL_ENTITY_NAME}</strong> (operating as <strong>{BRAND_NAME}</strong>) collects, uses, stores, protects, and shares information when you visit our franchise partner website, explore Academic Session 2027–28 materials, or submit a partnership enquiry.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} className="text-[#D4AF37]" /> Last Updated: {LAST_UPDATED}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText size={14} className="text-[#D4AF37]" /> Effective for Academic Session 2027–28
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail size={14} className="text-[#D4AF37]" />{' '}
              <a
                href={`mailto:${PRIVACY_EMAIL}`}
                className="text-[#D4AF37] hover:underline"
              >
                {PRIVACY_EMAIL}
              </a>
            </span>
          </div>
        </div>
      </section>

      {/* Quick Summary At a Glance */}
      <section className="py-10 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-5">
            <p className="text-[11px] font-black uppercase tracking-widest text-[#D4AF37] mb-1">
              Transparency Summary
            </p>
            <h2 className="text-xl sm:text-2xl font-brand font-black text-[#002D62]">
              Data Practices at a Glance
            </h2>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[600px]">
              <thead>
                <tr className="bg-[#002D62] text-white text-[11px] uppercase tracking-wider">
                  <th className="py-3.5 px-5 font-black">Category</th>
                  <th className="py-3.5 px-5 font-black">What Is Collected</th>
                  <th className="py-3.5 px-5 font-black">Purpose & Storage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3.5 px-5 font-bold text-[#002D62] align-top whitespace-nowrap">
                    Enquiry Forms
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Full Name, Target City / District, 10-digit WhatsApp Number, Partner Role, selected Model (Advance / Premium), optional chatbot answers, source form, language, and ad click ID / campaign parameters (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gclid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gbraid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">wbraid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_*</code>).
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Territory availability review, fee-structure sharing on request, campaign attribution, and WhatsApp follow-up. Stored in Google Cloud Firestore (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">leads</code>).
                  </td>
                </tr>
                <tr className="bg-slate-50/50">
                  <td className="py-3.5 px-5 font-bold text-[#002D62] align-top whitespace-nowrap">
                    Usage Analytics
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Anonymous visit ID, device type (mobile/desktop), viewport width, referrer hostname, scroll depth %, sections viewed, engagement duration, and key button clicks.
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Internal improvement of page usability and content flow. Stored in Firestore (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">visitor_sessions</code>); never linked publicly.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-bold text-[#002D62] align-top whitespace-nowrap">
                    Browser Storage
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">preferredLang</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">modalShown2026</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">eq_lead_submitted</code>, and session-scoped ad attribution (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">sessionStorage</code>).
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Remembers your display language, suppresses repeat popups after form interaction/submission, and preserves ad click ID and campaign tags while moving between pages during a visit.
                  </td>
                </tr>
                <tr className="bg-slate-50/50">
                  <td className="py-3.5 px-5 font-bold text-[#002D62] align-top whitespace-nowrap">
                    Ads & Tagging
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Google Ads Tag (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AW-17935729584</code>), Google Tag Manager (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">GTM-T4NSZZD2</code>), and GA4 events (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">G-ELNDDGV1CC</code>).
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    Google Ads conversion fires only after a franchise enquiry is saved successfully. Non-personal GA4 events measure WhatsApp clicks, call clicks, and PDF downloads.
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-5 font-bold text-[#002D62] align-top whitespace-nowrap">
                    Data Sale
                  </td>
                  <td className="py-3.5 px-5 align-top font-semibold text-emerald-700">
                    Never Sold or Rented
                  </td>
                  <td className="py-3.5 px-5 align-top">
                    We do not sell, trade, or rent personal contact details to third-party data brokers or advertisers.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Main Content: Sticky TOC + 11 Legal Sections */}
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-6xl grid lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sticky Sidebar TOC */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <div className="text-xs font-black uppercase tracking-widest text-[#002D62] mb-3 pb-3 border-b border-slate-100">
                Contents
              </div>
              <nav className="space-y-1">
                {TOC_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition-colors ${
                        isActive
                          ? 'bg-[#002D62] text-white'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-[#002D62]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <span
                          className={`tabular-nums text-[10px] font-black ${
                            isActive ? 'text-[#D4AF37]' : 'text-slate-400'
                          }`}
                        >
                          {sec.num}
                        </span>
                        <span className="truncate">{sec.title}</span>
                      </span>
                      <ChevronRight
                        size={13}
                        className={`shrink-0 ${isActive ? 'text-[#D4AF37]' : 'text-slate-300'}`}
                      />
                    </button>
                  );
                })}
              </nav>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-[11px] font-semibold text-slate-500 mb-2">
                  Privacy or data deletion request?
                </p>
                <a
                  href={`mailto:${PRIVACY_EMAIL}?subject=Privacy%20%2F%20Data%20Request%20-%20EduQuantum%20Kota`}
                  className="inline-flex items-center gap-2 text-xs font-black text-[#002D62] hover:text-[#D4AF37] transition-colors break-all"
                >
                  <Mail size={14} className="text-[#D4AF37] shrink-0" />
                  {PRIVACY_EMAIL}
                </a>
              </div>
            </div>
          </aside>

          {/* Mobile Horizontal Quick-Jump TOC */}
          <div className="lg:hidden overflow-x-auto hide-scroll -mx-4 px-4 pb-1">
            <div className="flex gap-2 w-max">
              {TOC_SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToSection(sec.id)}
                    className={`px-3.5 py-2 rounded-xl text-[11px] font-bold border whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#002D62] text-white border-[#002D62]'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    <span className="text-[#D4AF37] mr-1.5 tabular-nums">{sec.num}</span>
                    {sec.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prose Legal Sections */}
          <article className="lg:col-span-8 max-w-3xl space-y-10 text-sm sm:text-[15px] leading-relaxed text-slate-700">
            {/* Section 1 */}
            <section id="section-1" className="scroll-mt-24 space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">01</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Scope & Legal Entity</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Scope, Operator Identity & Acceptance
              </h2>
              <p>
                This Privacy Policy applies to this franchise partner recruitment web application (including the main Home overview page and the dedicated Franchise Models & FAQ page) operated by <strong>{LEGAL_ENTITY_NAME}</strong>, doing business under the brand name <strong>{BRAND_NAME}</strong>, with its registered and corporate office located at <strong>District Centre - Jawahar Nagar, Kota (Rajasthan) - 324005, India</strong>.
              </p>
              <p>
                This website is designed for school owners, coaching institute operators, senior educators, and prospective investors evaluating Academic Session 2027–28 partnerships for NEET (UG), JEE (Main + Advanced), JEE (Main), and Pre-Nurture & Career Foundation (Class 6th–12th) programs. By accessing or using this website or submitting any enquiry form, you acknowledge the practices described in this Privacy Policy.
              </p>
            </section>

            {/* Section 2 */}
            <section id="section-2" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">02</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Information You Provide</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62] flex items-center gap-2">
                <Database size={20} className="text-[#D4AF37] shrink-0" />
                Personal Information Collected via Forms
              </h2>
              <p>
                We collect personal contact details only when you voluntarily fill out and submit one of the following enquiry forms on this website:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Hero Enquiry Form</strong> (Home Page): Full Name, Target City / District, 10-digit WhatsApp Mobile Number, and Partner Role (School Owner, Coaching Owner, Investor, or Senior Teacher / Educator).
                </li>
                <li>
                  <strong>Territory Exclusivity & Fee Sheet Modal</strong> (Exit-Intent Popup): Full Name, Target City / District, and 10-digit WhatsApp Mobile Number, plus your preference regarding downloading the 2027–28 Proposal PDF.
                </li>
                <li>
                  <strong>Franchise Page Enquiry Form</strong> (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">/franchise</code>): Full Name, Target City / District, 10-digit WhatsApp Mobile Number, Partner Role, and preferred model format (Premium Model or Advance Model).
                </li>
                <li>
                  <strong>Franchise Guide Chatbot Popup</strong> (opened manually via the chat button): Enquiry category (Franchise, Job Seeker, Student/Parent, or Other), optional institute/school name, current student count, prior franchise discussions, launch timeline, approximate budget, Full Name, City, and 10-digit mobile number.
                </li>
              </ul>
              <p>
                Along with these submitted fields, our system attaches contextual metadata to help our onboarding team respond accurately: the entry-point form name, your active website language (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">en</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">hi</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">mr</code>, or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gu</code>), an anonymous visit session identifier, maximum scroll depth reached, list of sections viewed prior to submission, ad click ID and campaign information captured on landing (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gclid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gbraid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">wbraid</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_source</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_medium</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_campaign</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_term</code>, and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">utm_content</code> stored compactly in the enquiry <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">notes</code> field), and server timestamps.
              </p>
              <p>
                <strong>Admin Authentication Data:</strong> Authorized internal team members accessing the private Admin Dashboard authenticate via Google Sign-In (verified email address, account UID, and display name stored in an access-restricted <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">admins</code> directory). Regular website visitors are never required to create an account or log in.
              </p>
            </section>

            {/* Section 3 */}
            <section id="section-3" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">03</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Anonymous Analytics Data</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62] flex items-center gap-2">
                <Eye size={20} className="text-[#D4AF37] shrink-0" />
                Automated Usage & Behavioral Analytics
              </h2>
              <p>
                To understand how prospective partners read our proposal and improve usability, the website records anonymous session-level interaction data (after a brief delay to exclude instant automated bounces):
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Session Identifier:</strong> A randomly generated, visit-specific ID created in memory for the current page load (does not contain your name, email, or phone number).
                </li>
                <li>
                  <strong>Device & Display Profile:</strong> General device category (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">mobile</code> or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">desktop</code>), initial browser viewport width in pixels, and selected display language.
                </li>
                <li>
                  <strong>Sanitized Referrer Source:</strong> Only the hostname of the referring website (e.g., search engine or social platform) or <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">Direct</code>; full referring URL paths and query strings are stripped before storage.
                </li>
                <li>
                  <strong>Engagement & Scroll Metrics:</strong> Maximum scroll depth percentage (0%–100%), active time on page in seconds, which page sections were viewed (e.g., Academic Tracks, Solo vs. EduQuantum, Unit Economics & ROI, SIP Matrix, 2026 Toppers, Launch Roadmap, 11-City India Map, Partner Stories, Founder Profile, Faculty Team, Campus Gallery), and whether the session resulted in a form submission.
                </li>
                <li>
                  <strong>Interactive Actions:</strong> Non-personal click events such as downloading the Proposal PDF, choosing ROI calculator presets, toggling School SIP vs. Standalone Center tracks, expanding the 18-point comparison matrix, switching NEET/JEE topper tabs, tapping cities on the 11-city India map, switching languages, or clicking Call / WhatsApp inquiry buttons.
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section id="section-4" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">04</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Local Storage & Cookies</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Browser Local Storage & Third-Party Cookies
              </h2>
              <p>
                Our application directly sets lightweight entries in your browser&apos;s <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">sessionStorage</code>:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">preferredLang</code>: Saves your chosen language (English, Hindi, Marathi, or Gujarati) so the site opens in the same language on your next visit.
                </li>
                <li>
                  <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">modalShown2026</code> &amp; <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">eq_lead_submitted</code>: Records that the exit-intent popup has already been displayed or a lead has been submitted so popups do not interrupt you.
                </li>
                <li>
                  <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">eq_ad_attribution_v1</code> (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">sessionStorage</code>): Temporarily holds ad click IDs and UTM campaign parameters for the current browser tab visit (each capped at 200 characters) so they are preserved while navigating between pages and stored with an enquiry if you submit one.
                </li>
              </ul>
              <p>
                In addition, third-party measurement scripts loaded on this site (specifically Google Ads and Google Tag Manager described in Section 05) and Firebase services may place or read standard first- or third-party cookies and device identifiers according to their own policies. You can clear <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code> or disable cookies at any time through your browser settings, though disabling storage may reset your language preference.
              </p>
            </section>

            {/* Section 5 */}
            <section id="section-5" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">05</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Google Ads & GTM Tracking</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Advertising, Tag Management & Conversion Measurement
              </h2>
              <p>
                To evaluate and improve the performance of our franchise partner outreach campaigns, this website uses the following Google measurement technologies:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Google Ads Global Site Tag (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AW-17935729584</code>)</strong> and <strong>Google Tag Manager (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">GTM-T4NSZZD2</code>)</strong> loaded via <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">googletagmanager.com</code>.
                </li>
                <li>
                  <strong>Google Ads Conversion (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">AW-17935729584/N8wDCIW_oM8dELCHtuhC</code>) &amp; GA4 Lead Event (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">generate_lead</code>):</strong> Fired once per lead strictly <em>after</em> a franchise enquiry is saved successfully to our database. Non-franchise enquiries (such as job seeker, student/parent, or general queries) and plain WhatsApp button clicks do not trigger the Google Ads conversion event.
                </li>
                <li>
                  <strong>Interaction Events (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">G-ELNDDGV1CC</code>):</strong> Standard non-personal GA4 events track <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">whatsapp_click</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">call_click</code>, and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">proposal_download</code> actions.
                </li>
              </ul>
              <p>
                We do not send your name, phone number, or city inside URLs, Google Analytics events, or Google Ads conversion payloads (only the conversion label, nominal value, currency <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">INR</code>, and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">form_name</code> are transmitted). You may manage personalized advertising preferences via your Google Ad Settings or opt out using browser-level ad blockers.
              </p>
            </section>

            {/* Section 6 */}
            <section id="section-6" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">06</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>How We Use Your Data</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Purposes of Processing & No-Sale Commitment
              </h2>
              <p>We use the information collected solely for legitimate business and operational purposes:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Checking city/district territory exclusivity and eligibility for EduQuantum Kota centers or School Integrated Programs (SIP).</li>
                <li>Sharing the requested 2027–28 Proposal PDF, Advance vs. Premium model comparisons, and city-specific fee structure privately upon request.</li>
                <li>Following up on submitted partner enquiries via WhatsApp or phone call and maintaining internal lead status/follow-up notes within our authorized CRM dashboard.</li>
                <li>Understanding which sections, academic tracks, and languages are most helpful to visitors so we can improve website clarity, mobile responsiveness, and user experience.</li>
                <li>Measuring digital advertising performance and preventing spam or invalid submissions.</li>
                <li>Complying with applicable Indian legal, regulatory, or dispute-resolution obligations.</li>
              </ul>
              <p className="font-semibold text-[#002D62] bg-amber-50/70 border border-[#D4AF37]/40 rounded-xl px-4 py-3">
                We do <strong>not</strong> sell, rent, lease, or trade your personal contact details to third-party marketers or data brokers.
              </p>
            </section>

            {/* Section 7 */}
            <section id="section-7" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">07</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Third-Party Services & Links</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62] flex items-center gap-2">
                <Globe size={20} className="text-[#D4AF37] shrink-0" />
                Third-Party Processors, Communications & External Links
              </h2>
              <p>
                Certain features on this website rely on trusted third-party infrastructure or link directly to external platforms governed by their own privacy policies:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Google Firebase (Cloud Firestore & Authentication):</strong> Hosts our lead enquiry records, anonymous session analytics, and administrator Google Sign-In verification.
                </li>
                <li>
                  <strong>WhatsApp (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">wa.me</code>):</strong> When you submit an enquiry or click a WhatsApp button, your device opens WhatsApp with a pre-filled message containing your entered details. Messages sent over WhatsApp are subject to WhatsApp&apos;s Privacy Policy and Terms of Service.
                </li>
                <li>
                  <strong>Direct Phone Calls (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">tel:</code>):</strong> Clicking a Call Now button opens your device&apos;s native phone dialer to place a standard voice call over your telecom carrier.
                </li>
                <li>
                  <strong>External Links in Our Footer:</strong> Links to {SHOW_OFFICIAL_WEBSITE_LINK ? <>our main website (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">eduquantumkota.com</code>), </> : null}Google Business Profile, Google Play Store E-Learning Mobile App (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">co.april2019.qtm</code>), and Instagram (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">@quantum_kota</code>). We are not responsible for the independent privacy practices of external websites or apps once you leave this page.
                </li>
                <li>
                  <strong>Static Assets & CDNs:</strong> Fonts are served via Google Fonts, styling utilities via Tailwind CSS CDN, subtle visual textures, and selected brand/faculty/campus images via Google-hosted media links (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">lh3.googleusercontent.com</code>), which may log standard HTTP request metadata (such as IP address and browser user-agent) as part of normal web delivery. The 2027–28 Franchise Proposal PDF is served directly from our site as a client download.
                </li>
              </ul>
            </section>

            {/* Section 8 */}
            <section id="section-8" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">08</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Storage, Security & Access</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62] flex items-center gap-2">
                <Lock size={20} className="text-[#D4AF37] shrink-0" />
                Data Security & Administrative Safeguards
              </h2>
              <p>
                We apply technical and organizational safeguards designed to protect submitted data from unauthorized access, disclosure, or misuse:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Encrypted Transmission:</strong> All communication between your browser, Google Firebase, and Google Tag services occurs over encrypted HTTPS connections.
                </li>
                <li>
                  <strong>Strict Database Access Control:</strong> Our Firestore security rules validate incoming form submissions (format, field limits, and status) and restrict <em>read, update, export, and delete</em> access for all enquiry leads (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">leads</code>) and visitor analytics (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">visitor_sessions</code>) strictly to verified, allowlisted administrator accounts authenticated via Google Sign-In.
                </li>
                <li>
                  <strong>Data Minimization & Sanitization:</strong> Anonymous session analytics do not store names, phone numbers, exact GPS coordinates, or full referrer query strings.
                </li>
              </ul>
              <p>
                While we take reasonable precautions consistent with industry standards, no online transmission or cloud storage system can be guaranteed 100% immune to all risks.
              </p>
            </section>

            {/* Section 9 */}
            <section id="section-9" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">09</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>ROI Calculator & Estimates</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Client-Side Interactive Calculator & Financial Notice
              </h2>
              <p>
                The interactive Profit Estimator / ROI Calculator on our website performs all calculations locally inside your browser using assumed parameters (student count, average annual fee, 15% annual royalty, delivery allocation, and illustrative fixed costs). Moving the sliders does <strong>not</strong> transmit those numbers to our database. Preset button selections may be logged anonymously as aggregate interaction events, and exact student/fee inputs are only shared if you deliberately click &ldquo;Get Detailed Financial Sheet&rdquo; to send a pre-filled WhatsApp message.
              </p>
              <p>
                All unit economics values, estimated payback periods, and sample calculator outputs displayed across this website are illustrative estimates based on stated assumptions and do not constitute an income or profit guarantee. Commercial terms are governed strictly by the executed franchise agreement.
              </p>
            </section>

            {/* Section 10 */}
            <section id="section-10" className="scroll-mt-24 space-y-3 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">10</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Retention, Minors & Rights</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Data Retention, Children&apos;s Privacy & Your Rights
              </h2>
              <p>
                <strong>Retention Period:</strong> We retain submitted partner enquiry records only for as long as reasonably necessary to respond to your request, evaluate territory allocation, manage ongoing partnership discussions, or fulfill legal/audit requirements. Anonymous session analytics are retained in aggregated/internal form to improve website performance.
              </p>
              <p>
                <strong>Children&apos;s Privacy:</strong> This franchise recruitment website is strictly intended for adults (18 years and older), such as school owners, educators, coaching operators, and business investors. We do not knowingly solicit or collect personal contact information from minors under 18 through this portal. If you believe a minor has submitted contact details here, please email us immediately so we can promptly remove the record.
              </p>
              <p>
                <strong>Your Privacy Rights (India DPDP Act, 2023):</strong> Subject to applicable law, you have the right to:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Request confirmation of whether we hold personal information submitted by you and request a summary of that information.</li>
                <li>Request correction, completion, or updating of inaccurate enquiry details (such as name, city, or phone number).</li>
                <li>Withdraw your consent to further follow-up communications at any time.</li>
                <li>Request permanent deletion of your submitted enquiry record from our lead database.</li>
              </ul>
              <p>
                To exercise any of these rights, send an email to{' '}
                <a
                  href={`mailto:${PRIVACY_EMAIL}?subject=Data%20Rights%20Request%20-%20EduQuantum%20Kota`}
                  className="font-bold text-[#002D62] underline decoration-[#D4AF37] underline-offset-4 hover:text-[#D4AF37]"
                >
                  {PRIVACY_EMAIL}
                </a>{' '}
                with the name, city, and mobile number you used on the enquiry form so we can verify and locate your record securely.
              </p>
            </section>

            {/* Section 11 */}
            <section id="section-11" className="scroll-mt-24 space-y-4 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-2.5 text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                <span className="tabular-nums">11</span>
                <span className="h-px w-6 bg-[#D4AF37]" aria-hidden="true" />
                <span>Grievance Contact & Law</span>
              </div>
              <h2 className="text-2xl font-brand font-black text-[#002D62]">
                Policy Updates, Grievance Contact & Governing Law
              </h2>
              <p>
                We may update this Privacy Policy periodically to reflect operational improvements, regulatory updates, or changes in third-party services. Any revisions will be posted on this page with an updated &ldquo;Last Updated&rdquo; date at the top.
              </p>
              <p>
                This Privacy Policy is governed by and construed in accordance with the laws of <strong>India</strong>, including the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023. Any disputes relating to this policy shall be subject to the exclusive jurisdiction of the competent courts in <strong>Kota, Rajasthan</strong>.
              </p>

              {/* Dedicated Email-Only Grievance Card */}
              <div className="mt-4 bg-[#002D62] text-white rounded-2xl p-6 sm:p-8 border border-[#002D62] space-y-4">
                <div className="text-xs font-black uppercase tracking-widest text-[#D4AF37]">
                  Privacy & Grievance Redressal Desk
                </div>
                <p className="text-sm font-bold text-white">{LEGAL_ENTITY_NAME}</p>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#D4AF37] mt-0.5 shrink-0" />
                    <span>
                      Registered & Corporate Office: District Centre - Jawahar Nagar, Kota (Rajasthan) - 324005, India
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Mail size={16} className="text-[#D4AF37] shrink-0" />
                    <a
                      href={`mailto:${PRIVACY_EMAIL}?subject=Privacy%20Policy%20Inquiry%20-%20EduQuantum%20Kota`}
                      className="text-[#D4AF37] font-bold hover:underline break-all"
                    >
                      {PRIVACY_EMAIL}
                    </a>
                  </div>
                </div>
                <p className="text-[11px] text-slate-300 pt-2 border-t border-white/10">
                  For fastest processing of access, correction, or deletion requests, please email us with the subject line &ldquo;Privacy / Data Request&rdquo; and allow reasonable verification time.
                </p>
              </div>
            </section>
          </article>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-10 border-t border-white/10">
        <div className="container mx-auto px-4 max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 text-center sm:text-left">
            © 2026 {LEGAL_ENTITY_NAME}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-5 font-bold">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="text-slate-300 hover:text-[#D4AF37] transition-colors"
            >
              Home
            </a>
            <a
              href="/franchise"
              onClick={(e) => {
                e.preventDefault();
                onOpenFranchise();
              }}
              className="text-slate-300 hover:text-[#D4AF37] transition-colors"
            >
              Franchise Models & FAQ
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

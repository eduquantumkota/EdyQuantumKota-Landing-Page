import React, { useState } from 'react';
import { Award, ArrowRight, ChevronDown, ChevronUp, Building2 } from 'lucide-react';
import {
  NEET_TOPPERS,
  JEE_TOPPERS,
  SCREENING_STEPS,
  LAUNCH_ROADMAP
} from '../constants/franchiseData';
import { IndiaNetworkMap } from './IndiaNetworkMap';
import partnerReceptionImg from '../assets/images/partner_reception_clean_1797582558292.webp';
import { analyticsTracker } from '../lib/analyticsTracker';
import { LeadGateContext, LeadGateExtraMeta } from '../utils/gateTypes';

interface ToppersAndRoadmapSectionProps {
  onOpenGate: (context: LeadGateContext, extraMeta?: LeadGateExtraMeta) => void;
}

export const ToppersAndRoadmapSection: React.FC<ToppersAndRoadmapSectionProps> = ({
  onOpenGate
}) => {
  const [resultTab, setResultTab] = useState<'neet' | 'jee'>('neet');
  const [showAllResults, setShowAllResults] = useState(false);

  const activeResults = resultTab === 'neet' ? NEET_TOPPERS : JEE_TOPPERS;
  const visibleResults = showAllResults ? activeResults : activeResults.slice(0, 6);

  return (
    <>
      {/* 2026 Verified Results / Toppers Spotlight (PDF Page 6) */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200" id="results">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                Verified Academic Outcomes · 2026 Achievers
              </p>
              <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62]">
                Creating Toppers in NEET-UG & IIT-JEE
              </h2>
            </div>

            <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start md:self-auto max-w-full">
              <button
                onClick={() => {
                  setResultTab('neet');
                  setShowAllResults(false);
                  analyticsTracker.trackAction('Viewed NEET-UG Toppers');
                }}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-black transition-colors whitespace-nowrap ${
                  resultTab === 'neet'
                    ? 'bg-[#002D62] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#002D62]'
                }`}
              >
                NEET-UG Toppers
              </button>
              <button
                onClick={() => {
                  setResultTab('jee');
                  setShowAllResults(false);
                  analyticsTracker.trackAction('Viewed JEE Achievers');
                }}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-[11px] sm:text-xs font-black transition-colors whitespace-nowrap ${
                  resultTab === 'jee'
                    ? 'bg-[#002D62] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#002D62]'
                }`}
              >
                JEE (Main + Adv) Achievers
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {visibleResults.map((student) => (
              <div
                key={`${student.name}-${student.achievement}`}
                className={`p-4 sm:p-5 rounded-2xl border transition-colors ${
                  student.category === 'rank'
                    ? 'bg-[#002D62] text-white border-[#002D62]'
                    : 'bg-slate-50 text-[#002D62] border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Award
                    size={18}
                    className={student.category === 'rank' ? 'text-[#D4AF37]' : 'text-[#002D62]'}
                  />
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      student.category === 'rank' ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {student.category === 'rank' ? 'Top Rank' : '2026 Achiever'}
                  </span>
                </div>
                <div
                  className={`text-xl font-black tabular-nums mb-1 ${
                    student.category === 'rank' ? 'text-[#D4AF37]' : 'text-[#002D62]'
                  }`}
                >
                  {student.achievement}
                </div>
                <div className="text-sm font-bold truncate">{student.name}</div>
                {student.appNo && (
                  <div className="text-[11px] text-slate-400 mt-1 tabular-nums">
                    App. {student.appNo}
                  </div>
                )}
              </div>
            ))}
          </div>

          {activeResults.length > 6 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllResults((prev) => !prev)}
                className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#002D62] font-black text-xs inline-flex items-center gap-2 transition-colors"
              >
                {showAllResults ? (
                  <>
                    Show Top 6 Spotlight <ChevronUp size={15} />
                  </>
                ) : (
                  <>
                    View All {activeResults.length} Verified 2026 Achievers <ChevronDown size={15} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Onboarding Screening & Visual 7-Step Launch Roadmap + Reception Blueprint (PDF Page 7) */}
      <section className="py-20 md:py-24 bg-slate-50 border-b border-slate-200" id="roadmap">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
              Steps to Become a Franchise Partner
            </p>
            <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
              Road Map for Starting Quantum In Your City
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              A structured onboarding and launch blueprint taking you from initial proposal review to grand inauguration.
            </p>
          </div>

          {/* 4-Step Partner Screening */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {SCREENING_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-black text-[#D4AF37] uppercase tracking-widest mb-2 tabular-nums">
                    Stage {item.step}
                  </div>
                  <h3 className="text-lg font-black text-[#002D62] mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reception Blueprint + 7-Step Launch Roadmap */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 items-center pb-8 mb-8 border-b border-slate-100">
              <div className="lg:col-span-6 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  <Building2 size={14} /> Turnkey Center Launch Blueprint
                </div>
                <h3 className="text-2xl md:text-3xl font-brand font-black text-[#002D62]">
                  7-Step City Launch Execution Timeline
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Our architecture guidelines transform your local premises into an authoritative EduQuantum Kota center featuring parent-counseling cabins, CBT testing bays, and branded reception.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenGate('screening')}
                    className="px-6 py-3.5 bg-[#002D62] text-white rounded-xl text-xs font-black hover:bg-blue-900 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                  >
                    Book Profile Screening <ArrowRight size={14} />
                  </button>
                </div>
              </div>
              <div className="lg:col-span-6">
                <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={partnerReceptionImg}
                    alt="EduQuantum Kota Partner Center Reception and Parent Counseling Cabin"
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {LAUNCH_ROADMAP.map((milestone) => (
                <div key={milestone.step} className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-[#002D62] text-[#D4AF37] flex items-center justify-center font-black text-xs shrink-0 tabular-nums">
                    {milestone.step}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-[#002D62] mb-1">{milestone.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11-City Pan-India Interactive Map Network Footprint (PDF Page 8) */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200" id="network">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2">
                Kota Head Office to Pan-India Presence
              </p>
              <h2 className="text-2xl md:text-4xl font-brand font-black text-[#002D62]">
                Our 11 Franchisee & Association Cities
              </h2>
            </div>
            <p className="text-xs md:text-sm font-semibold text-slate-500">
              Maharashtra · Telangana · Andhra Pradesh · Bihar
            </p>
          </div>

          <IndiaNetworkMap onOpenGate={onOpenGate} />
        </div>
      </section>
    </>
  );
};

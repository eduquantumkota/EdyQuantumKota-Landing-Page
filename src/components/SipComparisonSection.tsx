import React, { useState } from 'react';
import {
  Check,
  X,
  ArrowRight,
  ShieldCheck,
  Layers,
  Briefcase,
  School,
  Building2,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { SIP_MATRIX_ROWS, OPERATIONAL_UNITS, MatrixValue } from '../constants/franchiseData';
import schoolSeminarImg from '../assets/images/school_seminar_clean_1797582557366.webp';
import { analyticsTracker } from '../lib/analyticsTracker';
import { LeadGateContext, LeadGateExtraMeta } from '../utils/gateTypes';

interface SipComparisonSectionProps {
  onOpenGate: (context: LeadGateContext, extraMeta?: LeadGateExtraMeta) => void;
}

const renderMatrixCell = (val: MatrixValue) => {
  if (val === true) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
        <Check size={14} strokeWidth={3} />
      </span>
    );
  }
  if (val === false) {
    return (
      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-50 text-red-500">
        <X size={14} strokeWidth={3} />
      </span>
    );
  }
  return <span className="text-xs md:text-sm font-black text-[#002D62] tabular-nums">{val}</span>;
};

export const SipComparisonSection: React.FC<SipComparisonSectionProps> = ({ onOpenGate }) => {
  const [mobileModel, setMobileModel] = useState<'premium' | 'advance'>('premium');
  const [partnerTrack, setPartnerTrack] = useState<'school' | 'center'>('school');
  const [showFullMatrix, setShowFullMatrix] = useState(false);

  const visibleRows = showFullMatrix
    ? SIP_MATRIX_ROWS
    : SIP_MATRIX_ROWS.filter((r) => r.isHighlight);

  return (
    <section className="py-20 md:py-24 bg-slate-50 border-y border-slate-200" id="models">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
            Flexible Association Formats · Session 2027–28
          </p>
          <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
            Choose Your Center Track & Support Model
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Whether integrating JEE/NEET inside an existing school or launching a standalone coaching study center, both models run on our Advance and Premium tiers.
          </p>
        </div>

        {/* 2-Track Partner Clarity Selector */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 mb-12 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => {
                setPartnerTrack('school');
                analyticsTracker.trackAction('Track Selected: School SIP');
              }}
              className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                partnerTrack === 'school'
                  ? 'bg-[#002D62] text-white border-[#002D62] shadow-md'
                  : 'bg-slate-50 text-[#002D62] border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <div
                className={`p-3 rounded-xl shrink-0 ${
                  partnerTrack === 'school' ? 'bg-white/10 text-[#D4AF37]' : 'bg-white text-[#002D62]'
                }`}
              >
                <School size={22} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                  Track A · School Integrated Program (SIP)
                </div>
                <div className="text-base md:text-lg font-black mt-0.5">
                  For Schools & Junior Colleges
                </div>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    partnerTrack === 'school' ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  Integrate Kota JEE/NEET/Foundation classes directly inside your school timetable so students don’t leave for external coaching.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setPartnerTrack('center');
                analyticsTracker.trackAction('Track Selected: Standalone Center');
              }}
              className={`p-5 rounded-2xl border text-left transition-all flex items-start gap-4 ${
                partnerTrack === 'center'
                  ? 'bg-[#002D62] text-white border-[#002D62] shadow-md'
                  : 'bg-slate-50 text-[#002D62] border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <div
                className={`p-3 rounded-xl shrink-0 ${
                  partnerTrack === 'center' ? 'bg-white/10 text-[#D4AF37]' : 'bg-white text-[#002D62]'
                }`}
              >
                <Building2 size={22} />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
                  Track B · Standalone City Franchise Center
                </div>
                <div className="text-base md:text-lg font-black mt-0.5">
                  For Coaching Owners, Teachers & Investors
                </div>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    partnerTrack === 'center' ? 'text-slate-200' : 'text-slate-500'
                  }`}
                >
                  Launch a dedicated EduQuantum Kota brand hub in your city with 100 initial digital leads, faculty hiring, and full branding.
                </p>
              </div>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <span className="font-semibold">
              {partnerTrack === 'school'
                ? 'Recommended for Schools: Premium SIP includes 6 in-school Career Seminars & full E-Learning App sync.'
                : 'Recommended for Standalone Centers: Premium Model includes Emergency Faculty Backup, Manager onboarding & 100 HQ digital leads.'}
            </span>
            <button
              type="button"
              onClick={() =>
                onOpenGate('blueprint', {
                  trackLabel:
                    partnerTrack === 'school'
                      ? 'School Integrated Program (SIP)'
                      : 'Standalone City Franchise Center',
                })
              }
              className="text-[#002D62] font-black inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
            >
              Get Track-Specific Blueprint <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Mobile Segmented Switcher */}
        <div className="flex md:hidden justify-center mb-6">
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-xl shadow-sm">
            <button
              onClick={() => setMobileModel('premium')}
              className={`px-5 py-2.5 rounded-lg text-xs font-black transition-colors whitespace-nowrap ${
                mobileModel === 'premium' ? 'bg-[#002D62] text-white' : 'text-slate-600'
              }`}
            >
              Premium Model
            </button>
            <button
              onClick={() => setMobileModel('advance')}
              className={`px-5 py-2.5 rounded-lg text-xs font-black transition-colors whitespace-nowrap ${
                mobileModel === 'advance' ? 'bg-[#002D62] text-white' : 'text-slate-600'
              }`}
            >
              Advance Model
            </button>
          </div>
        </div>

        {/* Digestible 6-Highlight / Expandable 18-Row Comparison Matrix */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-14">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs font-black uppercase tracking-wider text-[#002D62]">
              {showFullMatrix
                ? 'Complete 18-Point Facilities Comparison'
                : 'Key Differences at a Glance (6 Core Differentiators)'}
            </div>
            <button
              type="button"
              onClick={() => {
                setShowFullMatrix((prev) => {
                  const next = !prev;
                  if (next) analyticsTracker.trackAction('Expanded 18-Point SIP Matrix');
                  return next;
                });
              }}
              className="inline-flex items-center gap-1.5 text-xs font-black text-[#002D62] hover:text-[#D4AF37] transition-colors self-start sm:self-center"
            >
              {showFullMatrix ? (
                <>
                  Show Key Highlights Only <ChevronUp size={15} />
                </>
              ) : (
                <>
                  View All 18 Facilities Checklist <ChevronDown size={15} />
                </>
              )}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002D62] text-white">
                  <th className="py-4 px-4 sm:py-5 sm:px-6 text-xs md:text-sm font-black uppercase tracking-wider">
                    Facilities at Study Centre
                  </th>
                  <th
                    className={`py-4 px-4 sm:py-5 sm:px-6 text-center text-xs md:text-sm font-black uppercase tracking-wider bg-[#D4AF37] text-[#002D62] ${
                      mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Premium Model
                  </th>
                  <th
                    className={`py-4 px-4 sm:py-5 sm:px-6 text-center text-xs md:text-sm font-black uppercase tracking-wider ${
                      mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Advance Model
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {visibleRows.map((row, idx) => (
                  <tr key={row.facility} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="py-3.5 px-4 sm:px-6 font-bold text-[#002D62]">{row.facility}</td>
                    <td
                      className={`py-3.5 px-4 sm:px-6 text-center bg-amber-50/30 ${
                        mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderMatrixCell(row.premium)}
                    </td>
                    <td
                      className={`py-3.5 px-4 sm:px-6 text-center ${
                        mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderMatrixCell(row.advance)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="hidden md:table-footer-group">
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td className="py-5 px-6 text-xs text-slate-500 font-semibold">
                    *Faculty Replacement in Advance Model subject to standard terms.
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button
                      type="button"
                      onClick={() => onOpenGate('premium_model')}
                      className="px-6 py-3 bg-[#002D62] text-white rounded-xl text-xs font-black hover:bg-blue-900 transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      Inquire Premium <ArrowRight size={14} />
                    </button>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <button
                      type="button"
                      onClick={() => onOpenGate('advance_model')}
                      className="px-6 py-3 bg-white border border-slate-300 text-[#002D62] rounded-xl text-xs font-black hover:border-[#002D62] transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      Inquire Advance <ArrowRight size={14} />
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Mobile Matrix Action Footer (No Horizontal Overflow) */}
          <div className="md:hidden p-4 bg-slate-50 border-t border-slate-200 space-y-3">
            <button
              type="button"
              onClick={() =>
                onOpenGate(mobileModel === 'premium' ? 'premium_model' : 'advance_model')
              }
              className="w-full py-3.5 bg-[#002D62] text-white rounded-xl text-xs font-black hover:bg-blue-900 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Inquire {mobileModel === 'premium' ? 'Premium' : 'Advance'} Model <ArrowRight size={14} />
            </button>
            <p className="text-[11px] text-slate-500 font-semibold text-center">
              *Faculty Replacement in Advance Model subject to standard terms.
            </p>
          </div>
        </div>

        {/* Capital Investment & Transparent Royalty Terms (PDF Page 4) */}
        <div className="bg-[#002D62] text-white rounded-3xl p-6 sm:p-8 md:p-12 mb-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} /> Franchise Partner Capital & Royalty Structure
            </div>
            <h3 className="text-2xl md:text-3xl font-brand font-black">
              Clear Investment Framework — Clear fee structure shared on request
            </h3>
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
                <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                  01. Initial Capital
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Association fee and center setup cost tailored to city tier & model choice.
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
                <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                  02. Fixed Operational
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Local staff salary, electricity, facility rent, and study material distribution.
                </p>
              </div>
              <div className="bg-white/10 rounded-2xl p-5 border border-white/10">
                <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                  03. Annual Royalty
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  A transparent <span className="font-black text-white">15% annual royalty</span> on total center revenue.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 flex flex-col justify-center lg:items-end gap-3">
            <button
              type="button"
              onClick={() => onOpenGate('fee_structure')}
              className="w-full lg:w-auto px-8 py-4 bg-[#D4AF37] text-[#002D62] rounded-xl font-black text-sm hover:bg-amber-400 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              Request City Fee Structure <ArrowRight size={16} />
            </button>
            <span className="text-xs text-slate-300 text-center lg:text-right">
              Exact Association Fee shared privately after territory check.
            </span>
          </div>
        </div>

        {/* 7-Unit Premium Model Operational Architecture + School Seminar Visual */}
        <div>
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10 bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] flex items-center gap-2">
                <Layers size={14} /> Premium Model Operational Architecture
              </p>
              <h3 className="text-2xl md:text-4xl font-brand font-black text-[#002D62]">
                7-Unit Comprehensive Launch & Admissions Engine
              </h3>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                From conducting 6 in-person school career seminars and deploying our manager for 10 launch days, to hiring telecallers, counsellors, and Kota faculty—our HQ team handles full execution.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={schoolSeminarImg}
                  alt="EduQuantum Kota School Career Seminar and Admission Launch Event"
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {OPERATIONAL_UNITS.map((unit, idx) => (
              <div
                key={unit.id}
                className={`p-5 sm:p-7 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between ${
                  idx === OPERATIONAL_UNITS.length - 1 ? 'md:col-span-2 lg:col-span-3 bg-[#002D62] text-white border-[#002D62]' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-xs font-black uppercase tracking-wider ${
                        idx === OPERATIONAL_UNITS.length - 1 ? 'text-[#D4AF37]' : 'text-[#002D62]'
                      }`}
                    >
                      0{idx + 1}. {unit.title}
                    </span>
                    <Briefcase
                      size={16}
                      className={idx === OPERATIONAL_UNITS.length - 1 ? 'text-[#D4AF37]' : 'text-slate-400'}
                    />
                  </div>
                  <ul
                    className={`gap-3 ${
                      idx === OPERATIONAL_UNITS.length - 1
                        ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4'
                        : 'space-y-2.5'
                    }`}
                  >
                    {unit.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-start gap-2.5 text-sm font-medium ${
                          idx === OPERATIONAL_UNITS.length - 1 ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        <Check
                          size={15}
                          className={`mt-0.5 shrink-0 ${
                            idx === OPERATIONAL_UNITS.length - 1 ? 'text-[#D4AF37]' : 'text-[#002D62]'
                          }`}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

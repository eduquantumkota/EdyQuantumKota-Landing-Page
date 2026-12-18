import React, { useState } from 'react';
import { Check, X, ArrowRight, ShieldCheck, Layers, Briefcase } from 'lucide-react';
import { SIP_MATRIX_ROWS, OPERATIONAL_UNITS, MatrixValue } from '../constants/franchiseData';

interface SipComparisonSectionProps {
  onSelectModel: (modelName: string) => void;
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

export const SipComparisonSection: React.FC<SipComparisonSectionProps> = ({ onSelectModel }) => {
  const [mobileModel, setMobileModel] = useState<'premium' | 'advance'>('premium');

  return (
    <section className="py-20 md:py-24 bg-slate-50 border-y border-slate-200" id="models">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-3">
            Quantum School Integrated Program (SIP) Consideration
          </p>
          <h2 className="text-3xl md:text-5xl font-brand font-black text-[#002D62] mb-4">
            Franchise Model Details: Premium vs. Advance
          </h2>
          <p className="text-slate-600 text-sm md:text-base">
            Compare every facility provided at your study centre—from Kota-standard faculty and study kits to your first 100 digital leads.
          </p>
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

        {/* 18-Row SIP Comparison Table */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden mb-14">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#002D62] text-white">
                  <th className="py-5 px-6 text-xs md:text-sm font-black uppercase tracking-wider">
                    Facilities at Study Centre
                  </th>
                  <th
                    className={`py-5 px-6 text-center text-xs md:text-sm font-black uppercase tracking-wider bg-[#D4AF37] text-[#002D62] ${
                      mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Premium Model (Full Stack)
                  </th>
                  <th
                    className={`py-5 px-6 text-center text-xs md:text-sm font-black uppercase tracking-wider ${
                      mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    Advance Model
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {SIP_MATRIX_ROWS.map((row, idx) => (
                  <tr key={row.facility} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}>
                    <td className="py-3.5 px-6 font-bold text-[#002D62]">{row.facility}</td>
                    <td
                      className={`py-3.5 px-6 text-center bg-amber-50/30 ${
                        mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderMatrixCell(row.premium)}
                    </td>
                    <td
                      className={`py-3.5 px-6 text-center ${
                        mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                      }`}
                    >
                      {renderMatrixCell(row.advance)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td className="py-5 px-6 text-xs text-slate-500 font-semibold">
                    *Faculty Replacement in Advance Model subject to standard terms.
                  </td>
                  <td
                    className={`py-4 px-6 text-center ${
                      mobileModel === 'premium' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    <button
                      onClick={() => onSelectModel('Premium Model')}
                      className="px-6 py-3 bg-[#002D62] text-white rounded-xl text-xs font-black hover:bg-blue-900 transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      Inquire Premium <ArrowRight size={14} />
                    </button>
                  </td>
                  <td
                    className={`py-4 px-6 text-center ${
                      mobileModel === 'advance' ? 'table-cell' : 'hidden md:table-cell'
                    }`}
                  >
                    <button
                      onClick={() => onSelectModel('Advance Model')}
                      className="px-6 py-3 bg-white border border-slate-300 text-[#002D62] rounded-xl text-xs font-black hover:border-[#002D62] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      Inquire Advance <ArrowRight size={14} />
                    </button>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Capital Investment & Transparent Royalty Terms (PDF Page 4) */}
        <div className="bg-[#002D62] text-white rounded-3xl p-8 md:p-12 mb-16 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
              <ShieldCheck size={16} /> Franchise Partner Capital & Royalty Structure
            </div>
            <h3 className="text-2xl md:text-3xl font-brand font-black">
              Clear Investment Framework — Zero Hidden Charges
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
              onClick={() => onSelectModel('Association Fee & Setup Cost Breakdown')}
              className="w-full lg:w-auto px-8 py-4 bg-[#D4AF37] text-[#002D62] rounded-xl font-black text-sm hover:bg-amber-400 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Request City Fee Structure <ArrowRight size={16} />
            </button>
            <span className="text-xs text-slate-300 text-center lg:text-right">
              Exact Association Fee shared privately after territory check.
            </span>
          </div>
        </div>

        {/* 7-Unit Premium Model Operational Architecture (PDF Page 5) */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] mb-2 flex items-center gap-2">
                <Layers size={14} /> Premium Model Architecture
              </p>
              <h3 className="text-2xl md:text-4xl font-brand font-black text-[#002D62]">
                7-Unit Comprehensive Business & Operational Support
              </h3>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Complete end-to-end execution from Kota Head Office covering marketing, hiring, academics, tech, and printed modules.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPERATIONAL_UNITS.map((unit, idx) => (
              <div
                key={unit.id}
                className={`p-7 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between ${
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
                        ? 'grid grid-cols-2 md:grid-cols-4'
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

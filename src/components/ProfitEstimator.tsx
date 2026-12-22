import React, { useState, useMemo } from 'react';
import { TrendingUp, Users, Wallet, ArrowRight, BarChart3 } from 'lucide-react';
import { UNIT_ECONOMICS } from '../constants/franchiseData';
import { WHATSAPP_NUMBER } from '../constants/faculties';
import { analyticsTracker } from '../lib/analyticsTracker';
import { trackSimpleEvent, openWhatsAppDirect } from '../utils/whatsappConversion';

const SCENARIO_PRESETS = [
  { id: 'y1', label: 'Year 1 Launch', sub: '80 Students · ₹45k', students: 80, fee: 45000 },
  { id: 'base', label: 'Baseline Target', sub: '100 Students · ₹50k', students: 100, fee: 50000 },
  { id: 'y2', label: 'Year 2 Mature', sub: '220 Students · ₹55k', students: 220, fee: 55000 }
];

export const ProfitEstimator: React.FC = () => {
  const [students, setStudents] = useState(100);
  const [fee, setFee] = useState(50000);

  const individualItems = UNIT_ECONOMICS.filter((row) => !row.isTotal);
  const totalRow = UNIT_ECONOMICS.find((row) => row.isTotal);

  const stats = useMemo(() => {
    const grossRevenue = students * fee;
    const annualRoyalty = grossRevenue * 0.15; // 15% annual royalty per proposal terms
    const directDeliveryCost = grossRevenue * 0.35; // Faculty & study material (optimized via Kota system)
    const fixedOpsCost = 1500000; // Rent, support staff, utilities
    const netProfit = grossRevenue - annualRoyalty - directDeliveryCost - fixedOpsCost;
    const margin = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;

    return {
      grossRevenue: grossRevenue.toLocaleString('en-IN'),
      annualRoyalty: Math.round(annualRoyalty).toLocaleString('en-IN'),
      directCost: Math.round(directDeliveryCost).toLocaleString('en-IN'),
      fixedCost: fixedOpsCost.toLocaleString('en-IN'),
      netProfit: netProfit > 0 ? Math.round(netProfit).toLocaleString('en-IN') : '0',
      margin: netProfit > 0 ? margin.toFixed(1) : '0.0',
      isPositive: netProfit > 0
    };
  }, [students, fee]);

  return (
    <div className="space-y-10">
      {/* Visual Proportional Unit Economics Breakdown (PDF Page 3) */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-6 md:px-10 md:py-8 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/70">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1 flex items-center gap-1.5">
              <BarChart3 size={14} /> Financial Architecture & Unit Economics
            </p>
            <h3 className="text-2xl md:text-3xl font-brand font-black text-[#002D62]">
              {totalRow?.annualValue || '₹24.40 L – ₹33.00 Lakh'} Annual Value Created
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              Operational savings + technology & marketing efficiency you gain vs. running solo.
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-1">
              Estimated figures based on stated assumptions. Not an income guarantee.
            </p>
          </div>
          <div className="px-5 py-3 rounded-2xl bg-[#002D62] text-white text-xs font-bold shrink-0 self-start md:self-center">
            <div>
              Estimated Payback: <span className="text-[#D4AF37] font-black">12–18 Months</span>
            </div>
            <div className="text-[10px] font-medium text-slate-300 mt-0.5">
              Illustrative estimate, not a guarantee
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6 md:p-10 grid md:grid-cols-2 gap-4 sm:gap-6">
          {individualItems.map((row, idx) => {
            const fillPct = Math.min(100, Math.round((row.maxLakhs / 10.5) * 100));
            return (
              <div
                key={row.head}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col justify-between gap-2.5 sm:gap-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1 sm:gap-3">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      0{idx + 1} · {row.monthlyImpact}
                    </div>
                    <h4 className="text-sm sm:text-base font-black text-[#002D62] mt-0.5">{row.head}</h4>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="text-base md:text-lg font-black text-[#002D62] tabular-nums">
                      {row.annualValue}
                    </span>
                  </div>
                </div>

                {/* Proportional Visual Value Bar */}
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      idx % 2 === 1 ? 'bg-[#D4AF37]' : 'bg-[#002D62]'
                    }`}
                    style={{ width: `${fillPct}%` }}
                  />
                </div>

                <p className="text-xs font-medium text-slate-600">{row.driver}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive Center ROI Calculator */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="grid lg:grid-cols-2 items-stretch">
          {/* Controls */}
          <div className="p-5 sm:p-8 md:p-12 bg-slate-50 flex flex-col justify-center">
            <div className="mb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#002D62] flex items-center gap-2 mb-2">
                <TrendingUp size={15} className="text-[#D4AF37]" /> Interactive Center Projection
              </p>
              <h3 className="text-2xl md:text-3xl font-brand font-black text-[#002D62]">
                Estimate Your Annual Net Return
              </h3>
              <p className="text-slate-500 text-sm mt-2">
                Select a launch stage preset or adjust sliders to see exact P&L with our 15% annual royalty.
              </p>
            </div>

            {/* Scenario Presets */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mb-7">
              {SCENARIO_PRESETS.map((preset) => {
                const isActive = students === preset.students && fee === preset.fee;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setStudents(preset.students);
                      setFee(preset.fee);
                      analyticsTracker.trackAction(`ROI Preset: ${preset.label}`);
                    }}
                    className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-[#002D62] text-white border-[#002D62] shadow-sm'
                        : 'bg-white text-[#002D62] border-slate-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="text-[11px] sm:text-xs font-black leading-tight">{preset.label}</div>
                    <div
                      className={`text-[10px] font-semibold mt-1 tabular-nums leading-tight ${
                        isActive ? 'text-[#D4AF37]' : 'text-slate-500'
                      }`}
                    >
                      {preset.sub}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-7">
              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Users size={16} className="text-[#D4AF37]" />
                    Total Students Enrolled
                  </label>
                  <span className="text-2xl font-black text-[#002D62] tabular-nums">{students}</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="500"
                  step="10"
                  value={students}
                  onChange={(e) => setStudents(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
                <div className="flex justify-between text-xs font-semibold text-slate-400 tabular-nums">
                  <span>50 Students</span>
                  <span>100 Baseline</span>
                  <span>500 Students</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                    <Wallet size={16} className="text-[#D4AF37]" />
                    Avg. Annual Fee Per Student (₹)
                  </label>
                  <span className="text-2xl font-black text-[#002D62] tabular-nums">
                    ₹{fee.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  type="range"
                  min="25000"
                  max="120000"
                  step="5000"
                  value={fee}
                  onChange={(e) => setFee(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
                <div className="flex justify-between text-xs font-semibold text-slate-400 tabular-nums">
                  <span>₹25,000</span>
                  <span>₹1,20,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="p-6 sm:p-8 md:p-12 bg-[#002D62] text-white flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div>
                <div className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-1">
                  Projected Gross Annual Revenue
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-black text-white tabular-nums">
                  ₹{stats.grossRevenue}
                </div>
              </div>

              {/* Transparent P&L Line Breakdown */}
              <div className="rounded-2xl bg-white/10 border border-white/10 p-4 space-y-2 text-xs">
                <div className="flex justify-between gap-3 text-slate-200">
                  <span>Faculty & Material Allocation (35%)</span>
                  <span className="font-bold tabular-nums shrink-0">−₹{stats.directCost}</span>
                </div>
                <div className="flex justify-between gap-3 text-slate-200">
                  <span>Annual EduQuantum Royalty (15%)</span>
                  <span className="font-bold tabular-nums shrink-0">−₹{stats.annualRoyalty}</span>
                </div>
                <div className="flex justify-between gap-3 text-slate-200">
                  <span>Estimated Fixed Local Center Ops</span>
                  <span className="font-bold tabular-nums shrink-0">−₹{stats.fixedCost}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
                <div className="col-span-2 sm:col-span-1">
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    Net Partner Profit
                  </div>
                  <div className="text-2xl font-black text-[#D4AF37] tabular-nums">
                    ₹{stats.netProfit}
                  </div>
                </div>
                <div>
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    15% Royalty
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl font-black text-white tabular-nums">
                    ₹{stats.annualRoyalty}
                  </div>
                </div>
                <div>
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    Net Margin
                  </div>
                  <div className="text-lg sm:text-xl md:text-2xl font-black text-white tabular-nums">
                    {stats.margin}%
                  </div>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-slate-300 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5">
                This is a sample calculation with assumed numbers. Association fee, setup cost and local expenses are not included unless you enter them. Not an income guarantee.
              </p>

              <div className="pt-1">
                <button
                  onClick={() => {
                    analyticsTracker.trackAction(`ROI Sheet Request (${students} Std)`);
                    trackSimpleEvent('whatsapp_click');
                    openWhatsAppDirect(
                      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hi G.G. Sir, I projected ROI for ${students} students at ₹${fee.toLocaleString('en-IN')} avg fee. Please share the detailed 2027-28 Business Plan & Association Fee.`
                      )}`
                    );
                  }}
                  className="w-full py-4 bg-[#D4AF37] text-[#002D62] rounded-xl font-black shadow-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-2.5 group whitespace-nowrap"
                >
                  Get Detailed Financial Sheet <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

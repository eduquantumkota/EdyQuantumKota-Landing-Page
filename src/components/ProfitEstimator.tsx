import React, { useState, useMemo } from 'react';
import { TrendingUp, Users, Wallet, ArrowRight } from 'lucide-react';
import { UNIT_ECONOMICS } from '../constants/franchiseData';

export const ProfitEstimator: React.FC = () => {
  const [students, setStudents] = useState(100);
  const [fee, setFee] = useState(50000);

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
      netProfit: netProfit > 0 ? Math.round(netProfit).toLocaleString('en-IN') : '0',
      margin: netProfit > 0 ? margin.toFixed(1) : '0.0',
      isPositive: netProfit > 0
    };
  }, [students, fee]);

  return (
    <div className="space-y-10">
      {/* Financial Architecture & Unit Economics Table from PDF Page 3 */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-6 md:px-10 md:py-8 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/60">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] mb-1">
              Financial Architecture & Unit Economics
            </p>
            <h3 className="text-2xl md:text-3xl font-brand font-black text-[#002D62]">
              ₹24.40 Lakh – ₹33.00 Lakh Annual Value Created
            </h3>
          </div>
          <div className="text-xs font-semibold text-slate-600">
            Target Payback Period: <span className="text-[#002D62] font-black">12–18 Months</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#002D62] text-white text-xs uppercase tracking-wider">
                <th className="py-4 px-6 font-bold">Benefit Head</th>
                <th className="py-4 px-6 font-bold">Monthly Value / Impact</th>
                <th className="py-4 px-6 font-bold">Annual Value Created</th>
                <th className="py-4 px-6 font-bold">Strategic Driver</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {UNIT_ECONOMICS.map((row) => (
                <tr
                  key={row.head}
                  className={
                    row.isTotal
                      ? 'bg-[#D4AF37]/15 font-black text-[#002D62]'
                      : 'hover:bg-slate-50/80 text-slate-700'
                  }
                >
                  <td className="py-4 px-6 font-bold text-[#002D62]">{row.head}</td>
                  <td className="py-4 px-6 tabular-nums font-medium">{row.monthlyImpact}</td>
                  <td className="py-4 px-6 tabular-nums font-black text-[#002D62]">{row.annualValue}</td>
                  <td className="py-4 px-6 text-slate-600">{row.driver}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Center ROI Calculator */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="grid lg:grid-cols-2 items-stretch">
          {/* Controls */}
          <div className="p-8 md:p-12 bg-slate-50 flex flex-col justify-center">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#002D62] flex items-center gap-2 mb-2">
                <TrendingUp size={15} className="text-[#D4AF37]" /> Interactive Center Projection
              </p>
              <h3 className="text-2xl md:text-3xl font-brand font-black text-[#002D62]">
                Estimate Your Annual Net Return
              </h3>
              <p className="text-slate-500 text-sm mt-2">
                Includes EduQuantum’s centralized faculty savings and transparent 15% annual revenue royalty.
              </p>
            </div>

            <div className="space-y-8">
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
          <div className="p-8 md:p-12 bg-[#002D62] text-white flex flex-col justify-center relative overflow-hidden">
            <div className="relative z-10 space-y-6">
              <div>
                <div className="text-slate-300 text-xs font-bold uppercase tracking-wider mb-1">
                  Projected Gross Annual Revenue
                </div>
                <div className="text-4xl md:text-5xl font-black text-white tabular-nums">
                  ₹{stats.grossRevenue}
                </div>
              </div>

              <div className="h-px bg-white/15 w-full" />

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    Net Partner Profit
                  </div>
                  <div className="text-xl md:text-2xl font-black text-[#D4AF37] tabular-nums">
                    ₹{stats.netProfit}
                  </div>
                </div>
                <div>
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    15% Royalty
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tabular-nums">
                    ₹{stats.annualRoyalty}
                  </div>
                </div>
                <div>
                  <div className="text-slate-300 text-[11px] font-bold uppercase tracking-wider mb-1">
                    Net Margin
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white tabular-nums">
                    {stats.margin}%
                  </div>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={() =>
                    window.open(
                      `https://wa.me/919351099947?text=${encodeURIComponent(
                        `Hi G.G. Sir, I projected ROI for ${students} students at ₹${fee.toLocaleString('en-IN')} avg fee. Please share the detailed 2026-27 Business Plan & Association Fee.`
                      )}`,
                      '_blank'
                    )
                  }
                  className="w-full py-4 bg-[#D4AF37] text-[#002D62] rounded-xl font-black shadow-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-2.5 group whitespace-nowrap"
                >
                  Get Detailed Financial Sheet <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-center text-[11px] text-slate-300/80 mt-3">
                  *Includes ₹15L estimated annual fixed center expenses, 35% faculty/material allocation, and 15% company royalty.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

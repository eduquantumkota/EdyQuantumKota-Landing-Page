import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { LeadGateContext } from '../utils/gateTypes';
import { getServiceShowcase } from '../constants/serviceShowcase';

interface ModelSummaryCardsProps {
  lang: string;
  onOpenGate: (context: LeadGateContext) => void;
  showPageLink?: boolean;
  onOpenFranchisePage?: () => void;
}

export const ModelSummaryCards: React.FC<ModelSummaryCardsProps> = ({
  lang,
  onOpenGate,
  showPageLink = false,
  onOpenFranchisePage,
}) => {
  const s = getServiceShowcase(lang);

  return (
    <div className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        {s.models.map((model) => {
          const isPremium = Boolean(model.recommended);
          return (
            <div
              key={model.key}
              className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-colors ${
                isPremium
                  ? 'bg-[#002D62] text-white border border-[#002D62]'
                  : 'bg-white text-slate-900 border border-slate-200'
              }`}
            >
              <div>
                <p
                  className={`text-xs font-semibold tracking-wide mb-2 ${
                    isPremium ? 'text-[#D4AF37]' : 'text-slate-500'
                  }`}
                >
                  {model.kicker}
                </p>
                <h3
                  className={`text-2xl sm:text-3xl font-brand font-black mb-2.5 ${
                    isPremium ? 'text-white' : 'text-[#002D62]'
                  }`}
                >
                  {model.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed pb-6 mb-6 border-b ${
                    isPremium
                      ? 'text-slate-200 border-white/15'
                      : 'text-slate-600 border-slate-200'
                  }`}
                >
                  {model.subtitle}
                </p>

                <ul className="space-y-3.5 mb-8">
                  {model.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm leading-snug">
                      <Check
                        size={16}
                        strokeWidth={2.5}
                        className={`shrink-0 mt-0.5 ${
                          isPremium ? 'text-[#D4AF37]' : 'text-emerald-600'
                        }`}
                      />
                      <span className={isPremium ? 'text-slate-100' : 'text-slate-700'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenGate(isPremium ? 'premium_model' : 'advance_model')
                }
                className={`w-full py-3.5 px-6 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isPremium
                    ? 'bg-[#D4AF37] hover:bg-amber-400 text-[#002D62]'
                    : 'bg-[#002D62] hover:bg-blue-900 text-white'
                }`}
              >
                <span>{model.cta}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate-600">
        <p className="text-center sm:text-left leading-relaxed">{s.models_royalty_note}</p>
        {showPageLink && onOpenFranchisePage && (
          <a
            href="/franchise"
            onClick={(e) => {
              e.preventDefault();
              onOpenFranchisePage();
            }}
            className="inline-flex items-center gap-1.5 font-bold text-[#002D62] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 underline underline-offset-4"
          >
            {s.models_page_link} <ArrowRight size={14} />
          </a>
        )}
      </div>
    </div>
  );
};

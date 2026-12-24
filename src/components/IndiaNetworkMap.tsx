import React, { useState } from 'react';
import { MapPin, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';
import { NETWORK_CITIES } from '../constants/franchiseData';
import {
  INDIA_CITY_COORDS,
  INDIA_COUNTRY_OUTLINE_PATH,
  INDIA_STATE_PATHS,
  KOTA_HQ_COORDS,
} from '../constants/indiaMapData';
import { analyticsTracker } from '../lib/analyticsTracker';
import { LeadGateContext, LeadGateExtraMeta } from '../utils/gateTypes';

interface IndiaNetworkMapProps {
  onOpenGate: (context: LeadGateContext, extraMeta?: LeadGateExtraMeta) => void;
}

const HUB_STATES = new Set(['Rajasthan', 'Maharashtra', 'Bihar', 'Telangana', 'Andhra Pradesh']);

export const IndiaNetworkMap: React.FC<IndiaNetworkMapProps> = ({ onOpenGate }) => {
  const [selectedCity, setSelectedCity] = useState<string>('Udgir');
  const activeLoc = NETWORK_CITIES.find((c) => c.city === selectedCity) || NETWORK_CITIES[2];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-center">
      {/* Interactive SVG Map Panel */}
      <div className="lg:col-span-6 bg-[#002D62] rounded-3xl p-4 sm:p-6 md:p-8 text-white relative overflow-hidden border border-[#002D62]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
            <Building2 size={15} className="shrink-0" /> Kota HQ to 11 Franchise Cities
          </div>
          <span className="text-[11px] font-semibold text-slate-300">
            Tap a city pin
          </span>
        </div>

        <div className="relative w-full max-w-[440px] mx-auto aspect-[480/530]">
          <svg
            viewBox="0 0 480 530"
            className="w-full h-full"
            role="img"
            aria-label="EduQuantum Kota Pan-India Partner Network Map"
          >
            {/* Subtle Coordinate Grid */}
            <defs>
              <pattern id="indiaGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="480" height="530" fill="url(#indiaGrid)" rx="16" />

            {/* Authentic State-by-State Map of India */}
            <g>
              {INDIA_STATE_PATHS.map((st) => {
                const isActiveState = st.name === activeLoc.state;
                const isHubState = HUB_STATES.has(st.name);
                return (
                  <path
                    key={st.name}
                    d={st.d}
                    fill={
                      isActiveState
                        ? 'rgba(212, 175, 55, 0.16)'
                        : isHubState
                        ? 'rgba(255, 255, 255, 0.08)'
                        : 'rgba(255, 255, 255, 0.045)'
                    }
                    stroke="rgba(212, 175, 55, 0.22)"
                    strokeWidth="0.65"
                    strokeLinejoin="round"
                    className="transition-colors duration-300"
                  />
                );
              })}
            </g>

            {/* Crisp Composite National Border (Mainland + Islands) */}
            <path
              d={INDIA_COUNTRY_OUTLINE_PATH}
              fill="none"
              stroke="rgba(212, 175, 55, 0.65)"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />

            {/* Radiating Trajectory Lines from Kota HQ */}
            {NETWORK_CITIES.map((loc) => {
              const pt = INDIA_CITY_COORDS[loc.city];
              if (!pt) return null;
              const isSelected = loc.city === selectedCity;
              const midX = (KOTA_HQ_COORDS.x + pt.x) / 2 + (pt.x > KOTA_HQ_COORDS.x ? 14 : -14);
              const midY = (KOTA_HQ_COORDS.y + pt.y) / 2 - 14;
              return (
                <path
                  key={`arc-${loc.city}`}
                  d={`M ${KOTA_HQ_COORDS.x} ${KOTA_HQ_COORDS.y} Q ${midX} ${midY} ${pt.x} ${pt.y}`}
                  fill="none"
                  stroke={isSelected ? '#D4AF37' : 'rgba(212, 175, 55, 0.3)'}
                  strokeWidth={isSelected ? 2.2 : 1.05}
                  strokeDasharray={isSelected ? 'none' : '4 4'}
                />
              );
            })}

            {/* Kota HQ Hub Pin */}
            <g>
              <circle cx={KOTA_HQ_COORDS.x} cy={KOTA_HQ_COORDS.y} r="13" fill="rgba(212, 175, 55, 0.22)" />
              <circle cx={KOTA_HQ_COORDS.x} cy={KOTA_HQ_COORDS.y} r="6.5" fill="#D4AF37" stroke="#002D62" strokeWidth="2" />
              <text
                x={KOTA_HQ_COORDS.x - 4}
                y={KOTA_HQ_COORDS.y - 15}
                textAnchor="middle"
                fill="#D4AF37"
                fontSize="11"
                fontWeight="800"
              >
                KOTA HQ
              </text>
            </g>

            {/* 11 Interactive City Pins */}
            {NETWORK_CITIES.map((loc) => {
              const pt = INDIA_CITY_COORDS[loc.city];
              if (!pt) return null;
              const isSelected = loc.city === selectedCity;
              const isWestCoast = loc.city === 'Dahisar' || loc.city === 'Malad';
              const showDefaultLabel =
                isSelected || loc.city === 'Patna' || loc.city === 'Hyderabad' || loc.city === 'Tirupati';
              return (
                <g
                  key={loc.city}
                  onClick={() => {
                    setSelectedCity(loc.city);
                    analyticsTracker.trackAction(`Map City: ${loc.city}`);
                  }}
                  className="cursor-pointer"
                >
                  <circle cx={pt.x} cy={pt.y} r="12" fill="transparent" />
                  {isSelected && (
                    <circle cx={pt.x} cy={pt.y} r="13.5" fill="rgba(212, 175, 55, 0.3)" />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6 : 4.2}
                    fill={isSelected ? '#FFFFFF' : '#D4AF37'}
                    stroke="#002D62"
                    strokeWidth="1.8"
                  />
                  {showDefaultLabel && (
                    <text
                      x={pt.x + (isWestCoast ? -10 : 9)}
                      y={pt.y + (loc.city === 'Dahisar' ? -3 : 4)}
                      textAnchor={isWestCoast ? 'end' : 'start'}
                      fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                      fontSize={isSelected ? '11' : '9.5'}
                      fontWeight={isSelected ? '800' : '600'}
                    >
                      {loc.city}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected City Spotlight Footer */}
        <div className="mt-4 p-4 rounded-2xl bg-white/10 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37]">
              {activeLoc.state}
            </div>
            <div className="text-lg font-black text-white">{activeLoc.city} Study Hub</div>
            <div className="text-xs text-slate-200">{activeLoc.highlight}</div>
          </div>
          <button
            type="button"
            onClick={() => onOpenGate('city_check', { nearbyCity: activeLoc.city })}
            className="px-4 py-2.5 bg-[#D4AF37] text-[#002D62] rounded-xl text-xs font-black hover:bg-amber-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center cursor-pointer"
          >
            Check Nearby City <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Interactive 11-City Directory Grid */}
      <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5">
        {NETWORK_CITIES.map((loc) => {
          const isSelected = loc.city === selectedCity;
          return (
            <button
              type="button"
              key={loc.city}
              onClick={() => {
                setSelectedCity(loc.city);
                analyticsTracker.trackAction(`Map City: ${loc.city}`);
              }}
              className={`text-left p-3 sm:p-4 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-[#002D62] text-white border-[#002D62] shadow-md'
                  : 'bg-slate-50 text-[#002D62] border-slate-200 hover:border-[#D4AF37]'
              }`}
            >
              <div className="flex items-center gap-1.5 sm:gap-2 font-black text-xs sm:text-sm mb-1">
                <MapPin
                  size={14}
                  className={isSelected ? 'text-[#D4AF37] shrink-0' : 'text-[#D4AF37] shrink-0'}
                />
                <span>{loc.city}</span>
              </div>
              <div
                className={`text-[11px] font-semibold mb-2 ${
                  isSelected ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                {loc.state}
              </div>
              <div
                className={`text-[11px] font-bold flex items-start gap-1.5 ${
                  isSelected ? 'text-[#D4AF37]' : 'text-[#002D62]/80'
                }`}
              >
                <CheckCircle2
                  size={12}
                  className={isSelected ? 'text-[#D4AF37] mt-0.5 shrink-0' : 'text-emerald-600 mt-0.5 shrink-0'}
                />
                <span className="leading-snug">{loc.highlight}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

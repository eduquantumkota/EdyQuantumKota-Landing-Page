import React, { useState } from 'react';
import { MapPin, CheckCircle2, ArrowRight, Building2 } from 'lucide-react';
import { NETWORK_CITIES } from '../constants/franchiseData';

interface IndiaNetworkMapProps {
  onPartnerInquire: (context: string) => void;
}

const CITY_COORDS: Record<string, { x: number; y: number }> = {
  Dahisar: { x: 112, y: 315 },
  Malad: { x: 122, y: 328 },
  Nandura: { x: 186, y: 274 },
  Amravati: { x: 215, y: 274 },
  Hinganghat: { x: 235, y: 288 },
  Chandrapur: { x: 245, y: 306 },
  Kinwat: { x: 222, y: 316 },
  Udgir: { x: 205, y: 334 },
  Hyderabad: { x: 232, y: 364 },
  Tirupati: { x: 248, y: 428 },
  Patna: { x: 344, y: 208 },
};

const KOTA_HQ = { x: 182, y: 204 };

export const IndiaNetworkMap: React.FC<IndiaNetworkMapProps> = ({ onPartnerInquire }) => {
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

        <div className="relative w-full max-w-[440px] mx-auto aspect-[460/510]">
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

            {/* Stylized Geographic Silhouette of India */}
            <path
              d="M178,24 L212,26 L236,48 L224,78 L244,104 L268,128 L294,154 L334,174 L374,176 L418,162 L442,174 L436,204 L402,226 L388,208 L364,218 L360,248 L342,276 L312,306 L284,334 L274,368 L256,412 L238,464 L212,504 L192,478 L176,436 L158,396 L138,348 L112,306 L94,264 L66,244 L62,216 L98,196 L88,168 L118,136 L142,108 L156,74 L164,46 Z"
              fill="rgba(255, 255, 255, 0.07)"
              stroke="rgba(212, 175, 55, 0.35)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* Radiating Trajectory Lines from Kota HQ */}
            {NETWORK_CITIES.map((loc) => {
              const pt = CITY_COORDS[loc.city];
              if (!pt) return null;
              const isSelected = loc.city === selectedCity;
              const midX = (KOTA_HQ.x + pt.x) / 2 + (pt.x > KOTA_HQ.x ? 14 : -14);
              const midY = (KOTA_HQ.y + pt.y) / 2 - 14;
              return (
                <path
                  key={`arc-${loc.city}`}
                  d={`M ${KOTA_HQ.x} ${KOTA_HQ.y} Q ${midX} ${midY} ${pt.x} ${pt.y}`}
                  fill="none"
                  stroke={isSelected ? '#D4AF37' : 'rgba(212, 175, 55, 0.28)'}
                  strokeWidth={isSelected ? 2.2 : 1.1}
                  strokeDasharray={isSelected ? 'none' : '4 4'}
                />
              );
            })}

            {/* Kota HQ Hub Pin */}
            <g>
              <circle cx={KOTA_HQ.x} cy={KOTA_HQ.y} r="13" fill="rgba(212, 175, 55, 0.22)" />
              <circle cx={KOTA_HQ.x} cy={KOTA_HQ.y} r="6.5" fill="#D4AF37" stroke="#002D62" strokeWidth="2" />
              <text
                x={KOTA_HQ.x - 10}
                y={KOTA_HQ.y - 16}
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
              const pt = CITY_COORDS[loc.city];
              if (!pt) return null;
              const isSelected = loc.city === selectedCity;
              return (
                <g
                  key={loc.city}
                  onClick={() => setSelectedCity(loc.city)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle cx={pt.x} cy={pt.y} r="14" fill="rgba(212, 175, 55, 0.28)" />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isSelected ? 6.5 : 4.5}
                    fill={isSelected ? '#FFFFFF' : '#D4AF37'}
                    stroke="#002D62"
                    strokeWidth="2"
                  />
                  {(isSelected || loc.city === 'Patna' || loc.city === 'Hyderabad' || loc.city === 'Tirupati') && (
                    <text
                      x={pt.x + (loc.city === 'Dahisar' || loc.city === 'Malad' ? -10 : 10)}
                      y={pt.y + (loc.city === 'Dahisar' ? -8 : 4)}
                      textAnchor={loc.city === 'Dahisar' || loc.city === 'Malad' ? 'end' : 'start'}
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
            onClick={() => onPartnerInquire(`Nearby City Availability near ${activeLoc.city}`)}
            className="px-4 py-2.5 bg-[#D4AF37] text-[#002D62] rounded-xl text-xs font-black hover:bg-amber-400 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap self-start sm:self-center"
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
              onClick={() => setSelectedCity(loc.city)}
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

import React from 'react';
import { BookOpen, Award } from 'lucide-react';

interface FacultyProps {
  faculty: {
    name: string;
    subject_key: string;
    role_key: string;
    exp_val: string;
    qualification_key: string;
    image: string;
  };
  expText?: string;
}

export const FacultyCard: React.FC<FacultyProps> = ({ faculty, expText = "Years" }) => {
  return (
    <div className="group bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative aspect-[4/5] overflow-hidden shrink-0 bg-slate-100">
        <img
          src={faculty.image}
          alt={faculty.name}
          width={400}
          height={500}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/90 via-[#002D62]/20 to-transparent" />
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] mb-1">
            {faculty.role_key}
          </div>
          <div className="text-lg md:text-xl font-black">{faculty.name}</div>
        </div>
      </div>

      <div className="p-6 space-y-4 grow flex flex-col justify-between text-left">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-3.5">
            <div className="flex items-center gap-2">
              <BookOpen size={14} className="text-[#D4AF37]" />
              <span className="text-sm font-black text-[#002D62]">{faculty.subject_key}</span>
            </div>
            <span className="text-xs font-black text-[#002D62] tabular-nums shrink-0">
              {faculty.exp_val} {expText}
            </span>
          </div>
          <div className="flex items-start gap-2">
            <Award size={14} className="text-[#D4AF37] mt-0.5 shrink-0" />
            <p className="text-xs font-semibold text-slate-600 leading-relaxed">
              {faculty.qualification_key}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

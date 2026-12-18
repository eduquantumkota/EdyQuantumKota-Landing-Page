import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ShieldCheck, ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { analyticsTracker } from '../lib/analyticsTracker';
import { WHATSAPP_NUMBER } from '../constants/faculties';

interface LeadMagnetModalProps {
  onClose: () => void;
  downloadUrl: string;
}

export const LeadMagnetModal: React.FC<LeadMagnetModalProps> = ({ onClose, downloadUrl }) => {
  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [includePdf, setIncludePdf] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const isPhoneValid = /^\d{10}$/.test(phone);
  const isValid = isPhoneValid && name.trim().length >= 2 && city.trim().length >= 2;

  const triggerPdfDownload = async () => {
    analyticsTracker.trackAction('Downloaded Proposal PDF');
    const filename = 'EduQuantum_Kota_Franchise_Proposal_2026_27.pdf';
    try {
      const response = await fetch(downloadUrl);
      if (!response.ok) throw new Error('Fetch failed');
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(blobUrl), 1500);
    } catch {
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17935729584/tWbdCOeqo88dELCHtuhC',
        'value': 1.0,
        'currency': 'INR'
      });
    }

    setSubmitted(true);
    void analyticsTracker.submitPartnerLead({
      name,
      city,
      phone,
      role: 'Territory Exclusivity Check',
      source: 'Exit-Intent Territory Modal',
    });

    if (includePdf) {
      triggerPdfDownload();
    }

    setTimeout(() => {
      const msg = encodeURIComponent(
        `Hi G.G. Sir, please check city exclusivity & exact Association Fee for:\nName: ${name.trim()}\nCity: ${city.trim()}\nWhatsApp: ${phone}`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
      onClose();
    }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#002D62]/80 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.94, y: 16 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 16 }}
        transition={{ duration: 0.18 }}
        className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-slate-200"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 p-2 rounded-full bg-white/90 sm:bg-slate-100 text-slate-600 hover:text-[#002D62] transition-colors z-10 shadow-sm sm:shadow-none"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="bg-[#D4AF37] p-6 sm:p-8 md:p-10 flex flex-col justify-center text-[#002D62]">
            <div className="w-11 h-11 sm:w-14 sm:h-14 bg-white rounded-2xl flex items-center justify-center mb-4 sm:mb-6 shadow-md">
              <ShieldCheck size={24} />
            </div>
            <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#002D62]/80 mb-1.5 sm:mb-2">
              Academic Session 2026–27
            </p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black leading-tight mb-2 sm:mb-4">
              Check City Exclusivity & Fee Sheet
            </h2>
            <p className="text-xs sm:text-sm font-bold opacity-90 leading-relaxed">
              Verify if your district is open for an exclusive EduQuantum Kota partner center.
            </p>

            <div className="hidden sm:block mt-7 space-y-3">
              {[
                'City Tier Association Fee Breakdown',
                'Advance vs. Premium SIP Comparison',
                'Direct Screening Call with Kota HQ'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs md:text-sm font-black">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center">
            {!submitted ? (
              <>
                <h3 className="text-xl font-black text-[#002D62] mb-2">
                  Verify Territory Availability
                </h3>
                <p className="text-slate-500 text-sm mb-5">
                  Receive your city’s exclusivity status and exact setup fee privately on WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900"
                  />
                  <input
                    type="text"
                    required
                    minLength={2}
                    placeholder="Target City / District"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="10-Digit WhatsApp Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900 tabular-nums"
                  />
                  <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={includePdf}
                      onChange={(e) => setIncludePdf(e.target.checked)}
                      className="rounded accent-[#002D62]"
                    />
                    Also download 2026–27 Proposal PDF
                  </label>
                  <button
                    type="submit"
                    disabled={!isValid}
                    className="w-full py-4 bg-[#002D62] disabled:opacity-50 text-white rounded-xl font-black shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2 text-sm whitespace-nowrap"
                  >
                    Check My City Availability <ArrowRight size={17} />
                  </button>
                </form>

                <button
                  type="button"
                  onClick={triggerPdfDownload}
                  className="mt-4 w-full py-2 text-xs font-bold text-[#002D62] hover:text-[#D4AF37] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <Download size={14} /> Or download Proposal PDF directly
                </button>
              </>
            ) : (
              <div className="text-center py-10">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-5"
                >
                  <CheckCircle2 size={34} />
                </motion.div>
                <h3 className="text-2xl font-black text-[#002D62] mb-2">Territory Check Sent</h3>
                <p className="text-slate-500 text-sm font-semibold">
                  Opening WhatsApp with your {city.trim()} availability request...
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

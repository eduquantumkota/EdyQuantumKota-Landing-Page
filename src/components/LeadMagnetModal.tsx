import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, FileText, Download, CheckCircle2 } from 'lucide-react';

interface LeadMagnetModalProps {
  onClose: () => void;
  downloadUrl: string;
}

export const LeadMagnetModal: React.FC<LeadMagnetModalProps> = ({ onClose, downloadUrl }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isPhoneValid = /^\d{10}$/.test(phone);

  const triggerPdfDownload = async () => {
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
    if (!isPhoneValid || name.trim().length < 2) return;

    setSubmitted(true);
    triggerPdfDownload();

    setTimeout(() => {
      const msg = encodeURIComponent(
        `Hi G.G. Sir, I just downloaded the 2026-27 Franchise Proposal.\nName: ${name.trim()}\nWhatsApp: ${phone}\nPlease share city availability and association fee details.`
      );
      window.open(`https://wa.me/919351099947?text=${msg}`, '_blank');
      onClose();
    }, 1500);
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
        className="relative bg-white w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#002D62] transition-colors z-10"
        >
          <X size={20} />
        </button>

        <div className="grid md:grid-cols-2">
          <div className="bg-[#D4AF37] p-8 md:p-10 flex flex-col justify-center text-[#002D62]">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <FileText size={28} />
            </div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#002D62]/80 mb-2">
              Academic Session 2026–27
            </p>
            <h2 className="text-2xl md:text-3xl font-black leading-tight mb-4">
              Official 2026–27 Franchise Proposal
            </h2>
            <p className="text-sm font-bold opacity-90 leading-relaxed">
              Get our complete institutional blueprint, unit economics, and Advance vs. Premium SIP roadmap.
            </p>

            <div className="mt-8 space-y-3">
              {[
                '₹24.40L–₹33.00L Annual Economic Value',
                '18-Point Advance vs. Premium Matrix',
                '7-Unit Operational Support Architecture'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 text-xs md:text-sm font-black">
                  <CheckCircle2 size={16} className="shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8 md:p-10 flex flex-col justify-center">
            {!submitted ? (
              <>
                <h3 className="text-xl font-black text-[#002D62] mb-2">
                  Download Instant PDF Kit
                </h3>
                <p className="text-slate-500 text-sm mb-6">
                  Enter your name and WhatsApp number for immediate PDF download and city availability check.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      required
                      minLength={2}
                      placeholder="Your Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="10-Digit WhatsApp Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#D4AF37] font-semibold text-sm text-slate-900 tabular-nums"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!isPhoneValid || name.trim().length < 2}
                    className="w-full py-4 bg-[#002D62] disabled:opacity-50 text-white rounded-xl font-black shadow-lg hover:bg-blue-900 transition-colors flex items-center justify-center gap-2.5 text-sm whitespace-nowrap"
                  >
                    Download 2026–27 Proposal <Download size={18} />
                  </button>
                </form>
                <p className="text-[11px] text-slate-400 mt-5 text-center">
                  Direct PDF download starts immediately upon submission.
                </p>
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
                <h3 className="text-2xl font-black text-[#002D62] mb-2">Proposal Downloading</h3>
                <p className="text-slate-500 text-sm font-semibold">
                  Opening WhatsApp to share your city territory report...
                </p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

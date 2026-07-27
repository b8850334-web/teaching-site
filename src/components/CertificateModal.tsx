import { AnimatePresence, motion } from 'motion/react';
import React from 'react';
import { Award, CheckCircle, Download, Printer, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const CertificateModal: React.FC = () => {
  const { certificateModalData, closeCertificate } = useAuth();

  if (!certificateModalData) return null;

  const handlePrint = () => {
    window.print();
  };

  const certificateSerial = `ILM-CERT-${certificateModalData.courseId.toUpperCase()}-${Math.floor(
    100000 + Math.random() * 900000
  )}`;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white dark:bg-slate-900 border-4 border-amber-500/80 rounded-3xl p-6 sm:p-10 max-w-3xl w-full shadow-2xl relative text-slate-900 dark:text-white my-8 printable-certificate"
        >
          {/* Close Button */}
          <button
            onClick={closeCertificate}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 print:hidden transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Certificate Frame Inner Border */}
          <div className="border-2 border-dashed border-amber-500/40 p-6 sm:p-8 rounded-2xl text-center space-y-6 relative overflow-hidden bg-gradient-to-b from-amber-500/5 via-transparent to-amber-500/5">
            
            {/* Header Crest */}
            <div className="space-y-2">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/30">
                <Award className="w-10 h-10" />
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold font-serif tracking-tight text-amber-600 dark:text-amber-400">
                ILM KI DUNYA
              </h1>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                World of Knowledge • Official Certificate of Completion
              </p>
            </div>

            {/* Declaration Text */}
            <div className="space-y-4 max-w-xl mx-auto">
              <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                This is to certify that
              </p>

              <h2 className="text-2xl sm:text-3xl font-black font-serif text-slate-900 dark:text-white border-b-2 border-amber-500/40 pb-2 inline-block px-8">
                {certificateModalData.studentName}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                has successfully fulfilled all curriculum requirements, passed practical assessments, and completed the course
              </p>

              <h3 className="text-lg sm:text-xl font-bold text-blue-600 dark:text-amber-400 font-serif">
                "{certificateModalData.courseTitle}"
              </h3>
            </div>

            {/* Verification Details & Signatures */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-6 text-left text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Date Issued</span>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{certificateModalData.issueDate}</p>
                <span className="text-[10px] text-slate-400 font-mono mt-1 block">Serial: {certificateSerial}</span>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Authorized Signature</span>
                <p className="font-serif italic font-bold text-amber-600 dark:text-amber-400 text-sm mt-0.5">
                  Academic Board of Ilm Ki Dunya
                </p>
                <div className="flex items-center justify-end gap-1 text-[10px] text-emerald-500 font-bold mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified & Authenticated</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer Buttons */}
          <div className="mt-6 flex items-center justify-center gap-4 print:hidden">
            <button
              onClick={handlePrint}
              className="px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={closeCertificate}
              className="px-6 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm transition-all"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

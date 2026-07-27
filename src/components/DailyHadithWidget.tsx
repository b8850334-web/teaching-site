import React, { useState } from 'react';
import { BookOpen, ChevronRight, Copy, Check, Sparkles, Quote, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface HadithItem {
  id: string;
  arabic: string;
  translation: string;
  source: string;
  narrator?: string;
  category: string;
}

export const DAILY_HADITH_LIST: HadithItem[] = [
  {
    id: 'h1',
    arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
    translation: 'The best among you are those who learn the Quran and teach it.',
    source: 'Sahih al-Bukhari 5027',
    narrator: 'Narrated by Uthman ibn Affan (RA)',
    category: 'Quran & Knowledge',
  },
  {
    id: 'h2',
    arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    translation: 'Verily actions are by intentions, and for every person is what he intended.',
    source: 'Sahih al-Bukhari 1 & Sahih Muslim 1907',
    narrator: 'Narrated by Umar ibn al-Khattab (RA)',
    category: 'Sincerity & Intentions',
  },
  {
    id: 'h3',
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    translation: 'Whoever travels a path in search of knowledge, Allah will make easy for him a path to Paradise.',
    source: 'Sahih Muslim 2699',
    narrator: 'Narrated by Abu Hurairah (RA)',
    category: 'Virtue of Knowledge',
  },
  {
    id: 'h4',
    arabic: 'الـدِّينُ النَّصِيحَةُ',
    translation: 'Religion is sincerity and good counsel.',
    source: 'Sahih Muslim 55',
    narrator: 'Narrated by Tamim ad-Dari (RA)',
    category: 'Akhlaq & Character',
  },
  {
    id: 'h5',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translation: 'Unquestionably, by the remembrance of Allah hearts find rest.',
    source: 'Surah Ar-Ra\'d [13:28]',
    narrator: 'Holy Quran',
    category: 'Remembrance (Zikr)',
  },
  {
    id: 'h6',
    arabic: 'وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ',
    translation: 'And indeed, you are of a great moral character.',
    source: 'Surah Al-Qalam [68:4]',
    narrator: 'Holy Quran',
    category: 'Prophetic Character',
  },
];

export const DailyHadithWidget: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentItem = DAILY_HADITH_LIST[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % DAILY_HADITH_LIST.length);
  };

  const handleCopy = () => {
    const textToCopy = `"${currentItem.arabic}"\n${currentItem.translation}\n— ${currentItem.source} (${currentItem.narrator || ''})`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`relative bg-gradient-to-br from-[#0D1E19] via-[#0F172A] to-[#12241C] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden ${className}`}>
      {/* Arabesque / Gold background decorative glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-emerald-500/20 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-inner">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2 font-serif">
              <span>Daily Ayah & Hadith</span>
            </h3>
            <span className="text-[11px] text-emerald-400/90 font-medium tracking-wide uppercase">
              Wisdom of the Deen
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold">
            {currentItem.category}
          </span>
          <button
            onClick={handleCopy}
            className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 transition-colors"
            title="Copy Arabic & Translation"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Content Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="py-6 space-y-5 relative z-10"
        >
          {/* Arabic Verse Container */}
          <div className="p-5 sm:p-6 rounded-2xl bg-slate-950/60 border border-emerald-500/20 text-center shadow-inner space-y-3">
            <p className="font-arabic text-2xl sm:text-3xl text-amber-300 leading-relaxed font-bold tracking-wide" dir="rtl">
              {currentItem.arabic}
            </p>
          </div>

          {/* Translation */}
          <div className="flex items-start gap-3">
            <Quote className="w-6 h-6 text-emerald-400/50 shrink-0 rotate-180 mt-1" />
            <div className="space-y-1 flex-1">
              <p className="text-sm sm:text-base text-slate-200 italic font-serif leading-relaxed">
                "{currentItem.translation}"
              </p>
              <div className="text-xs text-emerald-400 font-semibold flex items-center gap-2 pt-1">
                <span>— {currentItem.source}</span>
                {currentItem.narrator && (
                  <span className="text-slate-400 font-normal">({currentItem.narrator})</span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Footer Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-emerald-500/20 text-xs relative z-10">
        <span className="text-slate-400">
          Showing <strong className="text-amber-400">{currentIndex + 1}</strong> of {DAILY_HADITH_LIST.length}
        </span>

        <button
          onClick={handleNext}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold flex items-center gap-1.5 transition-all shadow-lg shadow-emerald-600/20"
        >
          <span>Next Reflection</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

import { motion } from 'motion/react';
import React, { useState } from 'react';
import { Award, BookOpen, GraduationCap, Play, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const Hero: React.FC = () => {
  const { siteSettings, setActiveView, openAuthModal, user } = useAuth();
  const { setSearchQuery } = useCourses();
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
      setActiveView('courses');
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 py-20 lg:py-28 text-white">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text & Search */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-blue-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold shadow-lg backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{siteSettings.tagline}</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight font-serif leading-[1.15]">
              <span className="bg-gradient-to-r from-white via-slate-100 to-amber-200 bg-clip-text text-transparent">
                {siteSettings.heroHeadline}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {siteSettings.heroSubtext}
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="relative flex items-center shadow-2xl rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-700/80 p-1.5 focus-within:border-amber-500 transition-all">
                <Search className="w-5 h-5 text-slate-400 ml-3.5 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="What do you want to learn today? (e.g. Tajweed, React, Arabic, Design...)"
                  className="w-full bg-transparent px-3 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded-xl text-sm transition-all shadow-md shrink-0 flex items-center gap-2"
                >
                  <span>Search</span>
                </button>
              </div>
            </form>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => setActiveView('courses')}
                className="px-6 py-3.5 rounded-xl font-bold text-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-xl shadow-blue-600/25 flex items-center gap-2 transition-all transform active:scale-95"
              >
                <BookOpen className="w-4 h-4 text-amber-300" />
                <span>Explore All Courses</span>
              </button>

              {!user ? (
                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-800/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 flex items-center gap-2 transition-all"
                >
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Join Free Today</span>
                </button>
              ) : (
                <button
                  onClick={() => setActiveView('dashboard')}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm bg-slate-800/90 hover:bg-slate-800 text-slate-200 border border-slate-700 flex items-center gap-2 transition-all"
                >
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                  <span>Go to My Dashboard</span>
                </button>
              )}
            </div>

            {/* Micro Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-800/80 text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-xl font-extrabold text-amber-400">10,000+</p>
                <p className="text-xs text-slate-400">Active Students</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-amber-400">100+</p>
                <p className="text-xs text-slate-400">Expert Courses</p>
              </div>
              <div>
                <p className="text-xl font-extrabold text-amber-400">99.4%</p>
                <p className="text-xs text-slate-400">Satisfaction</p>
              </div>
            </div>
          </motion.div>

          {/* Right Visual Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Card Frame */}
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900/80 shadow-2xl backdrop-blur-xl p-3">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000"
                  alt="Students learning on Ilm Ki Dunya"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />

                {/* Video Play Overlay */}
                <button
                  onClick={() => setActiveView('courses')}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group"
                  aria-label="Preview Courses"
                >
                  <Play className="w-7 h-7 fill-slate-950 ml-1 group-hover:scale-105" />
                </button>

                <div className="absolute bottom-6 left-6 right-6 bg-slate-950/85 backdrop-blur-md border border-slate-800 rounded-2xl p-4 flex items-center justify-between shadow-xl">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Featured Masterclass</span>
                    <h3 className="text-sm font-bold text-white">Tajweed & Web Dev Certification</h3>
                  </div>
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-300 font-bold text-xs rounded-full border border-amber-500/30">
                    Free / Verified
                  </span>
                </div>
              </div>

              {/* Floating Badge 1: Verifiable Certificates */}
              <div className="absolute -top-6 -left-6 bg-slate-900/95 border border-slate-700/90 shadow-2xl rounded-2xl p-3.5 hidden sm:flex items-center gap-3 backdrop-blur-md">
                <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Verifiable Certificates</div>
                  <div className="text-[10px] text-slate-400">Recognized achievements</div>
                </div>
              </div>

              {/* Floating Badge 2: Lifetime Access */}
              <div className="absolute -bottom-6 -right-6 bg-slate-900/95 border border-slate-700/90 shadow-2xl rounded-2xl p-3.5 hidden sm:flex items-center gap-3 backdrop-blur-md">
                <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Lifetime Course Access</div>
                  <div className="text-[10px] text-slate-400">Self-paced learning</div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

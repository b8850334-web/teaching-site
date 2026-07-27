import { motion } from 'motion/react';
import React from 'react';
import { Award, BookOpen, CheckCircle2, Globe, GraduationCap, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AboutSection: React.FC = () => {
  const { setActiveView, openAuthModal, siteSettings } = useAuth();

  const values = [
    {
      icon: BookOpen,
      title: 'Authentic & Verified Knowledge',
      desc: 'All course syllabi are curated and vetted by verified scholars and senior industry professionals.',
    },
    {
      icon: GraduationCap,
      title: 'Self-Paced Global Learning',
      desc: 'Access your lessons, video materials, and interactive quizzes 24/7 from anywhere in the world.',
    },
    {
      icon: ShieldCheck,
      title: 'Verifiable Certification',
      desc: 'Earn authentic digital completion certificates with unique serial numbers for your portfolio.',
    },
    {
      icon: HeartHandshake,
      title: 'Inclusive & Accessible',
      desc: 'Offering both free essential masterclasses and affordable premium specialized programs.',
    },
  ];

  return (
    <section className="py-20 bg-[#0B1221] text-white transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Story Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Our Vision & Mission
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-serif leading-tight">
              Bridging Heritage & Modern Innovation
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              <strong>{siteSettings.siteName}</strong> ("World of Knowledge") was built with a singular mission: to make authentic classical Islamic learning, computer technology, language skills, and academic sciences universally accessible through modern web design.
            </p>

            <p className="text-slate-400 text-sm leading-relaxed">
              Whether you are seeking to master Tajweed rules, learn full-stack web development with React and Express, study Arabic grammar, or prepare for university sciences — our structured courses provide the guidance you need to thrive.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800">
                <p className="text-2xl font-black text-amber-400">10,000+</p>
                <p className="text-xs text-slate-400">Global Learners</p>
              </div>
              <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800">
                <p className="text-2xl font-black text-amber-400">99.4%</p>
                <p className="text-xs text-slate-400">Course Completion Rate</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 p-3 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800"
                alt="Students collaborating"
                className="w-full h-80 sm:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-900/90 border border-slate-800 backdrop-blur-md">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Quality Guarantee</span>
                <p className="text-xs font-semibold text-white mt-0.5">Empowering students with lifelong skills</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Value Pillars Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold font-serif text-white">Why Learn with Ilm Ki Dunya?</h3>
            <p className="text-xs text-slate-400 mt-1">Built around timeless educational standards and modern digital craft.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div
                  key={i}
                  className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800/80 hover:border-amber-500/40 transition-colors space-y-3"
                >
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-base text-white">{v.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-900 to-amber-950 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <h3 className="text-2xl font-extrabold font-serif text-white">Ready to begin your learning journey?</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Join thousands of students today. Browse free masterclasses or become an instructor to share your knowledge.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setActiveView('courses')}
              className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors shadow-lg"
            >
              Browse Courses
            </button>
            <button
              onClick={() => openAuthModal('signup')}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-700 font-bold text-xs transition-colors"
            >
              Become an Instructor
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

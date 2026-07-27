import { AnimatePresence, motion } from 'motion/react';
import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  GraduationCap,
  Heart,
  Layers,
  Moon,
  PlayCircle,
  Quote,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { DailyHadithWidget } from './DailyHadithWidget';
import { PrayerTimesWidget } from './PrayerTimesWidget';

export const SUB_CATEGORIES = [
  {
    id: 'Quran',
    title: 'Quranic Sciences',
    subtitle: 'Tafseer, Tajweed & Memorization',
    iconName: 'BookOpen',
    description: 'Master proper recitation rules (Tajweed), study classical commentary (Tafseer), and memorize blessed Surahs.',
    color: 'from-emerald-600/20 to-emerald-950/40 border-emerald-500/40 text-emerald-400',
    countLabel: 'Tafseer & Recitation',
  },
  {
    id: 'Hadith',
    title: 'Hadith & Sunnah',
    subtitle: 'Bukhari, Muslim & 40 Nawawi',
    iconName: 'Sparkles',
    description: 'Explore the sayings, actions, and approvals of Prophet Muhammad ﷺ through authentic Hadith collections.',
    color: 'from-amber-600/20 to-amber-950/40 border-amber-500/40 text-amber-400',
    countLabel: 'Authentic Traditions',
  },
  {
    id: 'Fiqh',
    title: 'Islamic Fiqh (Jurisprudence)',
    subtitle: 'Namaz, Roza, Zakat & Hajj',
    iconName: 'Compass',
    description: 'Learn step-by-step practical rulings for daily purification (Taharah), Salah, fasting, Zakat, and pilgrimage.',
    color: 'from-teal-600/20 to-teal-950/40 border-teal-500/40 text-teal-400',
    countLabel: 'Practical Rulings',
  },
  {
    id: 'Seerah',
    title: 'Blessed Seerah',
    subtitle: 'Life of Prophet Muhammad ﷺ',
    iconName: 'Heart',
    description: 'Immerse yourself in the inspiring biography, leadership, compassion, and divine mission of the Prophet ﷺ.',
    color: 'from-indigo-600/20 to-indigo-950/40 border-indigo-500/40 text-indigo-400',
    countLabel: 'Prophetic Biography',
  },
  {
    id: 'Akhlaq',
    title: 'Islamic Akhlaq & Character',
    subtitle: 'Tazkiyah & Spiritual Growth',
    iconName: 'UserCheck',
    description: 'Purify the heart and build noble traits such as patience (Sabr), gratitude (Shukr), humility, and kindness.',
    color: 'from-purple-600/20 to-purple-950/40 border-purple-500/40 text-purple-400',
    countLabel: 'Character Building',
  },
  {
    id: 'Duas',
    title: 'Duas & Azkar',
    subtitle: 'Hisn al-Muslim & Daily Supplications',
    iconName: 'Moon',
    description: 'Authentic daily supplications for morning, evening, protection, seeking forgiveness, and spiritual strength.',
    color: 'from-yellow-600/20 to-yellow-950/40 border-yellow-500/40 text-yellow-400',
    countLabel: 'Daily Remembrance',
  },
];

export const IslamicTeachingsSection: React.FC = () => {
  const { user, openCourseDetail, openLessonPlayer } = useAuth();
  const { courses, enrollInCourse } = useCourses();

  // Selected subcategory filter ('All' or specific subcategory id)
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [levelFilter, setLevelFilter] = useState<string>('All Levels');

  // Filter Deen courses
  const deenCourses = useMemo(() => {
    return courses.filter((course) => {
      if (course.status !== 'approved') return false;

      // Filter by category or isDeen flag
      const isDeenCategory =
        course.isDeen ||
        course.category.toLowerCase().includes('islamic') ||
        course.category.toLowerCase().includes('quran') ||
        ['Quran', 'Hadith', 'Fiqh', 'Seerah', 'Akhlaq', 'Duas'].includes(course.subCategory || '');

      if (!isDeenCategory) return false;

      // SubCategory filter
      if (selectedSubCategory !== 'All') {
        if (course.subCategory !== selectedSubCategory) {
          // Fallback title / desc match if subCategory field not explicitly matching
          const matchSub =
            course.title.toLowerCase().includes(selectedSubCategory.toLowerCase()) ||
            course.description.toLowerCase().includes(selectedSubCategory.toLowerCase());
          if (!matchSub) return false;
        }
      }

      // Level filter
      if (levelFilter !== 'All Levels' && course.level !== levelFilter) {
        return false;
      }

      // Keyword search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = course.title.toLowerCase().includes(q);
        const matchDesc = course.description.toLowerCase().includes(q);
        const matchScholar = (course.scholar || course.instructorName).toLowerCase().includes(q);
        const matchArabic = (course.arabicText || '').toLowerCase().includes(q);
        if (!matchTitle && !matchDesc && !matchScholar && !matchArabic) return false;
      }

      return true;
    });
  }, [courses, selectedSubCategory, levelFilter, searchQuery]);

  const resetDeenFilters = () => {
    setSelectedSubCategory('All');
    setSearchQuery('');
    setLevelFilter('All Levels');
  };

  return (
    <section className="py-12 bg-gradient-to-b from-[#091512] via-[#0B1221] to-[#0B1221] min-h-screen text-slate-100 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Banner Frame Header */}
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-[#0D241C] via-[#0F172A] to-[#122A20] border border-emerald-500/30 shadow-2xl flex flex-col items-center text-center space-y-4">
          {/* Background Decorative Gold Accent Pattern */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          {/* Crescent & Badge */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold uppercase tracking-wider shadow-inner">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Islamic Teachings</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-serif tracking-tight leading-tight max-w-3xl">
            Learn the Essentials of Deen
          </h1>

          <p className="text-sm sm:text-lg text-emerald-100/90 max-w-2xl font-serif leading-relaxed">
            Quran, Hadith, Fiqh, Seerah, and Islamic Character — guided by qualified scholars & authentic classical literature.
          </p>

          <p className="font-arabic text-xl sm:text-2xl text-amber-300 font-bold pt-2 tracking-wide" dir="rtl">
            طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ
          </p>
          <span className="text-xs text-slate-400 italic">"Seeking knowledge is an obligation upon every Muslim." — Sunan Ibn Majah</span>
        </div>

        {/* Live Widgets Row: Prayer Times & Daily Hadith */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PrayerTimesWidget />
          <DailyHadithWidget />
        </div>

        {/* Sub-Categories Exploration Grid */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-white font-serif flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-emerald-400" />
                <span>Explore Core Branches of Deen</span>
              </h2>
              <p className="text-xs text-slate-400">Select a branch to filter courses and authentic study materials.</p>
            </div>

            {selectedSubCategory !== 'All' && (
              <button
                onClick={() => setSelectedSubCategory('All')}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5 hover:bg-amber-500/25 transition-colors"
              >
                <X className="w-4 h-4" />
                <span>Showing: {selectedSubCategory} (Click to reset)</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SUB_CATEGORIES.map((cat) => {
              const isActive = selectedSubCategory === cat.id;

              return (
                <div
                  key={cat.id}
                  onClick={() => setSelectedSubCategory(isActive ? 'All' : cat.id)}
                  className={`p-6 rounded-3xl bg-gradient-to-br ${cat.color} bg-[#0F172A] border cursor-pointer hover:scale-[1.02] transition-all duration-300 shadow-xl flex flex-col justify-between space-y-4 relative overflow-hidden group ${
                    isActive ? 'ring-2 ring-emerald-400 border-emerald-400 shadow-emerald-500/20' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                        {cat.countLabel}
                      </span>
                      {isActive && (
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px]">
                          ACTIVE FILTER
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-black text-white font-serif group-hover:text-amber-300 transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-emerald-300/80 font-medium">{cat.subtitle}</p>
                    <p className="text-xs text-slate-300 leading-relaxed pt-1">{cat.description}</p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-bold text-amber-400 border-t border-slate-800/80">
                    <span>Explore Courses</span>
                    <span className="text-lg">→</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Filter & Search Bar for Deen Courses */}
        <div className="p-5 rounded-3xl bg-[#0F172A] border border-slate-800 shadow-2xl flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-emerald-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by lesson title, Hadith, Arabic verse, scholar name..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#0B1221] border border-slate-700/80 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Level Filter Dropdown */}
          <div className="flex items-center gap-2 bg-[#0B1221] px-3.5 py-2.5 rounded-2xl border border-slate-700/80 text-xs shrink-0">
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-400 font-medium">Level:</span>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
            >
              <option value="All Levels" className="bg-slate-900">All Skill Levels</option>
              <option value="Beginner" className="bg-slate-900">Beginner</option>
              <option value="Intermediate" className="bg-slate-900">Intermediate</option>
              <option value="Advanced" className="bg-slate-900">Advanced</option>
            </select>
          </div>

          {/* Reset Filters */}
          {(searchQuery || selectedSubCategory !== 'All' || levelFilter !== 'All Levels') && (
            <button
              onClick={resetDeenFilters}
              className="px-4 py-2.5 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>

        {/* Deen Courses List Cards */}
        <div className="space-y-6">
          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>
              Available Courses in Deen: <strong className="text-emerald-400">{deenCourses.length}</strong>
            </span>
            {selectedSubCategory !== 'All' && <span>Filtered by: {selectedSubCategory}</span>}
          </div>

          {deenCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {deenCourses.map((course) => {
                const isEnrolled = user?.enrolledCourses.includes(course.id);

                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group bg-[#0F172A] border border-slate-800 hover:border-emerald-500/40 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
                  >
                    <div>
                      {/* Thumbnail Frame */}
                      <div className="relative aspect-video overflow-hidden bg-slate-900">
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {/* Tag */}
                        <div className="absolute top-3 right-3">
                          <span className="px-3 py-1 bg-emerald-600 text-white font-black text-xs rounded-full shadow-lg border border-emerald-400 uppercase tracking-wide">
                            {course.subCategory || 'Islamic Studies'}
                          </span>
                        </div>
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md text-amber-300 font-bold text-[11px] rounded-lg border border-amber-500/30">
                            {course.scholar || course.instructorName}
                          </span>
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-6 space-y-4">
                        {/* Rating & Level */}
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-1 font-bold text-amber-400">
                            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                            <span>{course.rating.toFixed(1)}</span>
                            <span className="text-slate-400 font-normal">({course.reviewsCount})</span>
                          </div>
                          <span className="text-slate-300 font-medium px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px]">
                            {course.level}
                          </span>
                        </div>

                        {/* Title */}
                        <h3
                          onClick={() => openCourseDetail(course.id)}
                          className="font-extrabold text-lg text-white line-clamp-2 hover:text-emerald-400 cursor-pointer transition-colors leading-snug font-serif"
                        >
                          {course.title}
                        </h3>

                        {/* Arabic Text Highlight Box if available */}
                        {course.arabicText && (
                          <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-500/20 text-center space-y-1">
                            <p className="font-arabic text-lg text-amber-300 font-bold leading-relaxed" dir="rtl">
                              {course.arabicText}
                            </p>
                            {course.translation && (
                              <p className="text-[11px] text-slate-300 italic line-clamp-1 font-serif">
                                "{course.translation}"
                              </p>
                            )}
                          </div>
                        )}

                        {/* Description */}
                        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 pt-0 space-y-3 border-t border-slate-800/80 mt-4">
                      <div className="flex items-center justify-between text-xs text-slate-400 pt-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-emerald-400" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-emerald-400" />
                          {course.studentsEnrolledCount || 0} Learners
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openCourseDetail(course.id)}
                          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-xs transition-colors text-center border border-slate-800"
                        >
                          Details & Syllabus
                        </button>

                        {isEnrolled ? (
                          <button
                            onClick={() => openLessonPlayer(course.id)}
                            className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Start Learning</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => enrollInCourse(course.id)}
                            className="flex-1 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors text-center shadow-md shadow-amber-500/20"
                          >
                            Enroll Free
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 bg-[#0F172A] rounded-3xl border border-slate-800 p-8 space-y-4">
              <BookOpen className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">No courses match your search criteria</h3>
              <p className="text-xs text-slate-400">Try choosing a different subcategory or resetting filters.</p>
              <button
                onClick={resetDeenFilters}
                className="px-5 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl"
              >
                Reset All Deen Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

import { motion, AnimatePresence } from 'motion/react';
import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  DollarSign,
  Filter,
  Grid,
  GraduationCap,
  Layers,
  List,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tag,
  TrendingUp,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const CoursesSection: React.FC = () => {
  const { user, openCourseDetail, openLessonPlayer } = useAuth();
  const {
    courses,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    priceFilter,
    setPriceFilter,
    levelFilter,
    setLevelFilter,
    instructorFilter,
    setInstructorFilter,
    minRatingFilter,
    setMinRatingFilter,
    sortBy,
    setSortBy,
    resetAllFilters,
    enrollInCourse,
  } = useCourses();

  // Local state for UI controls
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Extract unique instructors list from courses
  const uniqueInstructors = useMemo(() => {
    const map = new Map<string, { id: string; name: string; avatar?: string }>();
    courses.forEach((c) => {
      if (c.instructorName && !map.has(c.instructorName)) {
        map.set(c.instructorName, {
          id: `inst-${c.instructorName.replace(/\s+/g, '-').toLowerCase()}`,
          name: c.instructorName,
          avatar: c.instructorAvatar,
        });
      }
    });
    return Array.from(map.values());
  }, [courses]);

  // Compute category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: 0 };
    courses.forEach((c) => {
      if (c.status === 'approved') {
        counts['All'] = (counts['All'] || 0) + 1;
        counts[c.category] = (counts[c.category] || 0) + 1;
      }
    });
    return counts;
  }, [courses]);

  // Popular search suggestion chips
  const popularKeywords = [
    'Tajweed',
    'React',
    'Arabic',
    'Fiqh',
    'Python',
    'Web Dev',
    'Graphic Design',
    'Islamic Finance',
  ];

  // Filter and sort courses
  const filteredAndSortedCourses = useMemo(() => {
    return courses
      .filter((course) => {
        // Only show approved courses for public catalog
        if (course.status !== 'approved') return false;

        // Search query filter (title, description, category, instructor, level)
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = course.title.toLowerCase().includes(q);
          const matchDesc = course.description.toLowerCase().includes(q);
          const matchInstructor = course.instructorName.toLowerCase().includes(q);
          const matchCategory = course.category.toLowerCase().includes(q);
          const matchLevel = course.level.toLowerCase().includes(q);
          if (!matchTitle && !matchDesc && !matchInstructor && !matchCategory && !matchLevel) {
            return false;
          }
        }

        // Category filter
        if (
          selectedCategory !== 'All' &&
          course.category.toLowerCase() !== selectedCategory.toLowerCase()
        ) {
          return false;
        }

        // Instructor filter
        if (
          instructorFilter !== 'All' &&
          course.instructorName.toLowerCase() !== instructorFilter.toLowerCase()
        ) {
          return false;
        }

        // Price filter
        if (priceFilter === 'free' && course.price > 0) return false;
        if (priceFilter === 'paid' && course.price === 0) return false;

        // Minimum Rating filter
        if (minRatingFilter > 0 && course.rating < minRatingFilter) {
          return false;
        }

        // Level filter
        if (levelFilter !== 'All Levels' && course.level !== levelFilter) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'popular') {
          return (b.studentsEnrolledCount || 0) - (a.studentsEnrolledCount || 0);
        }
        if (sortBy === 'rating') {
          return b.rating - a.rating;
        }
        if (sortBy === 'price-asc') {
          return a.price - b.price;
        }
        if (sortBy === 'price-desc') {
          return b.price - a.price;
        }
        if (sortBy === 'newest') {
          return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
        }
        if (sortBy === 'title') {
          return a.title.localeCompare(b.title);
        }
        return 0;
      });
  }, [
    courses,
    searchQuery,
    selectedCategory,
    instructorFilter,
    priceFilter,
    minRatingFilter,
    levelFilter,
    sortBy,
  ]);

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count++;
    if (selectedCategory !== 'All') count++;
    if (instructorFilter !== 'All') count++;
    if (priceFilter !== 'all') count++;
    if (minRatingFilter > 0) count++;
    if (levelFilter !== 'All Levels') count++;
    return count;
  }, [
    searchQuery,
    selectedCategory,
    instructorFilter,
    priceFilter,
    minRatingFilter,
    levelFilter,
  ]);

  const hasActiveFilters = activeFiltersCount > 0;

  return (
    <section className="py-12 bg-[#0B1221] min-h-screen text-slate-100 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Course Discovery Hub</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
            Explore Courses & Knowledge
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Discover expert-led courses across Tajweed & Islamic Studies, Modern Web Engineering, Languages, Graphic Design, and Academic Sciences.
          </p>
        </div>

        {/* Catalog Statistics Quick Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-black text-white">{courses.filter((c) => c.status === 'approved').length}</p>
              <p className="text-[11px] text-slate-400 font-medium">Available Courses</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-black text-white">{courses.filter((c) => c.price === 0 && c.status === 'approved').length}</p>
              <p className="text-[11px] text-slate-400 font-medium">Free Masterclasses</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-lg font-black text-white">{uniqueInstructors.length}</p>
              <p className="text-[11px] text-slate-400 font-medium">Expert Instructors</p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#0F172A] border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Star className="w-5 h-5 fill-indigo-400" />
            </div>
            <div>
              <p className="text-lg font-black text-white">4.9 ★</p>
              <p className="text-[11px] text-slate-400 font-medium">Average Learner Rating</p>
            </div>
          </div>
        </div>

        {/* Search & Main Controls Box */}
        <div className="bg-[#0F172A] border border-slate-800 rounded-3xl p-5 shadow-2xl space-y-5">
          {/* Main Search Input & Top Controls */}
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Input Box */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-amber-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, description, instructor, or keyword..."
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-[#0B1221] border border-slate-700/80 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-amber-500 shadow-inner transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 transition-colors"
                  title="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Right Control Actions: Sort, Filters Toggle, View Mode */}
            <div className="flex items-center gap-3 flex-wrap">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2 bg-[#0B1221] px-3 py-2 rounded-2xl border border-slate-700/80 text-xs shrink-0">
                <SlidersHorizontal className="w-4 h-4 text-amber-400" />
                <span className="text-slate-400 font-medium hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'newest' | 'title'
                    )
                  }
                  className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
                >
                  <option value="popular" className="bg-slate-900 text-white">🔥 Most Popular</option>
                  <option value="rating" className="bg-slate-900 text-white">⭐ Highest Rated</option>
                  <option value="price-asc" className="bg-slate-900 text-white">💲 Price: Low to High</option>
                  <option value="price-desc" className="bg-slate-900 text-white">💎 Price: High to Low</option>
                  <option value="newest" className="bg-slate-900 text-white">🆕 Newest First</option>
                  <option value="title" className="bg-slate-900 text-white">🔤 Title: A-Z</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center p-1 bg-[#0B1221] rounded-2xl border border-slate-700/80 shrink-0">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-xl transition-all ${
                    viewMode === 'grid'
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-xl transition-all ${
                    viewMode === 'list'
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title="List View"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Toggle Filters Panel */}
              <button
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all flex items-center gap-2 ${
                  showAdvancedFilters
                    ? 'bg-amber-500/10 text-amber-400 border-amber-500/40'
                    : 'bg-[#0B1221] text-slate-300 border-slate-700/80 hover:border-slate-500'
                }`}
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="w-5 h-5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-black flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    showAdvancedFilters ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Popular Search Suggestions */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-400 font-semibold shrink-0 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span>Popular:</span>
            </span>
            {popularKeywords.map((kw) => {
              const isActive = searchQuery.toLowerCase() === kw.toLowerCase();
              return (
                <button
                  key={kw}
                  onClick={() => setSearchQuery(isActive ? '' : kw)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-medium transition-all shrink-0 border ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                      : 'bg-[#0B1221] text-slate-300 border-slate-800 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  {kw}
                </button>
              );
            })}
          </div>

          {/* Advanced Expandable Filter Panel */}
          <AnimatePresence>
            {showAdvancedFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="pt-4 border-t border-slate-800/80 space-y-5 overflow-hidden"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Filter 1: Category */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-amber-400" />
                      <span>Category</span>
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-slate-700/80 text-xs font-semibold text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="All" className="bg-slate-900">
                        All Categories ({categoryCounts['All'] || 0})
                      </option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.name} className="bg-slate-900">
                          {cat.name} ({categoryCounts[cat.name] || 0})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 2: Instructor */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                      <span>Instructor</span>
                    </label>
                    <select
                      value={instructorFilter}
                      onChange={(e) => setInstructorFilter(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-slate-700/80 text-xs font-semibold text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="All" className="bg-slate-900">
                        All Instructors ({uniqueInstructors.length})
                      </option>
                      {uniqueInstructors.map((inst) => (
                        <option key={inst.id} value={inst.name} className="bg-slate-900">
                          {inst.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Filter 3: Price Filter */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                      <span>Course Pricing</span>
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-[#0B1221] rounded-xl border border-slate-700/80 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => setPriceFilter('all')}
                        className={`py-1.5 rounded-lg text-center transition-all ${
                          priceFilter === 'all'
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        onClick={() => setPriceFilter('free')}
                        className={`py-1.5 rounded-lg text-center transition-all ${
                          priceFilter === 'free'
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Free
                      </button>
                      <button
                        type="button"
                        onClick={() => setPriceFilter('paid')}
                        className={`py-1.5 rounded-lg text-center transition-all ${
                          priceFilter === 'paid'
                            ? 'bg-amber-500 text-slate-950 shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Paid
                      </button>
                    </div>
                  </div>

                  {/* Filter 4: Skill Level */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Skill Level</span>
                    </label>
                    <select
                      value={levelFilter}
                      onChange={(e) => setLevelFilter(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B1221] border border-slate-700/80 text-xs font-semibold text-white focus:outline-none focus:border-amber-500 cursor-pointer"
                    >
                      <option value="All Levels" className="bg-slate-900">All Skill Levels</option>
                      <option value="Beginner" className="bg-slate-900">Beginner Level</option>
                      <option value="Intermediate" className="bg-slate-900">Intermediate Level</option>
                      <option value="Advanced" className="bg-slate-900">Advanced Level</option>
                    </select>
                  </div>
                </div>

                {/* Rating Filter Bar */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/60">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-300">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span>Minimum Rating:</span>
                    <div className="flex items-center gap-1.5">
                      {[0, 3.5, 4.0, 4.5].map((ratingVal) => (
                        <button
                          key={ratingVal}
                          onClick={() => setMinRatingFilter(ratingVal)}
                          className={`px-3 py-1 rounded-xl text-xs transition-all border ${
                            minRatingFilter === ratingVal
                              ? 'bg-amber-500 text-slate-950 font-black border-amber-400 shadow-md'
                              : 'bg-[#0B1221] text-slate-300 border-slate-800 hover:border-slate-600'
                          }`}
                        >
                          {ratingVal === 0 ? 'Any Rating' : `${ratingVal}★ & Up`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Reset button inside filter panel */}
                  {hasActiveFilters && (
                    <button
                      onClick={resetAllFilters}
                      className="px-3.5 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset All Filters</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Active Filter Chips & Results Count Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          {/* Active Chips */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-slate-400 font-bold">Active Filters:</span>
            {!hasActiveFilters ? (
              <span className="text-slate-500 italic">None (Showing all courses)</span>
            ) : (
              <>
                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                    Keyword: "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500/15 text-blue-300 border border-blue-500/30 font-semibold">
                    Category: {selectedCategory}
                    <button onClick={() => setSelectedCategory('All')} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {instructorFilter !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30 font-semibold">
                    Instructor: {instructorFilter}
                    <button onClick={() => setInstructorFilter('All')} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {priceFilter !== 'all' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                    Price: {priceFilter === 'free' ? 'Free Only' : 'Premium'}
                    <button onClick={() => setPriceFilter('all')} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {levelFilter !== 'All Levels' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30 font-semibold">
                    Level: {levelFilter}
                    <button onClick={() => setLevelFilter('All Levels')} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                {minRatingFilter > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-300 border border-yellow-500/30 font-semibold">
                    Rating: {minRatingFilter}★+
                    <button onClick={() => setMinRatingFilter(0)} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}

                <button
                  onClick={resetAllFilters}
                  className="text-amber-400 hover:underline font-bold text-xs ml-1"
                >
                  Clear All
                </button>
              </>
            )}
          </div>

          {/* Results Counter */}
          <div className="text-slate-300 font-medium shrink-0">
            Showing <span className="font-bold text-amber-400">{filteredAndSortedCourses.length}</span> of{' '}
            <span className="font-bold text-white">
              {courses.filter((c) => c.status === 'approved').length}
            </span>{' '}
            courses
          </div>
        </div>

        {/* Courses Display Grid or List */}
        {filteredAndSortedCourses.length > 0 ? (
          viewMode === 'grid' ? (
            /* Grid View */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedCourses.map((course, idx) => {
                const isEnrolled = user?.enrolledCourses.includes(course.id);

                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="group bg-[#0F172A] border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:border-amber-500/40 transition-all duration-300 flex flex-col hover:-translate-y-1"
                  >
                    {/* Thumbnail Frame */}
                    <div className="relative aspect-video overflow-hidden bg-slate-900">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Price Tag */}
                      <div className="absolute top-3 right-3">
                        {course.price === 0 ? (
                          <span className="px-3 py-1 bg-emerald-500 text-slate-950 font-black text-xs rounded-full shadow-lg border border-emerald-400 uppercase tracking-wide">
                            Free Course
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-slate-950/90 text-amber-400 font-black text-xs rounded-full shadow-lg border border-amber-500/40 backdrop-blur-md">
                            ${course.price.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Category Tag */}
                      <div className="absolute bottom-3 left-3">
                        <span className="px-2.5 py-1 bg-slate-950/80 backdrop-blur-md text-slate-200 font-semibold text-[11px] rounded-lg border border-slate-700/80">
                          {course.category}
                        </span>
                      </div>
                    </div>

                    {/* Body Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2.5">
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
                          className="font-extrabold text-lg text-white line-clamp-2 hover:text-amber-400 cursor-pointer transition-colors leading-snug"
                        >
                          {course.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>

                      {/* Instructor & Metadata Info */}
                      <div className="space-y-3 pt-3 border-t border-slate-800/80">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <img
                              src={
                                course.instructorAvatar ||
                                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
                              }
                              alt={course.instructorName}
                              className="w-7 h-7 rounded-full object-cover border border-amber-400/50"
                            />
                            <span className="font-semibold text-slate-200 text-[11px] truncate max-w-[120px]">
                              {course.instructorName}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 text-slate-400 text-[11px]">
                            <span className="flex items-center gap-1" title="Duration">
                              <Clock className="w-3.5 h-3.5 text-slate-400" />
                              {course.duration ? course.duration.split('•')[0] : 'Self-paced'}
                            </span>
                            <span className="flex items-center gap-1" title="Students Enrolled">
                              <Users className="w-3.5 h-3.5 text-slate-400" />
                              {course.studentsEnrolledCount || 0}
                            </span>
                          </div>
                        </div>

                        {/* Action Buttons */}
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
                              Enroll Now
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* List View */
            <div className="space-y-4">
              {filteredAndSortedCourses.map((course, idx) => {
                const isEnrolled = user?.enrolledCourses.includes(course.id);

                return (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="group bg-[#0F172A] border border-slate-800 rounded-3xl p-4 sm:p-6 overflow-hidden shadow-xl hover:border-amber-500/40 transition-all duration-300 flex flex-col md:flex-row gap-6 items-center"
                  >
                    {/* Thumbnail Frame */}
                    <div className="relative w-full md:w-64 aspect-video shrink-0 rounded-2xl overflow-hidden bg-slate-900">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        {course.price === 0 ? (
                          <span className="px-2.5 py-0.5 bg-emerald-500 text-slate-950 font-black text-[10px] rounded-full shadow border border-emerald-400 uppercase">
                            Free
                          </span>
                        ) : (
                          <span className="px-2.5 py-0.5 bg-slate-950/90 text-amber-400 font-black text-[11px] rounded-full shadow border border-amber-500/40 backdrop-blur-md">
                            ${course.price.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Middle Info */}
                    <div className="flex-1 space-y-3 w-full">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold text-[11px]">
                          {course.category}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300 text-[10px] font-medium">
                          {course.level}
                        </span>
                        <div className="flex items-center gap-1 font-bold text-amber-400 text-xs ml-auto sm:ml-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span>{course.rating.toFixed(1)}</span>
                          <span className="text-slate-400 font-normal">({course.reviewsCount} reviews)</span>
                        </div>
                      </div>

                      <h3
                        onClick={() => openCourseDetail(course.id)}
                        className="font-extrabold text-lg text-white hover:text-amber-400 cursor-pointer transition-colors leading-snug"
                      >
                        {course.title}
                      </h3>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {course.description}
                      </p>

                      <div className="flex items-center gap-4 text-xs text-slate-400 pt-1">
                        <div className="flex items-center gap-1.5">
                          <img
                            src={
                              course.instructorAvatar ||
                              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
                            }
                            alt={course.instructorName}
                            className="w-5 h-5 rounded-full object-cover border border-amber-400/40"
                          />
                          <span className="text-slate-200 font-medium text-[11px]">
                            {course.instructorName}
                          </span>
                        </div>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {course.duration ? course.duration.split('•')[0] : 'Self-paced'}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          {course.studentsEnrolledCount || 0} Learners
                        </span>
                      </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex md:flex-col items-center gap-2 w-full md:w-44 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 md:border-l border-slate-800 md:pl-6">
                      <button
                        onClick={() => openCourseDetail(course.id)}
                        className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-xs transition-colors text-center border border-slate-800"
                      >
                        View Syllabus
                      </button>

                      {isEnrolled ? (
                        <button
                          onClick={() => openLessonPlayer(course.id)}
                          className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Start Learning</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => enrollInCourse(course.id)}
                          className="w-full py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition-colors text-center shadow-md shadow-amber-500/20"
                        >
                          Enroll Now
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )
        ) : (
          /* Empty State */
          <div className="text-center py-16 bg-[#0F172A] rounded-3xl border border-slate-800 p-8 space-y-5 shadow-2xl">
            <div className="w-20 h-20 rounded-3xl bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center mx-auto shadow-inner">
              <BookOpen className="w-10 h-10" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-xl font-bold text-white">No courses match your filter criteria</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                We couldn't find any courses matching your current search parameters. Try removing some filters or searching for alternative keywords.
              </p>
            </div>

            {/* Quick suggested action */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={resetAllFilters}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-lg shadow-amber-500/20 flex items-center gap-2 mx-auto"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

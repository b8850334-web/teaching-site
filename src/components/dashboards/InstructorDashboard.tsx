import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import {
  BookOpen,
  DollarSign,
  Edit,
  Plus,
  Trash2,
  Users,
  Video,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { Course, Lesson } from '../../types';

export const InstructorDashboard: React.FC = () => {
  const { user, addToast } = useAuth();
  const { courses, categories, createCourse, updateCourse, deleteCourse } = useCourses();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  // Course Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(0);
  const [category, setCategory] = useState(categories[0]?.name || 'Islamic Studies');
  const [subCategory, setSubCategory] = useState<string>('Quran');
  const [scholar, setScholar] = useState('');
  const [arabicText, setArabicText] = useState('');
  const [translation, setTranslation] = useState('');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels'>('All Levels');
  const [thumbnail, setThumbnail] = useState('');
  const [duration, setDuration] = useState('10 Hours');
  const [lessons, setLessons] = useState<Lesson[]>([
    {
      id: `l-${Date.now()}`,
      title: 'Introduction & Overview',
      duration: '15 mins',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      content: 'Welcome to the course.',
      isFreePreview: true,
    },
  ]);

  if (!user || (user.role !== 'instructor' && user.role !== 'admin')) {
    return (
      <div className="py-20 text-center bg-slate-900 text-white min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Instructor Access Only</h2>
        <p className="text-xs text-slate-400">Please sign in as an instructor to access the course creation hub.</p>
      </div>
    );
  }

  // Filter courses created by this instructor (or all courses if admin)
  const myCourses = courses.filter((c) => c.instructorId === user.id || user.role === 'admin');
  const totalStudents = myCourses.reduce((sum, c) => sum + (c.studentsEnrolledCount || 0), 0);
  const estimatedRevenue = myCourses.reduce((sum, c) => sum + c.price * (c.studentsEnrolledCount || 0), 0);

  const openCreateModal = () => {
    setEditingCourse(null);
    setTitle('');
    setDescription('');
    setPrice(0);
    setCategory(categories[0]?.name || 'Islamic Studies');
    setSubCategory('Quran');
    setScholar('');
    setArabicText('');
    setTranslation('');
    setLevel('All Levels');
    setThumbnail('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800');
    setDuration('10 Hours');
    setLessons([
      {
        id: `l-${Date.now()}`,
        title: 'Introduction & Course Overview',
        duration: '15 mins',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        content: 'Overview of topics covered in this course.',
        isFreePreview: true,
      },
    ]);
    setModalOpen(true);
  };

  const openEditModal = (c: Course) => {
    setEditingCourse(c);
    setTitle(c.title);
    setDescription(c.description);
    setPrice(c.price);
    setCategory(c.category);
    setSubCategory(c.subCategory || 'Quran');
    setScholar(c.scholar || '');
    setArabicText(c.arabicText || '');
    setTranslation(c.translation || '');
    setLevel(c.level);
    setThumbnail(c.thumbnail);
    setDuration(c.duration);
    setLessons(c.lessons || []);
    setModalOpen(true);
  };

  const handleAddLesson = () => {
    const newL: Lesson = {
      id: `l-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      title: `Lesson ${lessons.length + 1}: New Topic`,
      duration: '20 mins',
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      content: '',
      isFreePreview: false,
    };
    setLessons((prev) => [...prev, newL]);
  };

  const handleLessonChange = (index: number, field: keyof Lesson, value: any) => {
    setLessons((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleRemoveLesson = (index: number) => {
    if (lessons.length <= 1) {
      addToast('Cannot delete lesson', 'Course must have at least 1 lesson', 'warning');
      return;
    }
    setLessons((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      addToast('Missing fields', 'Please fill in course title and description', 'warning');
      return;
    }

    const isDeenCat = category.toLowerCase().includes('islamic') || category.toLowerCase().includes('quran');

    const payload: Partial<Course> = {
      title,
      description,
      price: Number(price),
      category,
      subCategory: isDeenCat ? subCategory : undefined,
      scholar: scholar.trim() || undefined,
      arabicText: arabicText.trim() || undefined,
      translation: translation.trim() || undefined,
      isDeen: isDeenCat,
      level,
      thumbnail,
      duration,
      lessons,
    };

    if (editingCourse) {
      await updateCourse(editingCourse.id, payload);
    } else {
      await createCourse(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="py-12 bg-[#0B1221] text-white min-h-screen transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Instructor Hub
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-serif mt-2">Manage Your Courses</h1>
            <p className="text-xs text-slate-400">Publish new courses, add video lessons, and track student enrollments.</p>
          </div>

          <button
            onClick={openCreateModal}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-xl shadow-amber-500/20 transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Course</span>
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Published Courses</span>
              <BookOpen className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-3xl font-black text-white">{myCourses.length}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Total Enrolled Students</span>
              <Users className="w-5 h-5 text-blue-400" />
            </div>
            <p className="text-3xl font-black text-white">{totalStudents}</p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Estimated Revenue</span>
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <p className="text-3xl font-black text-emerald-400">${estimatedRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* My Courses List */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold font-serif text-white">Course Directory ({myCourses.length})</h2>

          {myCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {myCourses.map((course) => (
                <div key={course.id} className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 shadow-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-16 h-12 rounded-xl object-cover border border-slate-800 shrink-0"
                      />
                      <div>
                        <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                          {course.category}
                        </span>
                        <h3 className="font-bold text-sm text-white line-clamp-1">{course.title}</h3>
                        <p className="text-xs text-slate-400">{course.lessons.length} Lessons • {course.studentsEnrolledCount} Enrolled</p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        course.status === 'approved'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : course.status === 'pending'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {course.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => openEditModal(course)}
                      className="flex-1 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5 text-amber-400" />
                      <span>Edit Course</span>
                    </button>

                    <button
                      onClick={() => deleteCourse(course.id)}
                      className="p-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs transition-colors"
                      title="Delete Course"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-950 rounded-3xl border border-slate-800 p-8 space-y-4">
              <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
              <h3 className="text-xl font-bold text-white">No Courses Created Yet</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Click "Create New Course" above to publish your first video masterclass on Ilm Ki Dunya.
              </p>
            </div>
          )}
        </div>

        {/* CREATE / EDIT COURSE MODAL */}
        <AnimatePresence>
          {modalOpen && (
            <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative text-white my-8 max-h-[90vh] overflow-y-auto"
              >
                <button
                  onClick={() => setModalOpen(false)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <h2 className="text-2xl font-bold font-serif mb-6">
                  {editingCourse ? 'Edit Course Details' : 'Create New Masterclass'}
                </h2>

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  {/* Basic Metadata */}
                  <div className="space-y-4">
                    <div className="space-y-1 text-xs font-semibold text-slate-300">
                      <label>Course Title *</label>
                      <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Masterclass in Tajweed & Quranic Recitation"
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="space-y-1 text-xs font-semibold text-slate-300">
                      <label>Course Description *</label>
                      <textarea
                        rows={3}
                        required
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Comprehensive overview of what students will learn..."
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="space-y-1 text-xs font-semibold text-slate-300">
                        <label>Category</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          {categories.map((cat) => (
                            <option key={cat.id} value={cat.name}>
                              {cat.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1 text-xs font-semibold text-slate-300">
                        <label>Price ($ USD) [0 = Free]</label>
                        <input
                          type="number"
                          step="0.01"
                          value={price}
                          onChange={(e) => setPrice(Number(e.target.value))}
                          className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                        />
                      </div>

                      <div className="space-y-1 text-xs font-semibold text-slate-300">
                        <label>Skill Level</label>
                        <select
                          value={level}
                          onChange={(e) => setLevel(e.target.value as any)}
                          className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                        >
                          <option value="All Levels">All Levels</option>
                          <option value="Beginner">Beginner</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                        </select>
                      </div>
                    </div>

                    {category.toLowerCase().includes('islamic') && (
                      <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-4">
                        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                          Islamic Studies Metadata
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1 text-xs font-semibold text-slate-300">
                            <label>Deen Branch / Sub-Category</label>
                            <select
                              value={subCategory}
                              onChange={(e) => setSubCategory(e.target.value)}
                              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                            >
                              <option value="Quran">Quran (Tafseer/Tajweed)</option>
                              <option value="Hadith">Hadith & Sunnah</option>
                              <option value="Fiqh">Fiqh (Jurisprudence)</option>
                              <option value="Seerah">Seerah (Life of Prophet ﷺ)</option>
                              <option value="Akhlaq">Akhlaq (Character Building)</option>
                              <option value="Duas">Duas & Azkar</option>
                            </select>
                          </div>

                          <div className="space-y-1 text-xs font-semibold text-slate-300">
                            <label>Scholar / Educator Name</label>
                            <input
                              type="text"
                              value={scholar}
                              onChange={(e) => setScholar(e.target.value)}
                              placeholder="e.g. Sheikh Dr. Yasir Qadhi"
                              className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-1 text-xs font-semibold text-slate-300">
                          <label>Featured Arabic Verse / Hadith Text (Optional)</label>
                          <textarea
                            rows={2}
                            value={arabicText}
                            onChange={(e) => setArabicText(e.target.value)}
                            placeholder="e.g. خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ"
                            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-amber-300 font-arabic focus:outline-none focus:border-emerald-500"
                            dir="rtl"
                          />
                        </div>

                        <div className="space-y-1 text-xs font-semibold text-slate-300">
                          <label>English Translation of Verse / Hadith</label>
                          <input
                            type="text"
                            value={translation}
                            onChange={(e) => setTranslation(e.target.value)}
                            placeholder="e.g. The best among you are those who learn the Quran and teach it."
                            className="w-full p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-1 text-xs font-semibold text-slate-300">
                      <label>Thumbnail Image URL</label>
                      <input
                        type="url"
                        value={thumbnail}
                        onChange={(e) => setThumbnail(e.target.value)}
                        className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* Lesson Builder Section */}
                  <div className="space-y-4 pt-4 border-t border-slate-800">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-white flex items-center gap-2">
                        <Video className="w-4 h-4 text-amber-400" />
                        <span>Interactive Syllabus / Lesson Builder ({lessons.length})</span>
                      </h3>
                      <button
                        type="button"
                        onClick={handleAddLesson}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 text-amber-400 font-bold text-xs flex items-center gap-1 hover:bg-amber-500/30 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Lesson</span>
                      </button>
                    </div>

                    <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                      {lessons.map((lesson, idx) => (
                        <div key={lesson.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-amber-400">Lesson #{idx + 1}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveLesson(idx)}
                              className="text-red-400 hover:text-red-300 text-xs font-bold"
                            >
                              Remove
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              type="text"
                              value={lesson.title}
                              onChange={(e) => handleLessonChange(idx, 'title', e.target.value)}
                              placeholder="Lesson Title"
                              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="text"
                              value={lesson.duration}
                              onChange={(e) => handleLessonChange(idx, 'duration', e.target.value)}
                              placeholder="Duration (e.g. 20 mins)"
                              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                            />
                          </div>

                          <input
                            type="text"
                            value={lesson.videoUrl}
                            onChange={(e) => handleLessonChange(idx, 'videoUrl', e.target.value)}
                            placeholder="Video Embed URL (e.g. https://www.youtube.com/embed/...)"
                            className="w-full p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
                          />

                          <div className="flex items-center gap-2 text-xs text-slate-300">
                            <input
                              type="checkbox"
                              checked={!!lesson.isFreePreview}
                              onChange={(e) => handleLessonChange(idx, 'isFreePreview', e.target.checked)}
                              className="rounded text-amber-500"
                            />
                            <span>Allow Free Student Preview for this lesson</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg transition-colors"
                    >
                      {editingCourse ? 'Save Changes' : 'Submit Course'}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

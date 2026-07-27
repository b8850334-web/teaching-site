import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
  PlayCircle,
  ShieldCheck,
  Star,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const CourseDetailModal: React.FC = () => {
  const { user, selectedCourseForDetail, closeCourseDetail, openLessonPlayer, addToast } = useAuth();
  const { courses, reviews, enrollInCourse, addReview } = useCourses();

  const [activeTab, setActiveTab] = useState<'syllabus' | 'instructor' | 'reviews'>('syllabus');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);

  if (!selectedCourseForDetail) return null;

  const course = courses.find((c) => c.id === selectedCourseForDetail);
  if (!course) return null;

  const isEnrolled = user?.enrolledCourses.includes(course.id);
  const courseReviews = reviews.filter((r) => r.courseId === course.id && r.approved);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) {
      addToast('Empty comment', 'Please write a review comment', 'warning');
      return;
    }
    const success = await addReview(course.id, newRating, newComment.trim());
    if (success) {
      setNewComment('');
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl max-w-4xl w-full overflow-hidden text-slate-900 dark:text-slate-100 my-8 relative flex flex-col max-h-[90vh]"
        >
          {/* Top Close Button */}
          <button
            onClick={closeCourseDetail}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header Frame */}
          <div className="relative bg-slate-950 text-white p-6 sm:p-8 overflow-hidden shrink-0">
            {/* Background Blur Image */}
            <img
              src={course.thumbnail}
              alt={course.title}
              className="absolute inset-0 w-full h-full object-cover opacity-20 blur-md pointer-events-none"
            />
            <div className="relative z-10 space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 font-bold uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  {course.level}
                </span>
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  {course.rating.toFixed(1)} ({course.reviewsCount} reviews)
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold font-serif leading-tight">{course.title}</h2>

              {course.arabicText && (
                <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 my-3 text-center space-y-1 shadow-inner">
                  <p className="font-arabic text-2xl text-amber-300 font-bold leading-relaxed" dir="rtl">
                    {course.arabicText}
                  </p>
                  {course.translation && (
                    <p className="text-xs text-emerald-100 italic font-serif">
                      "{course.translation}"
                    </p>
                  )}
                </div>
              )}

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <img
                    src={course.instructorAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'}
                    alt={course.instructorName}
                    className="w-6 h-6 rounded-full object-cover border border-amber-400"
                  />
                  <span>Created by <strong className="text-white">{course.instructorName}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>{course.studentsEnrolledCount} Students</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Controls Bar */}
          <div className="flex items-center border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-6 pt-2 shrink-0">
            <button
              onClick={() => setActiveTab('syllabus')}
              className={`px-4 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all ${
                activeTab === 'syllabus'
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Syllabus & Lessons ({course.lessons.length})
            </button>
            <button
              onClick={() => setActiveTab('instructor')}
              className={`px-4 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all ${
                activeTab === 'instructor'
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Instructor Bio
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all ${
                activeTab === 'reviews'
                  ? 'border-amber-500 text-amber-600 dark:text-amber-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Reviews ({courseReviews.length})
            </button>
          </div>

          {/* Modal Tab Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {/* Inline Video Preview Modal */}
            {previewVideoUrl && (
              <div className="bg-slate-950 p-4 rounded-2xl border border-amber-500/30 space-y-2">
                <div className="flex items-center justify-between text-xs text-amber-400 font-bold">
                  <span>Free Lesson Preview Player</span>
                  <button onClick={() => setPreviewVideoUrl(null)} className="text-slate-400 hover:text-white">
                    Close Preview
                  </button>
                </div>
                <div className="aspect-video rounded-xl overflow-hidden bg-black">
                  <iframe
                    src={previewVideoUrl}
                    title="Course Lesson Preview"
                    className="w-full h-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Tab 1: Syllabus */}
            {activeTab === 'syllabus' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-extrabold text-base text-slate-900 dark:text-white">Course Curriculum</h3>
                  <span className="text-xs text-slate-500 font-medium">Click free previews to watch instantly</span>
                </div>

                <div className="space-y-2.5">
                  {course.lessons.map((lesson, index) => (
                    <div
                      key={lesson.id}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-amber-500/50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          {index + 1}
                        </span>
                        <div>
                          <h4 className="font-bold text-sm text-slate-900 dark:text-white">{lesson.title}</h4>
                          {lesson.content && (
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                              {lesson.content}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0 ml-10 sm:ml-0">
                        <span className="text-xs text-slate-400 font-medium">{lesson.duration}</span>
                        {lesson.isFreePreview ? (
                          <button
                            onClick={() => setPreviewVideoUrl(lesson.videoUrl)}
                            className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-500 hover:bg-amber-500 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
                          >
                            <PlayCircle className="w-4 h-4 text-amber-500" />
                            <span>Preview Free</span>
                          </button>
                        ) : isEnrolled ? (
                          <button
                            onClick={() => {
                              closeCourseDetail();
                              openLessonPlayer(course.id, lesson.id);
                            }}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center gap-1"
                          >
                            <PlayCircle className="w-4 h-4" />
                            <span>Play</span>
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-500 text-xs font-semibold flex items-center gap-1">
                            <Lock className="w-3.5 h-3.5" />
                            <span>Enrolled Only</span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Instructor */}
            {activeTab === 'instructor' && (
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-4">
                <div className="flex items-center gap-4">
                  <img
                    src={course.instructorAvatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'}
                    alt={course.instructorName}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-amber-400"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{course.instructorName}</h3>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Certified Instructor & Academic</p>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-500" />
                        4.9 Avg Rating
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-blue-500" />
                        1,200+ Students Taught
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {course.instructorBio || 'Experienced educator bringing years of practical mastery and academic precision to every lesson on Ilm Ki Dunya.'}
                </p>
              </div>
            )}

            {/* Tab 3: Reviews */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {/* Submit Review Form if logged in */}
                {user ? (
                  <form onSubmit={handleReviewSubmit} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Leave a Review</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Rating:</span>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= newRating ? 'fill-amber-400 text-amber-400' : 'text-slate-400'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Share your experience with this course..."
                      className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-colors"
                    >
                      Post Review
                    </button>
                  </form>
                ) : (
                  <p className="text-xs text-slate-500 italic">Please sign in to post a review for this course.</p>
                )}

                {/* Review List */}
                <div className="space-y-3">
                  {courseReviews.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={rev.userAvatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                            alt={rev.userName}
                            className="w-7 h-7 rounded-full object-cover"
                          />
                          <span className="font-bold text-xs text-slate-900 dark:text-white">{rev.userName}</span>
                        </div>
                        <div className="flex items-center gap-1 text-amber-400 text-xs">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span className="font-bold">{rev.rating}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rev.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="p-6 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <div>
              <span className="text-xs text-slate-500 font-medium">Course Fee</span>
              <div className="text-2xl font-black text-amber-500">
                {course.price === 0 ? 'FREE' : `$${course.price.toFixed(2)}`}
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {isEnrolled ? (
                <button
                  onClick={() => {
                    closeCourseDetail();
                    openLessonPlayer(course.id);
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Resume Learning</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    enrollInCourse(course.id);
                    closeCourseDetail();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Enroll in Course</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

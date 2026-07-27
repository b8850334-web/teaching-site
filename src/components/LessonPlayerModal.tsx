import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import {
  Award,
  CheckCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  PlayCircle,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const LessonPlayerModal: React.FC = () => {
  const { user, selectedCourseForPlayer, closeLessonPlayer, completeLesson, openCertificate, addToast } = useAuth();
  const { courses } = useCourses();

  if (!selectedCourseForPlayer || !user) return null;

  const course = courses.find((c) => c.id === selectedCourseForPlayer.courseId);
  if (!course || !course.lessons.length) return null;

  const completedLessonIds = user.completedLessons[course.id] || [];

  const initialLessonIndex = selectedCourseForPlayer.lessonId
    ? course.lessons.findIndex((l) => l.id === selectedCourseForPlayer.lessonId)
    : 0;

  const [activeLessonIndex, setActiveLessonIndex] = useState(
    initialLessonIndex >= 0 ? initialLessonIndex : 0
  );

  const activeLesson = course.lessons[activeLessonIndex] || course.lessons[0];

  const progressPercent = Math.round((completedLessonIds.length / course.lessons.length) * 100);
  const isCourseFullyCompleted = completedLessonIds.length >= course.lessons.length;

  const handleMarkCompleted = () => {
    completeLesson(course.id, activeLesson.id);
    if (activeLessonIndex < course.lessons.length - 1) {
      setActiveLessonIndex((prev) => prev + 1);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-950 text-white flex flex-col h-screen overflow-hidden">
        {/* Top Header Bar */}
        <div className="h-16 px-4 sm:px-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={closeLessonPlayer}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="truncate max-w-xs sm:max-w-md">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">{course.category}</span>
              <h2 className="text-sm sm:text-base font-bold text-white truncate">{course.title}</h2>
            </div>
          </div>

          {/* Progress & Certificate Button */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-32 bg-slate-800 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="text-xs font-extrabold text-amber-400">{progressPercent}%</span>
            </div>

            {isCourseFullyCompleted && (
              <button
                onClick={() => {
                  closeLessonPlayer();
                  openCertificate(course.id, course.title);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 flex items-center gap-1.5 animate-bounce"
              >
                <Award className="w-4 h-4" />
                <span>Claim Certificate</span>
              </button>
            )}

            <button
              onClick={closeLessonPlayer}
              className="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Workspace Body */}
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Left / Top: Video Player & Notes */}
          <div className="flex-1 flex flex-col overflow-y-auto bg-slate-950 p-4 sm:p-6 space-y-4">
            {/* Embedded Player */}
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-slate-800 shadow-2xl relative">
              <iframe
                src={activeLesson.videoUrl}
                title={activeLesson.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Lesson Title & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <span className="text-xs text-amber-400 font-bold">
                  Lesson {activeLessonIndex + 1} of {course.lessons.length}
                </span>
                <h3 className="text-lg font-bold text-white">{activeLesson.title}</h3>
                <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  Duration: {activeLesson.duration}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {completedLessonIds.includes(activeLesson.id) ? (
                  <span className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold text-xs flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed</span>
                  </span>
                ) : (
                  <button
                    onClick={handleMarkCompleted}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors shadow-lg shadow-amber-500/20"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark as Completed</span>
                  </button>
                )}

                <div className="flex items-center gap-1">
                  <button
                    disabled={activeLessonIndex === 0}
                    onClick={() => setActiveLessonIndex((prev) => Math.max(0, prev - 1))}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    title="Previous Lesson"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    disabled={activeLessonIndex === course.lessons.length - 1}
                    onClick={() => setActiveLessonIndex((prev) => Math.min(course.lessons.length - 1, prev + 1))}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    title="Next Lesson"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Lesson Content Notes */}
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Lesson Summary & Study Notes</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {activeLesson.content || 'Study the video lesson carefully and complete any exercises. Revisit as often as needed to master the concept.'}
              </p>
            </div>
          </div>

          {/* Right / Sidebar: Lesson Checklist */}
          <div className="w-full lg:w-80 bg-slate-900 border-l border-slate-800 p-4 overflow-y-auto shrink-0 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="font-bold text-sm text-white">Course Curriculum</h3>
              <span className="text-xs text-amber-400 font-extrabold">{completedLessonIds.length}/{course.lessons.length} Done</span>
            </div>

            <div className="space-y-2">
              {course.lessons.map((lesson, idx) => {
                const isCurrent = idx === activeLessonIndex;
                const isDone = completedLessonIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLessonIndex(idx)}
                    className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 ${
                      isCurrent
                        ? 'bg-amber-500/10 border-amber-500 text-white font-bold'
                        : isDone
                        ? 'bg-slate-950/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                        : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <PlayCircle className={`w-4 h-4 ${isCurrent ? 'text-amber-400' : 'text-slate-500'}`} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="truncate font-semibold">{idx + 1}. {lesson.title}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">{lesson.duration}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};

import { motion } from 'motion/react';
import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  LogOut,
  PlayCircle,
  Save,
  Shield,
  Sparkles,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';

export const StudentDashboard: React.FC = () => {
  const { user, openLessonPlayer, openCertificate, updateProfile, logout, setActiveView, addToast } = useAuth();
  const { courses } = useCourses();

  const [activeTab, setActiveTab] = useState<'enrolled' | 'certificates' | 'profile'>('enrolled');

  // Profile Form state
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileBio, setProfileBio] = useState(user?.bio || '');
  const [profileAvatar, setProfileAvatar] = useState(user?.avatar || '');

  if (!user) {
    return (
      <div className="py-20 text-center bg-slate-900 text-white min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <Lock className="w-12 h-12 text-amber-500" />
        <h2 className="text-2xl font-bold">Please log in to access your student dashboard</h2>
        <button
          onClick={() => setActiveView('home')}
          className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs"
        >
          Return to Home
        </button>
      </div>
    );
  }

  // Filter user's enrolled courses
  const enrolledCourses = courses.filter((c) => user.enrolledCourses.includes(c.id));

  // Compute completed courses (courses where all lessons are completed)
  const completedCourses = enrolledCourses.filter((c) => {
    const done = user.completedLessons[c.id] || [];
    return c.lessons.length > 0 && done.length >= c.lessons.length;
  });

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      name: profileName,
      bio: profileBio,
      avatar: profileAvatar,
    });
  };

  return (
    <div className="py-12 bg-[#0B1221] text-white min-h-screen transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Welcome Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0F172A] border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'}
              alt={user.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-amber-400 shadow-xl"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  Student Portal
                </span>
                <span className="text-[10px] text-slate-400 font-mono">ID: {user.id.slice(0, 8)}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold font-serif mt-1">{user.name}</h1>
              <p className="text-xs text-slate-400 truncate max-w-sm">{user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 w-full md:w-auto text-center text-xs font-bold">
            <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800">
              <span className="text-xl font-extrabold text-amber-400 block">{enrolledCourses.length}</span>
              <span className="text-[10px] text-slate-400">Enrolled</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800">
              <span className="text-xl font-extrabold text-emerald-400 block">{completedCourses.length}</span>
              <span className="text-[10px] text-slate-400">Completed</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800">
              <span className="text-xl font-extrabold text-blue-400 block">{completedCourses.length}</span>
              <span className="text-[10px] text-slate-400">Certificates</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
          <button
            onClick={() => setActiveTab('enrolled')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
              activeTab === 'enrolled'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>My Enrolled Courses ({enrolledCourses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('certificates')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
              activeTab === 'certificates'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>Certificates ({completedCourses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
              activeTab === 'profile'
                ? 'bg-amber-500 text-slate-950 font-extrabold shadow-lg shadow-amber-500/20'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            <UserIcon className="w-4 h-4" />
            <span>Profile Settings</span>
          </button>
        </div>

        {/* TAB 1: ENROLLED COURSES */}
        {activeTab === 'enrolled' && (
          <div className="space-y-6">
            {enrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {enrolledCourses.map((course) => {
                  const completedLessons = user.completedLessons[course.id] || [];
                  const progressPct = course.lessons.length
                    ? Math.round((completedLessons.length / course.lessons.length) * 100)
                    : 0;

                  return (
                    <div
                      key={course.id}
                      className="p-6 rounded-3xl bg-slate-950 border border-slate-800 space-y-4 shadow-xl flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest px-2.5 py-0.5 rounded bg-amber-500/10">
                            {course.category}
                          </span>
                          <span className="text-xs text-slate-400 font-semibold">{course.lessons.length} Lessons</span>
                        </div>

                        <h3 className="font-extrabold text-base text-white line-clamp-1">{course.title}</h3>

                        {/* Progress Bar */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-slate-400">Progress</span>
                            <span className="text-amber-400">{progressPct}%</span>
                          </div>
                          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
                            <div
                              className="bg-amber-400 h-full transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                        <button
                          onClick={() => openLessonPlayer(course.id)}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-md"
                        >
                          <PlayCircle className="w-4 h-4" />
                          <span>{progressPct > 0 ? 'Continue Learning' : 'Start Course'}</span>
                        </button>

                        {progressPct >= 100 && (
                          <button
                            onClick={() => openCertificate(course.id, course.title)}
                            className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shrink-0"
                          >
                            <Award className="w-4 h-4" />
                            <span>Certificate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 bg-slate-950 rounded-3xl border border-slate-800 p-8 space-y-4">
                <BookOpen className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-xl font-bold text-white">No Enrolled Courses Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Browse our catalog of free and premium courses to start learning today.
                </p>
                <button
                  onClick={() => setActiveView('courses')}
                  className="px-6 py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-xs hover:bg-amber-600 transition-colors"
                >
                  Explore Course Catalog
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CERTIFICATES */}
        {activeTab === 'certificates' && (
          <div className="space-y-6">
            {completedCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {completedCourses.map((course) => (
                  <div key={course.id} className="p-6 rounded-3xl bg-slate-950 border border-amber-500/30 space-y-4 shadow-2xl relative">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-amber-500/20 text-amber-400">
                        <Award className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Verified Completion</span>
                        <h3 className="text-base font-bold text-white">{course.title}</h3>
                        <p className="text-xs text-slate-400">Instructor: {course.instructorName}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => openCertificate(course.id, course.title)}
                      className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                    >
                      <Award className="w-4 h-4" />
                      <span>View & Download Certificate</span>
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-slate-950 rounded-3xl border border-slate-800 p-8 space-y-4">
                <Award className="w-12 h-12 text-slate-600 mx-auto" />
                <h3 className="text-xl font-bold text-white">No Certificates Earned Yet</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Complete 100% of the lessons in any enrolled course to automatically earn your verifiable completion certificate!
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFILE SETTINGS */}
        {activeTab === 'profile' && (
          <form onSubmit={handleProfileSave} className="p-8 rounded-3xl bg-slate-950 border border-slate-800 max-w-xl space-y-4">
            <h3 className="text-xl font-bold font-serif text-white">Edit Profile Details</h3>

            <div className="space-y-1 text-xs font-semibold text-slate-300">
              <label>Full Name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1 text-xs font-semibold text-slate-300">
              <label>Avatar Photo URL</label>
              <input
                type="url"
                value={profileAvatar}
                onChange={(e) => setProfileAvatar(e.target.value)}
                placeholder="https://..."
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1 text-xs font-semibold text-slate-300">
              <label>Bio & Interests</label>
              <textarea
                rows={3}
                value={profileBio}
                onChange={(e) => setProfileBio(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 shadow-lg transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

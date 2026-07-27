import { AnimatePresence, motion } from 'motion/react';
import React, { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sparkles,
  Sun,
  UserCheck,
  UserCheck2,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';

export const Navbar: React.FC = () => {
  const {
    user,
    darkMode,
    toggleDarkMode,
    activeView,
    setActiveView,
    openAuthModal,
    logout,
    switchDemoAccount,
    siteSettings,
  } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [demoMenuOpen, setDemoMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', view: 'home' as const },
    { label: 'Courses', view: 'courses' as const },
    { label: 'Islamic Teachings', view: 'islamic-teachings' as const },
    { label: 'About', view: 'about' as const },
    { label: 'Contact', view: 'contact' as const },
  ];

  const handleNavClick = (view: any) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-colors duration-200">
      {/* Announcement Bar */}
      {siteSettings.announcementText && (
        <div className="bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 text-slate-950 text-xs font-semibold py-1.5 px-4 text-center shadow-inner flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 shrink-0 animate-pulse" />
          <span>{siteSettings.announcementText}</span>
        </div>
      )}

      {/* Main Navbar Bar */}
      <div className="bg-slate-900/95 dark:bg-slate-950/95 border-b border-slate-800/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-amber-500 p-0.5 shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-amber-400" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1.5 font-serif">
                {siteSettings.siteName}
                <span className="text-xs font-sans font-medium px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  v2.0
                </span>
              </span>
              <p className="text-[11px] text-slate-400 font-medium tracking-wide">
                {siteSettings.tagline}
              </p>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.view}
                onClick={() => handleNavClick(link.view)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeView === link.view
                    ? 'text-amber-400 bg-slate-800/80 font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {link.label}
              </button>
            ))}

            {/* Role Dashboards shortcut if logged in */}
            {user && (
              <button
                onClick={() => {
                  if (user.role === 'admin') handleNavClick('admin');
                  else if (user.role === 'instructor') handleNavClick('instructor');
                  else handleNavClick('dashboard');
                }}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  ['dashboard', 'admin', 'instructor'].includes(activeView)
                    ? 'text-amber-400 bg-amber-500/10 border border-amber-500/30 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-amber-400" />
                <span>
                  {user.role === 'admin'
                    ? 'Admin Panel'
                    : user.role === 'instructor'
                    ? 'Instructor Hub'
                    : 'My Dashboard'}
                </span>
              </button>
            )}
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Quick Demo Switcher Menu */}
            <div className="relative">
              <button
                onClick={() => setDemoMenuOpen(!demoMenuOpen)}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 flex items-center gap-1.5 transition-colors shadow-sm"
                title="Quickly switch roles for testing"
              >
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Demo Switcher</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              <AnimatePresence>
                {demoMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-900 border border-slate-700/80 shadow-2xl p-2 z-50 text-xs text-slate-200"
                  >
                    <div className="px-2 py-1.5 border-b border-slate-800 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      Switch Demo Role
                    </div>
                    <button
                      onClick={() => {
                        switchDemoAccount('student');
                        setDemoMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 flex items-center gap-2 mt-1"
                    >
                      <UserCheck2 className="w-4 h-4 text-blue-400" />
                      <div>
                        <div className="font-semibold text-white">Student Demo</div>
                        <div className="text-[10px] text-slate-400">Ali Raza</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        switchDemoAccount('instructor');
                        setDemoMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 flex items-center gap-2"
                    >
                      <BookOpen className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="font-semibold text-white">Instructor Demo</div>
                        <div className="text-[10px] text-slate-400">Ustadh Hamza</div>
                      </div>
                    </button>
                    <button
                      onClick={() => {
                        switchDemoAccount('admin');
                        setDemoMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800 flex items-center gap-2"
                    >
                      <Shield className="w-4 h-4 text-purple-400" />
                      <div>
                        <div className="font-semibold text-white">Admin Demo</div>
                        <div className="text-[10px] text-slate-400">Dr. Tariq Mahmood</div>
                      </div>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-400" />}
            </button>

            {/* Auth Buttons or User Avatar */}
            {!user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Log In
                </button>
                <button
                  onClick={() => openAuthModal('signup')}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 shadow-md shadow-amber-500/20 transition-all transform active:scale-95"
                >
                  Sign Up Free
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-slate-800 transition-colors"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'}
                    alt={user.name}
                    className="w-9 h-9 rounded-full object-cover border-2 border-amber-400/80"
                  />
                  <div className="text-left hidden lg:block">
                    <div className="text-xs font-semibold text-white leading-tight">{user.name}</div>
                    <div className="text-[10px] text-amber-400 font-medium capitalize">{user.role}</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-2 z-50 text-sm text-slate-200"
                    >
                      <div className="px-3 py-2 border-b border-slate-800">
                        <p className="font-semibold text-white">{user.name}</p>
                        <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        <span className="inline-block mt-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Role: {user.role}
                        </span>
                      </div>

                      <div className="py-1">
                        {user.role === 'admin' && (
                          <button
                            onClick={() => {
                              handleNavClick('admin');
                              setUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 flex items-center gap-2.5 text-purple-300"
                          >
                            <Shield className="w-4 h-4 text-purple-400" />
                            <span>Admin Panel</span>
                          </button>
                        )}

                        {user.role === 'instructor' && (
                          <button
                            onClick={() => {
                              handleNavClick('instructor');
                              setUserDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 flex items-center gap-2.5 text-amber-300"
                          >
                            <BookOpen className="w-4 h-4 text-amber-400" />
                            <span>Instructor Dashboard</span>
                          </button>
                        )}

                        <button
                          onClick={() => {
                            handleNavClick('dashboard');
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-800 flex items-center gap-2.5 text-slate-200"
                        >
                          <LayoutDashboard className="w-4 h-4 text-blue-400" />
                          <span>Student Dashboard</span>
                        </button>
                      </div>

                      <div className="pt-1 border-t border-slate-800">
                        <button
                          onClick={() => {
                            logout();
                            setUserDropdownOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-500/10 text-red-400 flex items-center gap-2.5 transition-colors"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-blue-400" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown View */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3 overflow-hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.view}
                    onClick={() => handleNavClick(link.view)}
                    className={`text-left px-4 py-2.5 rounded-xl font-medium text-sm ${
                      activeView === link.view
                        ? 'bg-amber-500/20 text-amber-300 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                {user && (
                  <button
                    onClick={() => {
                      if (user.role === 'admin') handleNavClick('admin');
                      else if (user.role === 'instructor') handleNavClick('instructor');
                      else handleNavClick('dashboard');
                    }}
                    className="text-left px-4 py-2.5 rounded-xl font-medium text-sm text-amber-400 bg-amber-500/10 flex items-center gap-2"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>
                      {user.role === 'admin'
                        ? 'Admin Panel'
                        : user.role === 'instructor'
                        ? 'Instructor Dashboard'
                        : 'My Student Dashboard'}
                    </span>
                  </button>
                )}
              </div>

              {/* Demo Switcher Mobile */}
              <div className="pt-2 border-t border-slate-800">
                <p className="text-xs font-semibold text-amber-400 mb-2">Demo Role Quick Switch:</p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => {
                      switchDemoAccount('student');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1.5 px-2 bg-slate-800 rounded-lg text-xs font-medium text-blue-300 text-center"
                  >
                    Student
                  </button>
                  <button
                    onClick={() => {
                      switchDemoAccount('instructor');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1.5 px-2 bg-slate-800 rounded-lg text-xs font-medium text-amber-300 text-center"
                  >
                    Instructor
                  </button>
                  <button
                    onClick={() => {
                      switchDemoAccount('admin');
                      setMobileMenuOpen(false);
                    }}
                    className="py-1.5 px-2 bg-slate-800 rounded-lg text-xs font-medium text-purple-300 text-center"
                  >
                    Admin
                  </button>
                </div>
              </div>

              {/* Auth state mobile */}
              <div className="pt-3 border-t border-slate-800">
                {!user ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => {
                        openAuthModal('login');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full py-2.5 bg-slate-800 text-white font-semibold rounded-xl text-center text-sm"
                    >
                      Log In
                    </button>
                    <button
                      onClick={() => {
                        openAuthModal('signup');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full py-2.5 bg-amber-500 text-slate-950 font-bold rounded-xl text-center text-sm"
                    >
                      Sign Up
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-9 h-9 rounded-full object-cover border-2 border-amber-400"
                      />
                      <div>
                        <div className="text-sm font-semibold text-white">{user.name}</div>
                        <div className="text-xs text-amber-400 capitalize">{user.role}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="px-3 py-1.5 bg-red-500/20 text-red-400 rounded-lg text-xs font-semibold"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

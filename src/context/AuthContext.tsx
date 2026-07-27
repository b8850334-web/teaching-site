import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_SITE_SETTINGS, INITIAL_USERS } from '../data/mockData';
import { SiteSettings, User, UserRole } from '../types';

export type ActiveView = 'home' | 'courses' | 'islamic-teachings' | 'about' | 'contact' | 'dashboard' | 'admin' | 'instructor';

interface AuthContextType {
  user: User | null;
  token: string | null;
  darkMode: boolean;
  toggleDarkMode: () => void;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  authModalOpen: boolean;
  authModalMode: 'login' | 'signup' | 'forgot';
  openAuthModal: (mode?: 'login' | 'signup' | 'forgot') => void;
  closeAuthModal: () => void;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, pass: string, role: UserRole) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchDemoAccount: (role: UserRole) => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  completeLesson: (courseId: string, lessonId: string) => void;
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: Partial<SiteSettings>) => Promise<void>;
  toasts: Array<{ id: string; title: string; description?: string; type: 'success' | 'error' | 'info' | 'warning' }>;
  addToast: (title: string, description?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  selectedCourseForDetail: string | null; // courseId
  openCourseDetail: (courseId: string) => void;
  closeCourseDetail: () => void;
  selectedCourseForPlayer: { courseId: string; lessonId?: string } | null;
  openLessonPlayer: (courseId: string, lessonId?: string) => void;
  closeLessonPlayer: () => void;
  certificateModalData: { courseId: string; courseTitle: string; studentName: string; issueDate: string } | null;
  openCertificate: (courseId: string, courseTitle: string) => void;
  closeCertificate: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('ilm_theme') === 'dark';
  });

  // User Auth State
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ilm_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    // Default logged in as student for seamless initial exploration
    return INITIAL_USERS.find((u) => u.role === 'student') || null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('ilm_token') || (user ? `mock-jwt-token-${user.id}` : null);
  });

  // View Navigation
  const [activeView, setActiveView] = useState<ActiveView>('home');

  // Modals
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState<string | null>(null);
  const [selectedCourseForPlayer, setSelectedCourseForPlayer] = useState<{ courseId: string; lessonId?: string } | null>(null);
  const [certificateModalData, setCertificateModalData] = useState<{ courseId: string; courseTitle: string; studentName: string; issueDate: string } | null>(null);

  // Settings & Toasts
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(INITIAL_SITE_SETTINGS);
  const [toasts, setToasts] = useState<Array<{ id: string; title: string; description?: string; type: 'success' | 'error' | 'info' | 'warning' }>>([]);

  // Apply Theme class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('ilm_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('ilm_theme', 'light');
    }
  }, [darkMode]);

  // Sync user with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('ilm_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('ilm_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('ilm_token', token);
    } else {
      localStorage.removeItem('ilm_token');
    }
  }, [token]);

  // Load backend site settings on mount
  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.siteName) {
          setSiteSettings(data);
        }
      })
      .catch(() => {
        // Fallback to local initial
      });
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const addToast = (title: string, description?: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    setToasts((prev) => [...prev, { id, title, description, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const openAuthModal = (mode: 'login' | 'signup' | 'forgot' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const login = async (email: string, pass: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.message || 'Login failed' };
      }
      setUser(data.user);
      setToken(data.token);
      closeAuthModal();
      addToast('Welcome back!', `Signed in as ${data.user.name}`, 'success');
      return { success: true };
    } catch (err) {
      // Local fallback in case server issue
      const found = INITIAL_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (found) {
        setUser(found);
        setToken(`mock-token-${found.id}`);
        closeAuthModal();
        addToast('Welcome back!', `Signed in as ${found.name}`, 'success');
        return { success: true };
      }
      return { success: false, error: 'Network error or user not found' };
    }
  };

  const signup = async (name: string, email: string, pass: string, role: UserRole) => {
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password: pass, role }),
      });
      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.message || 'Signup failed' };
      }
      setUser(data.user);
      setToken(data.token);
      closeAuthModal();
      addToast('Account created!', `Welcome to Ilm Ki Dunya, ${data.user.name}`, 'success');
      return { success: true };
    } catch (err) {
      const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        role,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250',
        bio: 'New member at Ilm Ki Dunya.',
        enrolledCourses: [],
        completedLessons: {},
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      setToken(`mock-token-${newUser.id}`);
      closeAuthModal();
      addToast('Account created!', `Welcome, ${name}!`, 'success');
      return { success: true };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setActiveView('home');
    addToast('Signed out', 'You have been logged out successfully', 'info');
  };

  const switchDemoAccount = (role: UserRole) => {
    const found = INITIAL_USERS.find((u) => u.role === role);
    if (found) {
      setUser(found);
      setToken(`mock-jwt-token-${found.id}`);
      closeAuthModal();
      if (role === 'admin') setActiveView('admin');
      else if (role === 'instructor') setActiveView('instructor');
      else setActiveView('dashboard');
      addToast(`Switched Demo Role`, `Logged in as ${role.toUpperCase()}: ${found.name}`, 'success');
    }
  };

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);

    try {
      await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      addToast('Profile Updated', 'Your account settings have been saved', 'success');
    } catch (e) {
      addToast('Profile Updated', 'Saved locally', 'success');
    }
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    if (!user) return;
    const currentCompleted = user.completedLessons[courseId] || [];
    if (!currentCompleted.includes(lessonId)) {
      const newCompleted = [...currentCompleted, lessonId];
      const updatedUser: User = {
        ...user,
        completedLessons: {
          ...user.completedLessons,
          [courseId]: newCompleted,
        },
      };
      setUser(updatedUser);
      addToast('Lesson Completed! 🎉', 'Your progress has been recorded', 'success');
    }
  };

  const updateSiteSettings = async (settings: Partial<SiteSettings>) => {
    const updated = { ...siteSettings, ...settings };
    setSiteSettings(updated);
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      addToast('Settings Saved', 'Site content updated dynamically', 'success');
    } catch (e) {
      addToast('Settings Saved', 'Updated locally', 'success');
    }
  };

  const openCourseDetail = (courseId: string) => setSelectedCourseDetail(courseId);
  const setSelectedCourseDetail = (courseId: string | null) => setSelectedCourseForDetail(courseId);
  const closeCourseDetail = () => setSelectedCourseForDetail(null);

  const openLessonPlayer = (courseId: string, lessonId?: string) => {
    setSelectedCourseForPlayer({ courseId, lessonId });
  };
  const closeLessonPlayer = () => setSelectedCourseForPlayer(null);

  const openCertificate = (courseId: string, courseTitle: string) => {
    if (!user) return;
    setCertificateModalData({
      courseId,
      courseTitle,
      studentName: user.name,
      issueDate: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    });
  };
  const closeCertificate = () => setCertificateModalData(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        darkMode,
        toggleDarkMode,
        activeView,
        setActiveView,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        signup,
        logout,
        switchDemoAccount,
        updateProfile,
        completeLesson,
        siteSettings,
        updateSiteSettings,
        toasts,
        addToast,
        removeToast,
        selectedCourseForDetail,
        openCourseDetail,
        closeCourseDetail,
        selectedCourseForPlayer,
        openLessonPlayer,
        closeLessonPlayer,
        certificateModalData,
        openCertificate,
        closeCertificate,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

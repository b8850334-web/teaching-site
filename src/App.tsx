import React from 'react';
import { AboutSection } from './components/AboutSection';
import { AuthModals } from './components/AuthModals';
import { CertificateModal } from './components/CertificateModal';
import { ContactSection } from './components/ContactSection';
import { CourseDetailModal } from './components/CourseDetailModal';
import { CoursesSection } from './components/CoursesSection';
import { AdminPanel } from './components/dashboards/AdminPanel';
import { InstructorDashboard } from './components/dashboards/InstructorDashboard';
import { StudentDashboard } from './components/dashboards/StudentDashboard';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { IslamicTeachingsSection } from './components/IslamicTeachingsSection';
import { LessonPlayerModal } from './components/LessonPlayerModal';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ToastContainer } from './components/Toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CourseProvider } from './context/CourseContext';

function MainAppContent() {
  const { activeView } = useAuth();

  return (
    <div className="min-h-screen bg-[#0B1221] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Header */}
      <Navbar />

      {/* Main View Area (Single Page View Switcher) */}
      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <Hero />
            <CoursesSection />
            <AboutSection />
            <TestimonialsSection />
            <ContactSection />
          </>
        )}

        {activeView === 'courses' && <CoursesSection />}
        {activeView === 'islamic-teachings' && <IslamicTeachingsSection />}
        {activeView === 'about' && <AboutSection />}
        {activeView === 'contact' && <ContactSection />}
        {activeView === 'dashboard' && <StudentDashboard />}
        {activeView === 'instructor' && <InstructorDashboard />}
        {activeView === 'admin' && <AdminPanel />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals & Overlays */}
      <AuthModals />
      <CourseDetailModal />
      <LessonPlayerModal />
      <CertificateModal />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CourseProvider>
        <MainAppContent />
      </CourseProvider>
    </AuthProvider>
  );
}

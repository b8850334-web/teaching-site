import React, { useState } from 'react';
import { BookOpen, Facebook, Globe, Linkedin, Mail, MapPin, Phone, Send, Twitter, Youtube } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';

export const Footer: React.FC = () => {
  const { siteSettings, setActiveView, addToast } = useAuth();
  const { categories, setSelectedCategory } = useCourses();
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      addToast('Invalid Email', 'Please provide a valid email address.', 'warning');
      return;
    }
    addToast('Subscribed! 🎉', 'Thank you for joining the Ilm Ki Dunya newsletter.', 'success');
    setNewsletterEmail('');
  };

  const handleCategoryClick = (catName: string) => {
    setSelectedCategory(catName);
    setActiveView('courses');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1221] text-slate-300 border-t border-slate-800/80 pt-16 pb-12 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-amber-500 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <span className="font-extrabold text-2xl tracking-tight text-white font-serif">
                {siteSettings.siteName}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteSettings.heroSubtext}
            </p>

            {/* Contact details */}
            <div className="space-y-2 pt-2 text-xs text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteSettings.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteSettings.contactPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{siteSettings.location}</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider text-amber-400">Quick Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => setActiveView('home')} className="hover:text-amber-400 transition-colors">
                  Home Page
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('courses')} className="hover:text-amber-400 transition-colors">
                  Browse Courses
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('about')} className="hover:text-amber-400 transition-colors">
                  About Ilm Ki Dunya
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('contact')} className="hover:text-amber-400 transition-colors">
                  Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => setActiveView('dashboard')} className="hover:text-amber-400 transition-colors">
                  Student Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Categories */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider text-amber-400">Popular Subjects</h4>
            <ul className="space-y-2 text-sm">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <button onClick={() => handleCategoryClick(cat.name)} className="hover:text-amber-400 transition-colors text-left">
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider text-amber-400">Stay Connected</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to get notified about new courses, scholarships, and free learning resources.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg flex items-center justify-center transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              {siteSettings.facebookUrl && (
                <a
                  href={siteSettings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-400 rounded-lg transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {siteSettings.twitterUrl && (
                <a
                  href={siteSettings.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-400 rounded-lg transition-colors"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {siteSettings.linkedinUrl && (
                <a
                  href={siteSettings.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-400 rounded-lg transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {siteSettings.youtubeUrl && (
                <a
                  href={siteSettings.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 bg-slate-900 hover:bg-amber-500 hover:text-slate-950 text-slate-400 rounded-lg transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {siteSettings.siteName}. All rights reserved. Built for learners worldwide.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveView('about')} className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => setActiveView('about')} className="hover:text-slate-300 transition-colors">
              Terms of Service
            </button>
            <button onClick={() => setActiveView('contact')} className="hover:text-slate-300 transition-colors">
              Help Center
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

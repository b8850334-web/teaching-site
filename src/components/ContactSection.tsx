import { motion } from 'motion/react';
import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, Phone, Send, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ContactSection: React.FC = () => {
  const { siteSettings, addToast } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      addToast('Missing information', 'Please fill in your name, email, and message.', 'warning');
      return;
    }
    addToast('Message Sent! ✉️', 'Thank you for contacting Ilm Ki Dunya. Our support team will reply within 24 hours.', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const faqs = [
    {
      q: 'Are certificates provided upon course completion?',
      a: 'Yes! Every student who completes 100% of the lessons in an approved course receives a verifiable digital certificate with a unique serial number.',
    },
    {
      q: 'Is there a fee to sign up or browse courses?',
      a: 'Signing up and exploring courses on Ilm Ki Dunya is completely free. We offer both free masterclasses and affordable premium courses.',
    },
    {
      q: 'How can I apply to become an instructor on Ilm Ki Dunya?',
      a: 'Create a free account with the "Instructor" role during signup or contact our team directly. Once verified by the admin team, you can publish courses immediately.',
    },
    {
      q: 'Can I access lessons on mobile devices?',
      a: 'Absolutely! Our single-page application is fully responsive on mobile phones, tablets, and desktop computers.',
    },
  ];

  return (
    <section className="py-20 bg-[#0B1221] text-white transition-colors duration-200 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-serif">Contact & Support</h2>
          <p className="text-sm text-slate-400">
            Have questions about course enrollments, instructor applications, or platform features? We're here to help!
          </p>
        </div>

        {/* Contact Form + Info Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-[#0F172A] border border-slate-800 space-y-4">
              <h3 className="font-extrabold text-lg text-white font-serif">Contact Details</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Reach out to our support desk or visit our main learning hub in Lahore, Pakistan.
              </p>

              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800/80 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium">Email Support</span>
                    <p className="font-bold text-white mt-0.5">{siteSettings.contactEmail}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800/80 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium">Phone / WhatsApp</span>
                    <p className="font-bold text-white mt-0.5">{siteSettings.contactPhone}</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#0B1221] border border-slate-800/80 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 font-medium">Head Office Location</span>
                    <p className="font-bold text-white mt-0.5">{siteSettings.location}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Support Guarantee */}
            <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-950 to-slate-900 border border-blue-800/50 space-y-2">
              <div className="flex items-center gap-2 text-amber-400 text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Dedicated Student Help Desk</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Our support advisors review and answer inquiries within 24 hours. For urgent course access issues, please include your registered email.
              </p>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
              <h3 className="text-xl font-bold font-serif text-white">Send Us a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 text-xs font-semibold text-slate-300">
                  <label>Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ali Raza"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="space-y-1 text-xs font-semibold text-slate-300">
                  <label>Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="ali@example.com"
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs font-semibold text-slate-300">
                <label>Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. Course Enrollment Query"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="space-y-1 text-xs font-semibold text-slate-300">
                <label>Your Message *</label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we assist you?"
                  className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="space-y-6 pt-10 border-t border-slate-800">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-2xl font-bold font-serif text-white">Frequently Asked Questions</h3>
            <p className="text-xs text-slate-400 mt-1">Quick answers to common questions about Ilm Ki Dunya.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left p-4 flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-white hover:text-amber-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180 text-amber-400' : 'text-slate-500'}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 pt-0 text-xs text-slate-300 leading-relaxed border-t border-slate-800/50">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

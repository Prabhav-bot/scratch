import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Zap, Copy, Check } from 'lucide-react';

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ContactProps {
  darkMode: boolean;
}

export const Contact: React.FC<ContactProps> = ({ darkMode }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
      return;
    }

    setStatus("sending");
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("Ssrivastav263@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-3">
          <Mail size={14} />
          Communication Channel
        </div>
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Get In Touch
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Side: Contact Information Cards */}
        <div className="md:col-span-5 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-4">
            
            {/* Email Card with Copy Option */}
            <div 
              className={`p-4 rounded-2xl border flex items-center justify-between transition-all duration-300 ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-gray-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
              }`}
            >
              <a href="mailto:Ssrivastav263@gmail.com" className="flex items-center gap-3.5 overflow-hidden group">
                <div className="p-2.5 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30 group-hover:scale-105 transition-transform">
                  <Mail size={20} />
                </div>
                <div className="overflow-hidden">
                  <span className="text-xs text-slate-400 uppercase font-mono block">Direct Email</span>
                  <span className="text-sm font-semibold truncate block group-hover:text-[#00f2fe] transition-colors">
                    Ssrivastav263@gmail.com
                  </span>
                </div>
              </a>

              <button
                onClick={copyEmail}
                title="Copy email to clipboard"
                className={`p-2 rounded-lg border text-slate-400 transition-colors ${
                  darkMode ? 'border-slate-800 bg-slate-950 hover:text-[#00f2fe]' : 'border-slate-200 bg-slate-50 hover:text-slate-900'
                }`}
              >
                {copiedEmail ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Phone Card */}
            <a 
              href="tel:+917007434638"
              className={`p-4 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 hover:scale-[1.01] ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-gray-300 hover:border-[#00f2fe]/40' : 'bg-white border-slate-200 text-slate-700 hover:border-[#4facfe]/40 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-[#4facfe]/10 text-[#4facfe] border border-[#4facfe]/30">
                <Phone size={20} />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-mono block">Phone / WhatsApp</span>
                <span className="text-sm font-semibold block">+91 70074 34638</span>
              </div>
            </a>

            {/* Location Card */}
            <div 
              className={`p-4 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-gray-300' : 'bg-white border-slate-200 text-slate-700 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30">
                <MapPin size={20} />
              </div>
              <div>
                <span className="text-xs text-slate-400 uppercase font-mono block">Location</span>
                <span className="text-sm font-semibold block">Lucknow, Uttar Pradesh, IN</span>
              </div>
            </div>

            {/* LinkedIn Card */}
            <a 
              href="https://linkedin.com/in/prabhavsrivastav" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`p-4 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 hover:scale-[1.01] ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-gray-300 hover:border-[#00f2fe]/40' : 'bg-white border-slate-200 text-slate-700 hover:border-[#4facfe]/40 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30">
                <LinkedinIcon size={20} />
              </div>
              <div className="overflow-hidden">
                <span className="text-xs text-slate-400 uppercase font-mono block">Professional Profile</span>
                <span className="text-sm font-semibold truncate block">linkedin.com/in/prabhavsrivastav</span>
              </div>
            </a>

            {/* GitHub Card */}
            <a 
              href="https://github.com/Prabhav-bot" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`p-4 rounded-2xl border flex items-center gap-3.5 transition-all duration-300 hover:scale-[1.01] ${
                darkMode ? 'bg-slate-900/60 border-slate-800 text-gray-300 hover:border-[#00f2fe]/40' : 'bg-white border-slate-200 text-slate-700 hover:border-[#4facfe]/40 shadow-sm'
              }`}
            >
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30">
                <GithubIcon size={20} />
              </div>
              <div className="overflow-hidden">
                <span className="text-xs text-slate-400 uppercase font-mono block">Source Code Repository</span>
                <span className="text-sm font-semibold truncate block">github.com/Prabhav-bot</span>
              </div>
            </a>

          </div>

          {/* Quick Availability Notice */}
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 mb-1">
              <Zap size={13} />
              <span>Available for Full-Time & High-Impact Roles</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Open to full-stack, AI engineering, and 3D geospatial positions across India and remote opportunities worldwide.
            </p>
          </div>
        </div>

        {/* Right Side: Message Submission Form */}
        <div className="md:col-span-7">
          <form 
            onSubmit={handleSubmit}
            className={`p-6 md:p-8 rounded-2xl border h-full flex flex-col justify-between transition-all duration-300 ${
              darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
            } border-slate-700/30 shadow-xl`}
          >
            <div className="flex flex-col gap-4">
              <div>
                <h3 className={`text-xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Let's discuss project collaborations or engineering opportunities.</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-slate-400">Name *</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your Name"
                    className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all duration-300 ${
                      darkMode 
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-[#00f2fe]/80 focus:ring-1 focus:ring-[#00f2fe]/80' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-[#4facfe]/80 focus:ring-1 focus:ring-[#4facfe]/80'
                    }`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-slate-400">Email Address *</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="yourname@domain.com"
                    className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all duration-300 ${
                      darkMode 
                        ? 'bg-slate-950 border-slate-800 text-white focus:border-[#00f2fe]/80 focus:ring-1 focus:ring-[#00f2fe]/80' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-[#4facfe]/80 focus:ring-1 focus:ring-[#4facfe]/80'
                    }`}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-semibold text-slate-400">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Full-Stack Opportunity / Project Inquiry"
                  className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all duration-300 ${
                    darkMode 
                      ? 'bg-slate-950 border-slate-800 text-white focus:border-[#00f2fe]/80' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-[#4facfe]/80'
                  }`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-slate-400">Message *</label>
                <textarea 
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Share details about your requirements, project scope, or opportunity..."
                  className={`px-4 py-2.5 rounded-xl border text-sm focus:outline-none transition-all duration-300 resize-none ${
                    darkMode 
                      ? 'bg-slate-950 border-slate-800 text-white focus:border-[#00f2fe]/80' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-[#4facfe]/80'
                  }`}
                />
              </div>
            </div>

            {/* Submission Status Alerts & Action Button */}
            <div className="mt-6 flex flex-col gap-3">
              {status === "success" && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-xs font-semibold animate-fade-in">
                  <CheckCircle size={16} />
                  <span>Message sent successfully! Prabhav will respond to your email promptly.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 text-xs font-semibold animate-fade-in">
                  <AlertCircle size={16} />
                  <span>Please fill out all required fields (*) before submitting.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className={`w-full py-3.5 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 transform active:scale-95 ${
                  status === "sending"
                    ? "bg-slate-800 text-slate-500 border border-slate-750 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#00f2fe] to-[#4facfe] hover:from-[#4facfe] hover:to-[#10b981] text-slate-950 shadow-[0_0_15px_rgba(0,242,254,0.3)] hover:scale-[1.01]"
                }`}
              >
                {status === "sending" ? (
                  <span>Transmitting message...</span>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
};

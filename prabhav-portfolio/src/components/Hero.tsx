import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ChevronDown, Cpu, Terminal, FileText, Check, Copy, Code2 } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface HeroProps {
  darkMode: boolean;
  onOpenResume?: () => void;
}

const titles = [
  "Full-stack Developer Trainee",
  "3D Geospatial & Cesium.js Specialist",
  "AI & GenAI Solutions Engineer",
  "Cybersecurity & Threat Intelligence Dev"
];

export const Hero: React.FC<HeroProps> = ({ darkMode, onOpenResume }) => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const fullText = titles[titleIndex];

    const handleType = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTypingSpeed(2200);
          setIsDeleting(true);
        } else {
          setTypingSpeed(70);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(450);
        } else {
          setTypingSpeed(35);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, typingSpeed]);

  const copyEmail = () => {
    navigator.clipboard.writeText("Ssrivastav263@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="home" className="relative min-h-[92vh] flex flex-col justify-center items-center px-4 overflow-hidden pt-24 pb-16">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-[#00f2fe]/15 to-[#4facfe]/15 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#10b981]/10 to-[#4facfe]/15 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      {/* Cyber Grid Background */}
      <div className={`absolute inset-0 -z-20 transition-colors duration-500 ${darkMode ? 'cyber-grid' : 'cyber-grid-light'}`} />

      {/* Main Hero Container */}
      <div className={`w-full max-w-4xl p-8 md:p-12 rounded-3xl shadow-2xl transition-all duration-300 relative ${
        darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
      } border border-slate-700/30`}>
        
        {/* Top Badges: Available for roles + Graduate status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#00f2fe]/10 border border-[#00f2fe]/30 text-[#00f2fe]">
            <Cpu size={13} />
            Full-Stack Developer Trainee
          </div>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Open to Engineering Opportunities
          </div>
        </div>

        {/* Hero Name & Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#10b981] bg-clip-text text-transparent">
          PRABHAV
        </h1>

        {/* Dynamic Typing Title */}
        <div className="h-9 md:h-11 mb-6 flex items-center">
          <span className="text-xl md:text-2xl font-mono text-emerald-400 font-semibold flex items-center gap-2">
            <Terminal size={22} className="text-[#00f2fe] flex-shrink-0" />
            <span className="truncate">{currentText}</span>
            <span className="w-2 h-6 bg-emerald-400 animate-pulse" />
          </span>
        </div>

        {/* Official Professional Summary from Resume */}
        <p className={`text-base md:text-lg leading-relaxed mb-8 text-left ${darkMode ? 'text-gray-300' : 'text-slate-700'}`}>
          Recent <span className="font-semibold text-white dark:text-white">Bachelor of Technology in Computer Science & Engineering graduate</span> with comprehensive full-stack engineering experience across <span className="text-[#00f2fe] font-medium">AI integrations</span>, <span className="text-[#4facfe] font-medium">3D geospatial visualization</span>, and <span className="text-[#10b981] font-medium">cybersecurity platforms</span>. Proven track record in architecting high-performance web applications, building complex rendering pipelines with Cesium.js, and deploying end-to-end enterprise management systems. Adept at bridging frontend aesthetics with scalable backend architecture to deliver secure, production-grade digital solutions.
        </p>

        {/* Engineering Highlights Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <div className={`p-3 rounded-2xl border text-center ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block text-xl font-bold font-mono text-[#00f2fe]">B.Tech</span>
            <span className="text-[11px] text-slate-400 font-medium">CSE Graduate</span>
          </div>
          <div className={`p-3 rounded-2xl border text-center ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block text-xl font-bold font-mono text-emerald-400">Cesium.js</span>
            <span className="text-[11px] text-slate-400 font-medium">3D Geospatial</span>
          </div>
          <div className={`p-3 rounded-2xl border text-center ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block text-xl font-bold font-mono text-cyan-400">ARGUS</span>
            <span className="text-[11px] text-slate-400 font-medium">Cybersecurity</span>
          </div>
          <div className={`p-3 rounded-2xl border text-center ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
            <span className="block text-xl font-bold font-mono text-purple-400">GPT-4 / Llama</span>
            <span className="text-[11px] text-slate-400 font-medium">AI & GenAI</span>
          </div>
        </div>

        {/* Contact Info Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mb-8 text-sm">
          <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}>
            <MapPin className="text-[#00f2fe] flex-shrink-0" size={17} />
            <span className="truncate text-xs md:text-sm">Lucknow, Uttar Pradesh, IN</span>
          </div>
          
          <button 
            onClick={copyEmail}
            title="Click to copy email"
            className={`flex items-center justify-between gap-2 p-3 rounded-xl border transition-all text-left group ${
              darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300 hover:border-[#00f2fe]/60' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#4facfe]/60'
            }`}
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <Mail className="text-[#00f2fe] flex-shrink-0" size={17} />
              <span className="truncate text-xs md:text-sm">Ssrivastav263@gmail.com</span>
            </div>
            {copiedEmail ? (
              <Check size={14} className="text-emerald-400 flex-shrink-0" />
            ) : (
              <Copy size={14} className="text-slate-500 group-hover:text-[#00f2fe] flex-shrink-0" />
            )}
          </button>

          <a href="tel:+917007434638" className={`flex items-center gap-3 p-3 rounded-xl border transition-all hover:border-[#00f2fe]/60 ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
          }`}>
            <Phone className="text-[#00f2fe] flex-shrink-0" size={17} />
            <span className="text-xs md:text-sm">+91 70074 34638</span>
          </a>
        </div>

        {/* Action Buttons & Socials */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800/50">
          
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a 
              href="#experience" 
              className="px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-[#00f2fe] to-[#4facfe] hover:from-[#4facfe] hover:to-[#10b981] text-slate-950 transition-all duration-300 transform hover:scale-[1.02] shadow-[0_0_15px_rgba(0,242,254,0.3)] flex items-center gap-2"
            >
              <Code2 size={16} />
              <span>Explore Work</span>
            </a>

            {onOpenResume ? (
              <button 
                onClick={onOpenResume}
                className={`px-5 py-3 rounded-xl font-semibold text-sm border transition-all duration-300 flex items-center gap-2 ${
                  darkMode ? 'border-slate-700 text-gray-200 hover:bg-slate-800 hover:border-[#00f2fe]/50' : 'border-slate-300 text-slate-800 hover:bg-slate-100 hover:border-slate-400'
                }`}
              >
                <FileText size={16} className="text-[#00f2fe]" />
                <span>View Resume</span>
              </button>
            ) : (
              <a 
                href="#contact" 
                className={`px-5 py-3 rounded-xl font-semibold text-sm border transition-all duration-300 ${
                  darkMode ? 'border-slate-700 text-gray-200 hover:bg-slate-800 hover:border-slate-500' : 'border-slate-300 text-slate-800 hover:bg-slate-100'
                }`}
              >
                Let's Talk
              </a>
            )}
          </div>

          <div className="flex items-center gap-3">
            <a 
              href="https://linkedin.com/in/prabhavsrivastav" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="LinkedIn Profile"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-105 ${
                darkMode ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-gray-300 hover:text-[#00f2fe] hover:border-[#00f2fe]/40' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-[#4facfe]'
              }`}
            >
              <LinkedinIcon size={19} />
            </a>
            
            <a 
              href="https://github.com/Prabhav-bot" 
              target="_blank" 
              rel="noopener noreferrer" 
              title="GitHub Profile"
              className={`p-3 rounded-xl border transition-all duration-300 hover:scale-105 ${
                darkMode ? 'border-slate-800 bg-slate-900/60 hover:bg-slate-800 text-gray-300 hover:text-[#00f2fe] hover:border-[#00f2fe]/40' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-[#4facfe]'
              }`}
            >
              <GithubIcon size={19} />
            </a>
          </div>

        </div>

      </div>

      <a href="#experience" className="mt-8 animate-bounce text-slate-500 hover:text-[#00f2fe] transition-colors" title="Scroll down">
        <ChevronDown size={28} />
      </a>
    </section>
  );
};

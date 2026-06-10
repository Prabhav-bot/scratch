import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ChevronDown, Sparkles, Terminal } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide-icon">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide-icon">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface HeroProps {
  darkMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ darkMode }) => {
  const titles = [
    "Full-Stack Developer Intern",
    "Geospatial Engineering Specialist",
    "AI Integration Developer",
    "Cybersecurity Enthusiast"
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fullText = titles[titleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at full text
          setTypingSpeed(2000); // Wait 2s
          setIsDeleting(true);
        } else {
          setTypingSpeed(80);
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(500); // Pause before next
        } else {
          setTypingSpeed(40);
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex, titles, typingSpeed]);

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-center items-center px-4 overflow-hidden pt-20">
      {/* Decorative Interactive Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-tr from-[#00f2fe]/10 to-[#4facfe]/10 rounded-full blur-3xl -z-10 animate-pulse pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-[#10b981]/5 to-[#4facfe]/15 rounded-full blur-3xl -z-10 pointer-events-none" />
      
      {/* Dynamic Cyber Grid Overlay */}
      <div className={`absolute inset-0 -z-20 transition-colors duration-500 ${darkMode ? 'cyber-grid' : 'cyber-grid-light'}`} />

      {/* Main Content Card (Glassmorphism) */}
      <div className={`w-full max-w-4xl p-8 md:p-12 rounded-2xl shadow-2xl transition-all duration-300 ${
        darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
      } border border-slate-700/30`}>
        
        {/* Decorative Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#00f2fe]/10 border border-[#00f2fe]/30 text-[#00f2fe] mb-6 animate-pulse">
          <Sparkles size={12} />
          Welcome to my portfolio
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-2 bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#10b981] bg-clip-text text-transparent">
          PRABHAV
        </h1>

        {/* Dynamic Typing Title */}
        <div className="h-8 md:h-10 mb-8 flex items-center justify-center">
          <span className="text-xl md:text-2xl font-mono text-emerald-400 font-semibold flex items-center gap-2">
            <Terminal size={20} className="text-[#00f2fe]" />
            <span>{currentText}</span>
            <span className="w-2 h-6 bg-emerald-400 animate-ping">|</span>
          </span>
        </div>

        <p className={`text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
          Passionate final-year Computer Science student with a robust foundation in software development, 
          algorithms, and full-stack engineering. Currently contributing as a <span className="font-semibold text-[#00f2fe]">Full-stack Developer Intern</span>, 
          applying technical expertise in AI, Geospatial data, and Cybersecurity to build innovative, real-world solutions.
        </p>

        {/* Contact Info Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto mb-10 text-sm">
          <div className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300 hover:border-[#00f2fe]/50' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#4facfe]/50'
          }`}>
            <MapPin className="text-[#00f2fe] flex-shrink-0" size={18} />
            <span className="truncate">Lucknow, Uttar Pradesh, IN</span>
          </div>
          
          <a href="mailto:Ssrivastav263@gmail.com" className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300 hover:border-[#00f2fe]/50' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#4facfe]/50'
          }`}>
            <Mail className="text-[#00f2fe] flex-shrink-0" size={18} />
            <span className="truncate">Ssrivastav263@gmail.com</span>
          </a>

          <a href="tel:+917007434638" className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.02] ${
            darkMode ? 'bg-slate-900/60 border-slate-800/80 text-gray-300 hover:border-[#00f2fe]/50' : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#4facfe]/50'
          }`}>
            <Phone className="text-[#00f2fe] flex-shrink-0" size={18} />
            <span>+91 70074 34638</span>
          </a>
        </div>

        {/* Call to Actions & Social Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          <a href="#experience" className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-[#00f2fe] to-[#4facfe] hover:from-[#4facfe] hover:to-[#10b981] text-slate-950 transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(0,242,254,0.3)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]">
            Explore Experience
          </a>
          
          <a href="#contact" className={`w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-sm border transition-all duration-300 transform hover:scale-105 ${
            darkMode ? 'border-slate-700 text-gray-300 hover:bg-slate-800/50 hover:border-slate-500' : 'border-slate-300 text-slate-700 hover:bg-slate-100 hover:border-slate-400'
          }`}>
            Let's Talk
          </a>

          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <a href="https://linkedin.com/in/prabhavsrivastav" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              darkMode ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 hover:border-[#00f2fe]/50 text-gray-300 hover:text-[#00f2fe]' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-[#4facfe]/50 text-slate-700 hover:text-[#4facfe]'
            }`}>
              <LinkedinIcon size={20} />
            </a>
            
            <a href="https://github.com/Prabhav-bot" target="_blank" rel="noopener noreferrer" className={`p-3 rounded-full border transition-all duration-300 hover:scale-110 ${
              darkMode ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 hover:border-[#00f2fe]/50 text-gray-300 hover:text-[#00f2fe]' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-[#4facfe]/50 text-slate-700 hover:text-[#4facfe]'
            }`}>
              <GithubIcon size={20} />
            </a>
          </div>
        </div>
      </div>

      <a href="#experience" className="absolute bottom-8 animate-bounce transition-colors duration-300 text-slate-500 hover:text-[#00f2fe]">
        <ChevronDown size={32} />
      </a>
    </section>
  );
};

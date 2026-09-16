import { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { ResumeModal } from './components/ResumeModal';
import { DevTerminal } from './components/DevTerminal';
import { Sun, Moon, Menu, X, Terminal, FileText, ArrowUp, Code2 } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Initialize and track theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Track page scroll progress and back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ];

  const handleTerminalNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 relative ${
      darkMode ? 'bg-[#0a0b10] text-gray-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Top Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#10b981] z-[70] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Responsive Header Navbar */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        darkMode 
          ? 'bg-[#0a0b10]/85 border-slate-800/80 backdrop-blur-md' 
          : 'bg-white/85 border-slate-200 backdrop-blur-md'
      }`}>
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-slate-950 transition-transform duration-300 group-hover:rotate-12 shadow-[0_0_12px_rgba(0,242,254,0.3)]">
              <Terminal size={18} />
            </div>
            <div className="flex flex-col">
              <span className={`font-mono font-bold tracking-wider text-base transition-colors duration-300 leading-none ${
                darkMode ? 'text-white group-hover:text-[#00f2fe]' : 'text-slate-900 group-hover:text-[#4facfe]'
              }`}>
                PRABHAV
              </span>
              <span className="text-[10px] font-mono text-slate-400">Full-Stack Dev</span>
            </div>
          </a>

          {/* Desktop Navigation Link Items */}
          <nav className="hidden md:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 hover:text-[#00f2fe] ${
                  darkMode 
                    ? 'text-slate-300 hover:bg-slate-900/80' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Utility Tools: Resume Button + Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Resume Button */}
            <button
              onClick={() => setResumeOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border border-[#00f2fe]/40 text-[#00f2fe] bg-[#00f2fe]/10 hover:bg-[#00f2fe]/20 transition-all shadow-[0_0_10px_rgba(0,242,254,0.15)]"
            >
              <FileText size={14} />
              <span>Resume</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'border-slate-800 bg-slate-900/80 text-yellow-400 hover:border-[#00f2fe]/40' 
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:border-[#4facfe]/40'
              }`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-xl border md:hidden transition-colors duration-300 ${
                darkMode ? 'border-slate-800 hover:bg-slate-850 text-white' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
              }`}
              title="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t py-4 px-6 flex flex-col gap-3 animate-fade-in ${
            darkMode ? 'bg-[#0a0b10] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-semibold tracking-wide py-2 px-3 rounded-xl transition-all duration-200 hover:text-[#00f2fe] ${
                  darkMode 
                    ? 'text-slate-300 hover:bg-slate-900/60' 
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setResumeOpen(true);
              }}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-bold bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 mt-2"
            >
              <FileText size={15} />
              <span>View Full Resume</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Page Content */}
      <main>
        <Hero darkMode={darkMode} onOpenResume={() => setResumeOpen(true)} />
        <Experience darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Education darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Developer Terminal CLI Widget */}
      <DevTerminal 
        darkMode={darkMode} 
        onNavigate={handleTerminalNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Resume Document Modal */}
      <ResumeModal 
        isOpen={resumeOpen} 
        onClose={() => setResumeOpen(false)} 
        darkMode={darkMode} 
      />

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className={`fixed bottom-6 left-6 z-40 p-3 rounded-full border transition-all duration-300 hover:scale-110 shadow-lg ${
            darkMode 
              ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-[#00f2fe] hover:border-[#00f2fe]/40' 
              : 'bg-white/80 border-slate-300 text-slate-700 hover:text-[#4facfe]'
          } backdrop-blur-sm`}
          title="Back to Top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      {/* Modern Portfolio Footer */}
      <footer className={`py-12 border-t text-center ${
        darkMode ? 'bg-slate-950/80 border-slate-900 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Code2 size={16} className="text-[#00f2fe]" />
            <span className="font-semibold text-sm">Crafted by Prabhav • Full-Stack Developer Trainee</span>
          </div>
          <p className="text-xs font-mono">
            B.Tech CSE • Cesium.js • AI Integration • ARGUS Security
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

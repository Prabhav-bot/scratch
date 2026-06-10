import { useState, useEffect } from 'react';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Sun, Moon, Menu, X, Sparkles, Terminal } from 'lucide-react';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize and track theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Track page scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-500 ${
      darkMode ? 'bg-[#0a0b10] text-gray-100' : 'bg-slate-50 text-slate-900'
    }`}>
      
      {/* Scroll Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#00f2fe] via-[#4facfe] to-[#10b981] z-[60] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Responsive Header Navbar */}
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        darkMode 
          ? 'bg-[#0a0b10]/80 border-slate-800/60 backdrop-blur-md' 
          : 'bg-white/80 border-slate-200 backdrop-blur-md'
      }`}>
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-slate-950 transition-transform duration-300 group-hover:rotate-12">
              <Terminal size={18} />
            </div>
            <span className={`font-mono font-bold tracking-wider text-lg transition-colors duration-300 ${
              darkMode ? 'text-white group-hover:text-[#00f2fe]' : 'text-slate-900 group-hover:text-[#4facfe]'
            }`}>
              PRABHAV
            </span>
          </a>

          {/* Desktop Navigation Link Items */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                className={`text-sm font-semibold px-3 py-2 rounded-xl transition-all duration-200 hover:text-[#00f2fe] ${
                  darkMode 
                    ? 'text-slate-400 hover:bg-slate-900/60' 
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Utility Tools: Theme Toggle & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-full border transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'border-slate-800 bg-slate-900/60 text-yellow-450 hover:bg-slate-850 hover:border-[#00f2fe]/40' 
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-150 hover:border-[#4facfe]/40'
              }`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-full border md:hidden transition-colors duration-300 ${
                darkMode ? 'border-slate-800 hover:bg-slate-850 text-white' : 'border-slate-200 hover:bg-slate-100 text-slate-800'
              }`}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-t py-4 px-6 flex flex-col gap-4 animate-fade-in ${
            darkMode ? 'bg-[#0a0b10] border-slate-800' : 'bg-white border-slate-200'
          }`}>
            {navLinks.map((link) => (
              <a 
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-bold tracking-wide py-2 px-3.5 rounded-xl transition-all duration-200 hover:text-[#00f2fe] ${
                  darkMode 
                    ? 'text-slate-300 hover:bg-slate-900/60' 
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Main Page Layout Wrapper */}
      <main className="pt-8">
        <Hero darkMode={darkMode} />
        <Experience darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <Skills darkMode={darkMode} />
        <Contact darkMode={darkMode} />
      </main>

      {/* Portfolio Footer */}
      <footer className={`py-12 border-t text-center ${
        darkMode ? 'bg-slate-950/60 border-slate-900 text-slate-500' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[#00f2fe]" />
            <span className="font-semibold text-sm">Designed & Developed by Prabhav</span>
          </div>
          <p className="text-xs">
            © {new Date().getFullYear()} Prabhav. All rights reserved. Crafted with React & Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

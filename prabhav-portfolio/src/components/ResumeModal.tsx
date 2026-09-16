import React, { useState } from 'react';
import { X, Printer, Copy, Check, ExternalLink, FileText } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose, darkMode }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const resumePlainText = `PRABHAV
Lucknow, Uttar Pradesh, IN | +91 70074 34638 | Ssrivastav263@gmail.com | linkedin.com/in/prabhavsrivastav

PROFESSIONAL SUMMARY
Recent Bachelor of Technology in Computer Science & Engineering graduate with comprehensive full-stack engineering experience across AI integrations, 3D geospatial visualization, and cybersecurity platforms. Proven track record in architecting high-performance web applications, building complex rendering pipelines with Cesium.js, and deploying end-to-end enterprise management systems. Adept at bridging frontend aesthetics with scalable backend architecture to deliver secure, production-grade digital solutions.

PROFESSIONAL EXPERIENCE
Akiyama Solution Private Limited - Vadodara, Gujarat
Full-stack Developer Trainee (previously Intern) | September 2025 – Present
Trainee: May 2026 – Present | Intern: Sept 2025 – Apr 2026
• Geospatial Dashboard: Architecting a high-performance interactive dashboard utilizing Cesium.js, TypeScript, and Tailwind CSS for advanced 2D/3D spatial data visualization and modern UI design.
• 3D Geospatial Integration: Implementing 3D Tiles and terrain providers to render massive heterogeneous geospatial datasets with high precision.
• ARGUS (Autonomous Real-time Guard with Unified Security): Contributing to the full-stack development of a comprehensive cybersecurity platform focused on real-time protection and threat intelligence.
• HRMS: Engineered an end-to-end Human Resource Management System streamlining the entire employee lifecycle from onboarding to offboarding.
• BIO AI: Developed a complete AI-based health management system designed to optimize healthcare processes and medical data tracking.

EDUCATION
Babu Banarasi Das University - Lucknow, Uttar Pradesh
Bachelor of Technology (B.Tech) in Computer Science & Engineering | June 2022 – June 2026

PROJECTS
3D Canopy Tent Configurator — Interactive 3D/2D Product & Production Configurator (GitHub | Live Demo)
• Architected an interactive 3D/2D product configurator enabling clients to customize canopy tents with real-time 3D rendering and dynamic 2D text typography layers.
• Tech Stack: WebGL, Three.js/Canvas, React JS, TypeScript, Tailwind CSS, 3D Rendering.

CareerPathAI — Personalized Learning Path Platform
• Engineered an AI-driven platform utilizing GPT-4 and Llama models to generate tailored learning roadmaps based on user skill sets and professional goals.
• Implemented NLP for intelligent input parsing and adaptive engines that dynamically adjust content based on real-time progress.

PIAX — React Based Web Application (GitHub | Live Demo)
• Developed an AI-powered educational platform helping learners craft tailored learning paths through dynamic progress tracking and data analysis.
• Tech Stack: HTML, CSS, JavaScript, Node.js, and React JS.

TECHNICAL SKILLS
• Languages & Frameworks: Python, TypeScript, JavaScript, Node.js, React.js, Tailwind CSS, HTML5, CSS3
• Geospatial Tech: Cesium.js, 3D Tiles, Geospatial Mapping, 2D/3D Data Rendering
• Specialized Domains: Cyber Security, Threat Intelligence, HRMS Workflow, AI-Health Systems
• AI & Data Analysis: GPT-4, Llama, OpenAI, Gen AI for Software Development, Data Analysis
• Professional Tools: Excel, MS Office, Google Slides, Git/GitHub`;

    navigator.clipboard.writeText(resumePlainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className={`relative w-full max-w-4xl max-h-[90vh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden ${
        darkMode ? 'bg-[#0f111a] border-slate-700 text-gray-100' : 'bg-white border-slate-300 text-slate-900'
      }`}>
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/40">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-[#00f2fe]" />
            <h3 className="font-bold text-lg">Curriculum Vitae • Prabhav</h3>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className={`p-2 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                darkMode ? 'border-slate-800 bg-slate-900 hover:bg-slate-850' : 'border-slate-200 bg-slate-100 hover:bg-slate-200'
              }`}
              title="Copy as formatted plain text"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span className="hidden sm:inline">{copied ? "Copied!" : "Copy Text"}</span>
            </button>

            <button
              onClick={handlePrint}
              className="p-2 rounded-lg bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 font-bold text-xs flex items-center gap-1.5 hover:opacity-90"
              title="Print or Save as PDF"
            >
              <Printer size={14} />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              title="Close modal"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Resume Viewport */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 font-sans text-sm print:p-0 print:m-0">
          
          {/* Resume Header */}
          <div className="text-center pb-6 border-b border-slate-800/60">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-2">
              PRABHAV
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400 font-medium">
              <span>Lucknow, Uttar Pradesh, IN</span>
              <span>•</span>
              <a href="tel:+917007434638" className="hover:text-[#00f2fe]">+91 70074 34638</a>
              <span>•</span>
              <a href="mailto:Ssrivastav263@gmail.com" className="hover:text-[#00f2fe]">Ssrivastav263@gmail.com</a>
              <span>•</span>
              <a href="https://linkedin.com/in/prabhavsrivastav" target="_blank" rel="noopener noreferrer" className="hover:text-[#00f2fe] flex items-center gap-1">
                <span>linkedin.com/in/prabhavsrivastav</span>
                <ExternalLink size={10} />
              </a>
            </div>
          </div>

          {/* Section: Professional Summary */}
          <div className="mt-6">
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-[#00f2fe] border-b border-slate-800 pb-1 mb-2">
              PROFESSIONAL SUMMARY
            </h2>
            <p className="leading-relaxed text-xs md:text-sm text-slate-300 dark:text-slate-300">
              Recent Bachelor of Technology in Computer Science & Engineering graduate with comprehensive full-stack engineering experience across AI integrations, 3D geospatial visualization, and cybersecurity platforms. Proven track record in architecting high-performance web applications, building complex rendering pipelines with Cesium.js, and deploying end-to-end enterprise management systems. Adept at bridging frontend aesthetics with scalable backend architecture to deliver secure, production-grade digital solutions.
            </p>
          </div>

          {/* Section: Professional Experience */}
          <div className="mt-6">
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-[#00f2fe] border-b border-slate-800 pb-1 mb-3">
              PROFESSIONAL EXPERIENCE
            </h2>
            <div className="mb-4">
              <div className="flex flex-wrap justify-between items-baseline">
                <span className="font-bold text-sm">Akiyama Solution Private Limited</span>
                <span className="text-xs text-slate-400">Vadodara, Gujarat</span>
              </div>
              <div className="flex flex-wrap justify-between items-baseline mb-2">
                <span className="text-xs font-semibold text-emerald-400">
                  Full-stack Developer Trainee <span className="text-slate-400 font-normal">(previously Intern)</span>
                </span>
                <span className="text-xs font-mono text-slate-400">September 2025 – Present</span>
              </div>
              <div className="text-[11px] font-mono text-slate-400 mb-2">
                Trainee: May 2026 – Present | Intern: Sept 2025 – Apr 2026
              </div>
              <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300">
                <li>
                  <strong className="text-white">Geospatial Dashboard:</strong> Architecting a high-performance interactive dashboard utilizing Cesium.js, TypeScript, and Tailwind CSS for advanced 2D/3D spatial data visualization and modern UI design.
                </li>
                <li>
                  <strong className="text-white">3D Geospatial Integration:</strong> Implementing 3D Tiles and terrain providers to render massive heterogeneous geospatial datasets with high precision.
                </li>
                <li>
                  <strong className="text-white">ARGUS (Autonomous Real-time Guard with Unified Security):</strong> Contributing to the full-stack development of a comprehensive cybersecurity platform focused on real-time protection and threat intelligence.
                </li>
                <li>
                  <strong className="text-white">HRMS:</strong> Engineered an end-to-end Human Resource Management System streamlining the entire employee lifecycle from onboarding to offboarding.
                </li>
                <li>
                  <strong className="text-white">BIO AI:</strong> Developed a complete AI-based health management system designed to optimize healthcare processes and medical data tracking.
                </li>
              </ul>
            </div>
          </div>

          {/* Section: Education */}
          <div className="mt-6">
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-[#00f2fe] border-b border-slate-800 pb-1 mb-2">
              EDUCATION
            </h2>
            <div className="flex flex-wrap justify-between items-baseline">
              <span className="font-bold text-sm">Babu Banarasi Das University</span>
              <span className="text-xs text-slate-400">Lucknow, Uttar Pradesh</span>
            </div>
            <div className="flex flex-wrap justify-between items-baseline">
              <span className="text-xs text-slate-300">Bachelor of Technology (B.Tech) in Computer Science & Engineering</span>
              <span className="text-xs font-mono text-slate-400">June 2022 – June 2026</span>
            </div>
          </div>

          {/* Section: Projects */}
          <div className="mt-6">
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-[#00f2fe] border-b border-slate-800 pb-1 mb-3">
              PROJECTS
            </h2>

            <div className="mb-3">
              <div className="flex items-center justify-between">
                <div className="font-bold text-sm">
                  3D Canopy Tent Configurator <span className="font-normal text-xs text-slate-400">— Interactive 3D/2D Product & Production Configurator</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <a href="https://github.com/Prabhav-bot/3D_2D_tent_production_config" target="_blank" rel="noopener noreferrer" className="text-[#00f2fe] hover:underline">GitHub</a>
                  <span>|</span>
                  <a href="https://prabhav-bot.github.io/3D_2D_tent_production_config" target="_blank" rel="noopener noreferrer" className="text-[#00f2fe] hover:underline">Live Demo</a>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-1">
                <li>Architected an interactive 3D/2D product configurator enabling clients to customize canopy tents with real-time 3D rendering and dynamic 2D text typography layers.</li>
                <li><strong className="text-white">Tech Stack:</strong> WebGL, Three.js/Canvas, React JS, TypeScript, Tailwind CSS, 3D Rendering.</li>
              </ul>
            </div>
            
            <div className="mb-3">
              <div className="font-bold text-sm">
                CareerPathAI <span className="font-normal text-xs text-slate-400">— Personalized Learning Path Platform</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-1">
                <li>Engineered an AI-driven platform utilizing GPT-4 and Llama models to generate tailored learning roadmaps based on user skill sets and professional goals.</li>
                <li>Implemented NLP for intelligent input parsing and adaptive engines that dynamically adjust content based on real-time progress.</li>
              </ul>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="font-bold text-sm">
                  PIAX <span className="font-normal text-xs text-slate-400">— React Based Web Application</span>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <a href="https://github.com/Prabhav-bot/piax" target="_blank" rel="noopener noreferrer" className="text-[#00f2fe] hover:underline">GitHub</a>
                  <span>|</span>
                  <a href="https://piax-c943.onrender.com/" target="_blank" rel="noopener noreferrer" className="text-[#00f2fe] hover:underline">Live Demo</a>
                </div>
              </div>
              <ul className="list-disc list-inside space-y-1 text-xs text-slate-300 mt-1">
                <li>Developed an AI-powered educational platform helping learners craft tailored learning paths through dynamic progress tracking and data analysis.</li>
                <li><strong className="text-white">Tech Stack:</strong> HTML, CSS, JavaScript, Node.js, and React JS.</li>
              </ul>
            </div>
          </div>

          {/* Section: Technical Skills */}
          <div className="mt-6">
            <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-[#00f2fe] border-b border-slate-800 pb-1 mb-2">
              TECHNICAL SKILLS
            </h2>
            <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-300">
              <div>
                <strong className="text-white">Languages & Frameworks:</strong> Python, TypeScript, JavaScript, Node.js, React.js, Tailwind CSS, HTML5, CSS3
              </div>
              <div>
                <strong className="text-white">Geospatial Tech:</strong> Cesium.js, 3D Tiles, Geospatial Mapping, 2D/3D Data Rendering
              </div>
              <div>
                <strong className="text-white">Specialized Domains:</strong> Cyber Security, Threat Intelligence, HRMS Workflow, AI-Health Systems
              </div>
              <div>
                <strong className="text-white">AI & Data Analysis:</strong> GPT-4, Llama, OpenAI, Gen AI for Software Development, Data Analysis
              </div>
              <div>
                <strong className="text-white">Professional Tools:</strong> Excel, MS Office, Google Slides, Git/GitHub
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

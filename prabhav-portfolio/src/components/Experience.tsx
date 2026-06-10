import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, Globe, Shield, Users, HeartPulse, Layers, CheckCircle2 } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  const [activeHighlight, setActiveHighlight] = useState(0);

  const internship = {
    company: "Akiyama Solution Private Limited",
    location: "Vadodara, Gujarat",
    role: "Full-stack Developer Intern",
    period: "September 17, 2025 – Present",
    highlights: [
      {
        id: 0,
        title: "Geospatial Dashboard",
        icon: Globe,
        tech: ["Cesium.js", "TypeScript", "Tailwind CSS", "React.js"],
        desc: "Architecting a high-performance interactive dashboard utilizing Cesium.js, TypeScript, and Tailwind CSS for advanced 2D/3D spatial data visualization and modern UI design.",
        mockType: "geo"
      },
      {
        id: 1,
        title: "3D Geospatial Integration",
        icon: Layers,
        tech: ["3D Tiles", "Terrain Providers", "Cesium.js", "Geospatial Rendering"],
        desc: "Implementing 3D Tiles and terrain providers to render massive heterogeneous geospatial datasets with high precision.",
        mockType: "3d"
      },
      {
        id: 2,
        title: "ARGUS (Autonomous Real-time Guard with Unified Security)",
        icon: Shield,
        tech: ["Cybersecurity", "Threat Intelligence", "Python", "React.js", "WebSockets"],
        desc: "Contributing to the full-stack development of a comprehensive cybersecurity platform focused on real-time protection and threat intelligence.",
        mockType: "argus"
      },
      {
        id: 3,
        title: "HRMS (Human Resource Management System)",
        icon: Users,
        tech: ["React.js", "Node.js", "Express", "Database Management"],
        desc: "Engineered an end-to-end Human Resource Management System streamlining the entire employee lifecycle from onboarding to joining.",
        mockType: "hrms"
      },
      {
        id: 4,
        title: "BIO AI",
        icon: HeartPulse,
        tech: ["AI Health System", "Python", "Data Tracking", "OpenAI API"],
        desc: "Developed a complete AI-based health management system designed to optimize healthcare processes and medical data tracking.",
        mockType: "bio"
      }
    ]
  };

  // Mock UI Renders for interactive showcases
  const renderMockup = (type: string) => {
    switch (type) {
      case "geo":
        return (
          <div className="relative w-full h-48 bg-slate-950 rounded-lg overflow-hidden border border-[#00f2fe]/20 flex flex-col justify-center items-center">
            {/* Spinning Globe Wireframe */}
            <div className="absolute w-32 h-32 rounded-full border border-dashed border-[#00f2fe]/20 animate-[spin_12s_linear_infinite]" />
            <div className="absolute w-32 h-32 rounded-full border border-dashed border-[#4facfe]/40 animate-[spin_8s_linear_infinite_reverse]" />
            <div className="absolute w-28 h-28 rounded-full bg-[#00f2fe]/5 flex items-center justify-center">
              <span className="text-[10px] font-mono text-[#00f2fe] animate-pulse">2D/3D RENDER ACTIVE</span>
            </div>
            {/* Radar Sweep Effect */}
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-[#00f2fe] to-transparent top-0 animate-[bounce_3s_infinite]" />
            <div className="absolute bottom-2 left-2 text-[10px] font-mono text-slate-500">
              Lat: 22.3072° N | Lon: 73.1812° E (Vadodara)
            </div>
          </div>
        );
      case "3d":
        return (
          <div className="relative w-full h-48 bg-slate-950 rounded-lg overflow-hidden border border-[#4facfe]/20 p-3 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-cyan-400 flex justify-between">
              <span>TILESET LOD: LEVEL 14</span>
              <span className="animate-pulse">RENDERING 3D TILES...</span>
            </div>
            {/* Simulated 3D Building Blocks */}
            <div className="flex items-end justify-center gap-2 h-24 mb-2">
              <div className="w-8 h-12 bg-gradient-to-t from-slate-900 to-[#00f2fe]/40 border border-[#00f2fe]/30 rounded-t" />
              <div className="w-10 h-20 bg-gradient-to-t from-slate-900 to-[#4facfe]/40 border border-[#4facfe]/30 rounded-t" />
              <div className="w-6 h-16 bg-gradient-to-t from-slate-900 to-[#10b981]/40 border border-[#10b981]/30 rounded-t" />
              <div className="w-8 h-8 bg-gradient-to-t from-slate-900 to-[#00f2fe]/30 border border-[#00f2fe]/20 rounded-t" />
            </div>
            <div className="text-[9px] font-mono text-slate-500">
              FPS: 60.0 | Memory: 248MB | Triangles: 1.2M
            </div>
          </div>
        );
      case "argus":
        return (
          <div className="relative w-full h-48 bg-slate-950 rounded-lg overflow-hidden border border-red-500/20 p-3 font-mono text-xs text-green-400 flex flex-col gap-1.5 justify-start">
            <div className="text-red-400 border-b border-red-500/20 pb-1 flex justify-between items-center text-[10px]">
              <span>[ARGUS SECURITY LOG]</span>
              <span className="animate-ping w-2 h-2 rounded-full bg-red-500" />
            </div>
            <div className="text-slate-500 text-[10px]">SYS INIT: Sept 17, 2025</div>
            <div className="text-emerald-400 text-[10px]">&gt; Firewall status: ACTIVE</div>
            <div className="text-amber-400 text-[10px]">&gt; Scanning network traffic...</div>
            <div className="text-red-400 text-[10px] animate-pulse">&gt; ALERT: Blocked connection from IP 192.168.1.104</div>
            <div className="text-emerald-400 text-[10px]">&gt; System state: PROTECTED</div>
          </div>
        );
      case "hrms":
        return (
          <div className="relative w-full h-48 bg-slate-950 rounded-lg overflow-hidden border border-[#10b981]/20 p-3 flex flex-col justify-center gap-3">
            <div className="text-center font-mono text-[10px] text-emerald-400">EMPLOYEE LIFECYCLE WORKFLOW</div>
            <div className="flex justify-between items-center gap-1">
              <div className="flex flex-col items-center gap-1 flex-1">
                <CheckCircle2 size={16} className="text-[#00f2fe]" />
                <span className="text-[9px] font-semibold text-slate-400">Onboard</span>
              </div>
              <div className="h-0.5 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] flex-1" />
              <div className="flex flex-col items-center gap-1 flex-1">
                <CheckCircle2 size={16} className="text-[#4facfe]" />
                <span className="text-[9px] font-semibold text-slate-400">Verify</span>
              </div>
              <div className="h-0.5 bg-gradient-to-r from-[#4facfe] to-[#10b981] flex-1" />
              <div className="flex flex-col items-center gap-1 flex-1">
                <CheckCircle2 size={16} className="text-[#10b981]" />
                <span className="text-[9px] font-semibold text-slate-400">Join</span>
              </div>
            </div>
            <div className="text-[9px] font-mono text-center text-slate-500">Database Transactions Status: Complete (200 OK)</div>
          </div>
        );
      case "bio":
        return (
          <div className="relative w-full h-48 bg-slate-950 rounded-lg overflow-hidden border border-[#00f2fe]/20 p-3 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-emerald-400 flex justify-between">
              <span>BIO AI INTEGRATION</span>
              <span>PATIENT ID: #9842</span>
            </div>
            {/* Heartbeat Pulse Graph Visual */}
            <div className="h-20 flex items-center justify-center">
              <svg className="w-full h-full stroke-emerald-400 fill-none" viewBox="0 0 100 30">
                <path 
                  d="M0,15 L30,15 L35,5 L40,25 L45,15 L60,15 L63,2 L67,28 L72,15 L100,15" 
                  strokeWidth="1.5" 
                  strokeDasharray="200"
                  strokeDashoffset="0"
                  className="animate-[dash_3s_linear_infinite]"
                />
              </svg>
            </div>
            <div className="text-[9px] font-mono text-slate-500 flex justify-between">
              <span>HR: 72 bpm</span>
              <span>AI Analysis: NORMAL</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const ActiveHighlightIcon = internship.highlights[activeHighlight].icon;

  return (
    <section id="experience" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Professional Experience
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Internship Card & Tabs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className={`p-6 rounded-2xl border transition-all duration-300 ${
            darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 rounded-xl bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-slate-950">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className={`font-bold text-lg leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {internship.role}
                </h3>
                <p className="text-sm font-semibold text-[#00f2fe]">{internship.company}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 text-sm font-medium text-slate-400 mt-4 border-t border-slate-800/50 pt-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-slate-500" />
                <span>{internship.period}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-slate-500" />
                <span>{internship.location}</span>
              </div>
            </div>
          </div>

          {/* Project Tabs Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-1">Projects & Achievements</span>
            {internship.highlights.map((hl) => {
              const Icon = hl.icon;
              return (
                <button
                  key={hl.id}
                  onClick={() => setActiveHighlight(hl.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-300 ${
                    activeHighlight === hl.id
                      ? 'border-[#00f2fe]/60 bg-[#00f2fe]/10 text-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.1)]'
                      : darkMode 
                        ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:bg-slate-850 hover:text-slate-200' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <Icon size={18} className={activeHighlight === hl.id ? 'text-[#00f2fe]' : 'text-slate-500'} />
                  <span className="text-sm font-semibold truncate">{hl.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Highlight Showcase (Interactive Mockup) */}
        <div className="lg:col-span-7">
          <div className={`p-6 md:p-8 rounded-2xl border min-h-[440px] flex flex-col justify-between transition-all duration-300 ${
            darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
          } border-slate-700/30`}>
            
            <div>
              {/* Highlight Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20">
                  <ActiveHighlightIcon size={22} />
                </div>
                <h4 className="font-extrabold text-xl md:text-2xl bg-gradient-to-r from-white via-cyan-100 to-[#00f2fe] bg-clip-text">
                  {internship.highlights[activeHighlight].title}
                </h4>
              </div>

              {/* Highlight Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {internship.highlights[activeHighlight].tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-xs px-2.5 py-1 rounded-full font-mono bg-slate-850 text-slate-400 border border-slate-800"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Highlight Description */}
              <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                {internship.highlights[activeHighlight].desc}
              </p>
            </div>

            {/* Visual Showcase (Interactive Simulator) */}
            <div className="mt-auto">
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-2">Live Concept Simulation</span>
              {renderMockup(internship.highlights[activeHighlight].mockType)}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

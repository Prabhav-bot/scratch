import React, { useState } from 'react';
import { Briefcase, MapPin, Globe, Shield, Users, HeartPulse, Layers, CheckCircle2, TrendingUp, Activity } from 'lucide-react';

interface ExperienceProps {
  darkMode: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ darkMode }) => {
  const [activeHighlight, setActiveHighlight] = useState(0);

  const experienceData = {
    company: "Akiyama Solution Private Limited",
    location: "Vadodara, Gujarat",
    currentRole: "Full-stack Developer Trainee",
    previousRole: "previously Intern",
    overallPeriod: "September 2025 – Present",
    stages: [
      {
        title: "Full-stack Developer Trainee",
        period: "May 2026 – Present",
        type: "Current Role",
        badgeColor: "text-[#00f2fe] bg-[#00f2fe]/10 border-[#00f2fe]/30"
      },
      {
        title: "Full-stack Developer Intern",
        period: "Sept 2025 – Apr 2026",
        type: "Previous",
        badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
      }
    ],
    highlights: [
      {
        id: 0,
        title: "Geospatial Dashboard",
        icon: Globe,
        tech: ["Cesium.js", "TypeScript", "Tailwind CSS", "React.js", "Spatial UI"],
        desc: "Architecting a high-performance interactive dashboard utilizing Cesium.js, TypeScript, and Tailwind CSS for advanced 2D/3D spatial data visualization and modern UI design.",
        mockType: "geo"
      },
      {
        id: 1,
        title: "3D Geospatial Integration",
        icon: Layers,
        tech: ["3D Tiles", "Terrain Providers", "Cesium.js", "Heterogeneous Datasets", "High-Precision Rendering"],
        desc: "Implementing 3D Tiles and terrain providers to render massive heterogeneous geospatial datasets with high precision.",
        mockType: "3d"
      },
      {
        id: 2,
        title: "ARGUS (Autonomous Real-time Guard with Unified Security)",
        icon: Shield,
        tech: ["Cybersecurity", "Threat Intelligence", "Python", "Full-Stack Dev", "Real-Time Protection"],
        desc: "Contributing to the full-stack development of a comprehensive cybersecurity platform focused on real-time protection and threat intelligence.",
        mockType: "argus"
      },
      {
        id: 3,
        title: "HRMS (Human Resource Management System)",
        icon: Users,
        tech: ["Full-Stack Architecture", "Node.js", "React.js", "Database Design", "Lifecycle Automation"],
        desc: "Engineered an end-to-end Human Resource Management System streamlining the entire employee lifecycle from onboarding to offboarding.",
        mockType: "hrms"
      },
      {
        id: 4,
        title: "BIO AI",
        icon: HeartPulse,
        tech: ["AI Health System", "Medical Data Tracking", "Python", "Predictive Analytics", "Healthcare Optimization"],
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
          <div className="relative w-full h-52 bg-slate-950 rounded-xl overflow-hidden border border-[#00f2fe]/30 flex flex-col justify-between p-3.5">
            <div className="flex justify-between items-center text-[10px] font-mono text-[#00f2fe]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#00f2fe] animate-ping" />
                CESIUM 3D SPATIAL ENGINE ACTIVE
              </span>
              <span className="text-slate-400">FPS: 60 • 4K TILES</span>
            </div>
            {/* Spinning Globe Wireframe & Coordinates */}
            <div className="relative flex-1 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full border border-dashed border-[#00f2fe]/30 animate-[spin_16s_linear_infinite]" />
              <div className="absolute w-28 h-28 rounded-full border border-dashed border-[#4facfe]/40 animate-[spin_10s_linear_infinite_reverse]" />
              <div className="absolute w-20 h-20 rounded-full bg-[#00f2fe]/10 flex flex-col items-center justify-center">
                <span className="text-[10px] font-mono font-bold text-cyan-300">2D / 3D</span>
                <span className="text-[8px] font-mono text-emerald-400">RENDERED</span>
              </div>
              {/* Radar Sweep Effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#00f2fe]/10 to-transparent animate-pulse pointer-events-none" />
            </div>
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-t border-slate-900 pt-2">
              <span>Geo Coord: 22.3072° N, 73.1812° E</span>
              <span className="text-emerald-400">STATUS: CALIBRATED</span>
            </div>
          </div>
        );
      case "3d":
        return (
          <div className="relative w-full h-52 bg-slate-950 rounded-xl overflow-hidden border border-[#4facfe]/30 p-3.5 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-cyan-400 flex justify-between">
              <span className="flex items-center gap-1">
                <Layers size={12} className="text-[#4facfe]" />
                3D TILES & TERRAIN PROVIDER
              </span>
              <span className="text-emerald-400">LOD LEVEL 16 • OK</span>
            </div>
            {/* Simulated 3D Building Blocks with Depth */}
            <div className="flex items-end justify-center gap-3 h-28 my-auto">
              <div className="w-10 h-16 bg-gradient-to-t from-slate-900 via-slate-800 to-[#00f2fe]/50 border border-[#00f2fe]/40 rounded-t shadow-[0_0_10px_rgba(0,242,254,0.2)]" />
              <div className="w-12 h-24 bg-gradient-to-t from-slate-900 via-slate-800 to-[#4facfe]/60 border border-[#4facfe]/50 rounded-t shadow-[0_0_15px_rgba(79,172,254,0.3)]" />
              <div className="w-8 h-20 bg-gradient-to-t from-slate-900 via-slate-800 to-[#10b981]/50 border border-[#10b981]/40 rounded-t shadow-[0_0_10px_rgba(16,185,129,0.2)]" />
              <div className="w-10 h-12 bg-gradient-to-t from-slate-900 via-slate-800 to-[#00f2fe]/40 border border-[#00f2fe]/30 rounded-t" />
            </div>
            <div className="text-[9px] font-mono text-slate-400 flex justify-between border-t border-slate-900 pt-2">
              <span>Heterogeneous Dataset: 1.8M Meshes</span>
              <span>Memory Overhead: 182 MB</span>
            </div>
          </div>
        );
      case "argus":
        return (
          <div className="relative w-full h-52 bg-slate-950 rounded-xl overflow-hidden border border-red-500/30 p-3.5 font-mono text-xs flex flex-col justify-between">
            <div>
              <div className="text-red-400 border-b border-red-500/20 pb-1.5 flex justify-between items-center text-[10px]">
                <span className="flex items-center gap-1.5 font-bold">
                  <Shield size={12} className="text-red-400" />
                  ARGUS THREAT MONITOR
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  REAL-TIME GUARD ONLINE
                </span>
              </div>
              <div className="flex flex-col gap-1 mt-2 text-[10px]">
                <div className="text-slate-400">&gt; Kernel packet inspector: ONLINE</div>
                <div className="text-emerald-400">&gt; Threat intelligence feeds: INGESTING (100%)</div>
                <div className="text-amber-400">&gt; Anomaly score: 0.002 (Within normal boundaries)</div>
                <div className="text-cyan-400">&gt; Zero-day mitigation module: READY</div>
              </div>
            </div>
            <div className="text-[9px] text-slate-500 border-t border-slate-900 pt-1.5 flex justify-between">
              <span>SEC-HASH: 7f8a92b</span>
              <span className="text-emerald-400 font-bold">SYSTEM INTEGRITY: 100% SECURE</span>
            </div>
          </div>
        );
      case "hrms":
        return (
          <div className="relative w-full h-52 bg-slate-950 rounded-xl overflow-hidden border border-[#10b981]/30 p-3.5 flex flex-col justify-between">
            <div className="text-center font-mono text-[10px] text-emerald-400 flex justify-between">
              <span>HRMS ENTERPRISE WORKFLOW</span>
              <span className="text-slate-400">ONBOARDING → OFFBOARDING</span>
            </div>
            <div className="flex justify-between items-center gap-1 my-auto">
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="p-2 rounded-lg bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-[10px] font-semibold text-slate-300">Onboarding</span>
              </div>
              <div className="h-0.5 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] flex-1" />
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="p-2 rounded-lg bg-[#4facfe]/10 text-[#4facfe] border border-[#4facfe]/30">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-[10px] font-semibold text-slate-300">Lifecycle</span>
              </div>
              <div className="h-0.5 bg-gradient-to-r from-[#4facfe] to-[#10b981] flex-1" />
              <div className="flex flex-col items-center gap-1.5 flex-1">
                <div className="p-2 rounded-lg bg-[#10b981]/10 text-[#10b981] border border-[#10b981]/30">
                  <CheckCircle2 size={16} />
                </div>
                <span className="text-[10px] font-semibold text-slate-300">Offboarding</span>
              </div>
            </div>
            <div className="text-[9px] font-mono text-center text-slate-400 border-t border-slate-900 pt-2">
              Full-Stack Architecture • Automated Auditing • Role-Based Access Control
            </div>
          </div>
        );
      case "bio":
        return (
          <div className="relative w-full h-52 bg-slate-950 rounded-xl overflow-hidden border border-[#00f2fe]/30 p-3.5 flex flex-col justify-between">
            <div className="text-[10px] font-mono text-emerald-400 flex justify-between">
              <span className="flex items-center gap-1">
                <HeartPulse size={12} className="text-red-400" />
                BIO AI HEALTH MANAGEMENT
              </span>
              <span className="text-cyan-300">PATIENT TELEMETRY #9842</span>
            </div>
            {/* Heartbeat Pulse Graph Visual */}
            <div className="h-20 flex items-center justify-center my-auto">
              <svg className="w-full h-full stroke-emerald-400 fill-none" viewBox="0 0 100 30">
                <path 
                  d="M0,15 L30,15 L35,5 L40,25 L45,15 L60,15 L63,2 L67,28 L72,15 L100,15" 
                  strokeWidth="1.8" 
                  strokeDasharray="200"
                  strokeDashoffset="0"
                  className="animate-[dash_3s_linear_infinite]"
                />
              </svg>
            </div>
            <div className="text-[9px] font-mono text-slate-400 flex justify-between border-t border-slate-900 pt-2">
              <span>Vitals: Normal (72 BPM)</span>
              <span className="text-emerald-400 font-bold">AI Health Diagnostics: Optimized</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const ActiveHighlightIcon = experienceData.highlights[activeHighlight].icon;

  return (
    <section id="experience" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-3">
          <Briefcase size={14} />
          Work Experience
        </div>
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Professional Experience
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Company Overview & Role Timeline */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Company Card */}
          <div className={`p-6 rounded-2xl border transition-all duration-300 ${
            darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <div className="flex items-start gap-4 mb-5">
              <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-slate-950 shadow-[0_0_20px_rgba(0,242,254,0.3)] flex-shrink-0">
                <Briefcase size={24} />
              </div>
              <div>
                <h3 className={`font-bold text-lg leading-snug ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {experienceData.company}
                </h3>
                <p className="text-sm font-semibold text-[#00f2fe]">
                  {experienceData.currentRole} <span className="text-xs text-slate-400 font-normal">({experienceData.previousRole})</span>
                </p>
                <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                  <MapPin size={13} className="text-slate-500" />
                  <span>{experienceData.location}</span>
                </div>
              </div>
            </div>

            {/* Promotion Timeline Stages */}
            <div className="pt-4 border-t border-slate-800/60 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-mono font-semibold text-slate-400">
                <span className="flex items-center gap-1.5">
                  <TrendingUp size={14} className="text-[#00f2fe]" />
                  Career Progression
                </span>
                <span className="text-slate-500">{experienceData.overallPeriod}</span>
              </div>

              <div className="space-y-2.5">
                {experienceData.stages.map((stage, i) => (
                  <div 
                    key={i} 
                    className={`p-3 rounded-xl border flex items-center justify-between transition-colors ${
                      stage.type === "Current Role"
                        ? darkMode ? "bg-slate-850/80 border-[#00f2fe]/40" : "bg-cyan-50/70 border-[#00f2fe]/50"
                        : darkMode ? "bg-slate-900/40 border-slate-800" : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div>
                      <span className={`text-xs font-bold block ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                        {stage.title}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {stage.period}
                      </span>
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-semibold ${stage.badgeColor}`}>
                      {stage.type}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Project Highlights Selector */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Core Initiatives & Engineering Impact
              </span>
              <span className="text-[10px] font-mono text-[#00f2fe]">5 Initiatives</span>
            </div>
            
            {experienceData.highlights.map((hl) => {
              const Icon = hl.icon;
              return (
                <button
                  key={hl.id}
                  onClick={() => setActiveHighlight(hl.id)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all duration-300 ${
                    activeHighlight === hl.id
                      ? 'border-[#00f2fe]/70 bg-[#00f2fe]/10 text-[#00f2fe] shadow-[0_0_15px_rgba(0,242,254,0.15)] font-semibold'
                      : darkMode 
                        ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:bg-slate-850 hover:text-slate-200' 
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <Icon size={18} className={activeHighlight === hl.id ? 'text-[#00f2fe]' : 'text-slate-500'} />
                  <span className="text-sm truncate">{hl.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Active Highlight Showcase (Interactive Simulation) */}
        <div className="lg:col-span-7">
          <div className={`p-6 md:p-8 rounded-2xl border min-h-[460px] flex flex-col justify-between transition-all duration-300 ${
            darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
          } border-slate-700/30 shadow-xl`}>
            
            <div>
              {/* Highlight Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30">
                  <ActiveHighlightIcon size={24} />
                </div>
                <div>
                  <h4 className="font-extrabold text-xl md:text-2xl bg-gradient-to-r from-white via-cyan-100 to-[#00f2fe] bg-clip-text">
                    {experienceData.highlights[activeHighlight].title}
                  </h4>
                  <span className="text-xs text-slate-400 font-mono">Production Deployment • Akiyama Solution</span>
                </div>
              </div>

              {/* Highlight Tech Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {experienceData.highlights[activeHighlight].tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-xs px-3 py-1 rounded-full font-mono bg-slate-850 text-slate-300 border border-slate-800 shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Highlight Description */}
              <p className={`text-base leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                {experienceData.highlights[activeHighlight].desc}
              </p>
            </div>

            {/* Visual Showcase (Interactive Simulator) */}
            <div className="mt-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Activity size={12} className="text-[#00f2fe]" />
                  Live Architectural Concept Simulation
                </span>
                <span className="text-[10px] font-mono text-emerald-400">Production Ready</span>
              </div>
              {renderMockup(experienceData.highlights[activeHighlight].mockType)}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

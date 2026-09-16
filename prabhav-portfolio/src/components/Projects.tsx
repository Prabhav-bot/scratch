import React, { useState } from 'react';
import { ExternalLink, Search, Brain, GraduationCap, Code2, Layers, Cpu, Box } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectsProps {
  darkMode: boolean;
}

export const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [tentColor, setTentColor] = useState<"cyan" | "red" | "emerald" | "blue">("cyan");

  const projects = [
    {
      id: "tent-configurator",
      title: "3D Canopy Tent Configurator",
      subtitle: "Interactive 3D/2D Product & Production Configurator",
      bullets: [
        "Architected an interactive 3D/2D product configurator enabling clients to customize canopy tents with real-time 3D rendering and dynamic 2D text typography layers.",
        "Engineered real-time material swapping, colorway calibration, multi-angle camera inspection, and manufacturing-ready specification outputs."
      ],
      tech: ["WebGL", "Three.js / Canvas", "React JS", "TypeScript", "Tailwind CSS", "3D Rendering"],
      category: "3d",
      github: "https://github.com/Prabhav-bot/3D_2D_tent_production_config",
      demo: "https://prabhav-bot.github.io/3D_2D_tent_production_config",
      icon: Box,
      visualType: "tent",
      metrics: "Live 3D WebGL Engine • Multi-Layer Canvas"
    },
    {
      id: "careerpathai",
      title: "CareerPathAI",
      subtitle: "Personalized Learning Path Platform",
      bullets: [
        "Engineered an AI-driven platform utilizing GPT-4 and Llama models to generate tailored learning roadmaps based on user skill sets and professional goals.",
        "Implemented NLP for intelligent input parsing and adaptive engines that dynamically adjust content based on real-time progress."
      ],
      tech: ["GPT-4", "Llama", "NLP", "Python", "React.js", "Gen AI", "Adaptive Engine"],
      category: "ai",
      github: "https://github.com/Prabhav-bot",
      demo: "#",
      icon: Brain,
      visualType: "roadmap",
      metrics: "Adaptive Curriculum • Real-Time NLP Evaluation"
    },
    {
      id: "piax",
      title: "PIAX",
      subtitle: "React Based Educational Web Application",
      bullets: [
        "Developed an AI-powered educational platform helping learners craft tailored learning paths through dynamic progress tracking and data analysis.",
        "Engineered end-to-end full-stack pipeline with dynamic telemetry dashboards and learner performance visualization."
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "React JS", "Data Analysis"],
      category: "web",
      github: "https://github.com/Prabhav-bot/piax",
      demo: "https://piax-c943.onrender.com/",
      icon: GraduationCap,
      visualType: "progress",
      metrics: "Live Production App • Interactive Analytics"
    }
  ];

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "3d", label: "3D & Geospatial" },
    { value: "ai", label: "AI & Intelligent Systems" },
    { value: "web", label: "Full-Stack Web Apps" }
  ];

  const filteredProjects = projects.filter(project => {
    const textToSearch = `${project.title} ${project.subtitle} ${project.bullets.join(" ")} ${project.tech.join(" ")}`.toLowerCase();
    const matchesSearch = textToSearch.includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const tentColors = {
    cyan: { primary: "#00f2fe", border: "border-[#00f2fe]/60", bg: "bg-[#00f2fe]/20" },
    red: { primary: "#f87171", border: "border-red-400/60", bg: "bg-red-400/20" },
    emerald: { primary: "#34d399", border: "border-emerald-400/60", bg: "bg-emerald-400/20" },
    blue: { primary: "#60a5fa", border: "border-blue-400/60", bg: "bg-blue-400/20" },
  };

  const renderVisualMockup = (type: string) => {
    switch (type) {
      case "tent":
        return (
          <div className="w-full bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex flex-col justify-between font-mono text-xs">
            <div className="text-[10px] text-cyan-400 flex justify-between items-center mb-1">
              <span className="flex items-center gap-1.5 font-bold">
                <Box size={12} className="text-[#00f2fe]" />
                3D CANOPY CONFIGURATOR
              </span>
              <span className="text-emerald-400 font-semibold animate-pulse">WEBGL 60 FPS</span>
            </div>

            {/* Simulated 3D Tent Canopy Wireframe with Real-Time Color Swap */}
            <div className="relative h-28 my-1 flex flex-col items-center justify-center border border-slate-900 rounded-lg bg-slate-900/40 overflow-hidden">
              {/* Perspective grid ground */}
              <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#38bdf8_1px,transparent_1px),linear-gradient(to_bottom,#38bdf8_1px,transparent_1px)] [background-size:16px_16px]" />
              
              {/* Canopy Peak & Roof SVG Wireframe */}
              <svg className="w-40 h-24 overflow-visible" viewBox="0 0 160 90">
                {/* 3D Roof Facets */}
                <polygon 
                  points="80,10 25,48 80,56" 
                  fill={tentColors[tentColor].primary}
                  fillOpacity="0.45" 
                  stroke={tentColors[tentColor].primary} 
                  strokeWidth="1.5" 
                />
                <polygon 
                  points="80,10 135,48 80,56" 
                  fill={tentColors[tentColor].primary} 
                  fillOpacity="0.75" 
                  stroke={tentColors[tentColor].primary} 
                  strokeWidth="1.5" 
                />
                {/* 4 Leg Supports */}
                <line x1="25" y1="48" x2="25" y2="85" stroke="#94a3b8" strokeWidth="2" />
                <line x1="80" y1="56" x2="80" y2="88" stroke="#cbd5e1" strokeWidth="2" />
                <line x1="135" y1="48" x2="135" y2="85" stroke="#94a3b8" strokeWidth="2" />
                {/* Center Peak Pole */}
                <line x1="80" y1="10" x2="80" y2="56" stroke={tentColors[tentColor].primary} strokeWidth="1" strokeDasharray="2,2" />
                {/* 2D Typography Branding Layer on Canopy */}
                <text x="80" y="44" fill="#ffffff" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(3 80 44)">
                  CUSTOM 2D TEXT
                </text>
              </svg>

              {/* Angle Tag */}
              <span className="absolute bottom-1 right-2 text-[8px] text-slate-500 font-mono">
                ROT: 35° • 10ft x 10ft
              </span>
            </div>

            {/* Colorway Picker Controls */}
            <div className="flex items-center justify-between pt-1 border-t border-slate-900 text-[10px]">
              <span className="text-slate-400">Canopy Color:</span>
              <div className="flex items-center gap-1.5">
                {(["cyan", "red", "emerald", "blue"] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setTentColor(c)}
                    className={`w-4 h-4 rounded-full border transition-transform ${
                      tentColor === c ? "scale-125 ring-1 ring-white" : "opacity-75 hover:opacity-100"
                    }`}
                    style={{ backgroundColor: tentColors[c].primary }}
                    title={`Select ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "roadmap":
        return (
          <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 font-mono text-xs">
            <div className="text-[10px] text-cyan-400 flex justify-between items-center">
              <span className="flex items-center gap-1.5 font-bold">
                <Cpu size={12} className="text-[#00f2fe]" />
                GPT-4 & LLAMA ENGINE
              </span>
              <span className="text-emerald-400 font-semibold animate-pulse">ROADMAP: GENERATED</span>
            </div>
            
            {/* Dynamic Roadmap Visual Nodes */}
            <div className="flex flex-col gap-2.5 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded-lg border border-slate-800/80 flex justify-between items-center">
                  <span className="font-semibold text-gray-200">1. Core Fundamentals & NLP Parsing</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono">Completed</span>
                </div>
              </div>
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded-lg border border-cyan-500/30 flex justify-between items-center">
                  <span className="font-semibold text-gray-200">2. Adaptive Content Tuning (Llama 3)</span>
                  <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded font-mono animate-pulse">In Progress</span>
                </div>
              </div>
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-slate-800 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded-lg border border-slate-800/40 flex justify-between items-center text-slate-500">
                  <span>3. Production Real-Time Feedback Loop</span>
                  <span className="text-[10px]">Next Phase</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "progress":
        return (
          <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 font-mono text-xs">
            <div className="text-[10px] text-emerald-400 flex justify-between items-center">
              <span className="flex items-center gap-1.5 font-bold">
                <Layers size={12} className="text-emerald-400" />
                PIAX ANALYTICS PIPELINE
              </span>
              <span className="text-cyan-300 font-mono">NODE.JS & REACT</span>
            </div>
            
            {/* Dynamic Progress Bar */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Tailored Pathway Execution</span>
                <span className="text-emerald-400 font-bold">88% Mastery</span>
              </div>
              <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-gradient-to-r from-emerald-500 via-[#4facfe] to-[#00f2fe] w-[88%] rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-2 bg-slate-900/90 border border-slate-800 rounded-lg flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase">Learner Milestones</span>
                <span className="font-bold text-emerald-400 text-sm">24 Modules</span>
              </div>
              <div className="p-2 bg-slate-900/90 border border-slate-800 rounded-lg flex flex-col">
                <span className="text-[8px] text-slate-500 uppercase">Real-Time Insight</span>
                <span className="font-bold text-cyan-400 text-sm">Optimized</span>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-3">
          <Code2 size={14} />
          Software Engineering Portfolio
        </div>
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Featured Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full mb-8" />
        
        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
          {/* Search bar */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
            <input 
              type="text" 
              placeholder="Search projects by tech, title, features..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-medium focus:outline-none transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-900/60 border-slate-800 text-white focus:border-[#00f2fe]/80 focus:ring-1 focus:ring-[#00f2fe]/80' 
                  : 'bg-white border-slate-200 text-slate-800 focus:border-[#4facfe]/80 focus:ring-1 focus:ring-[#4facfe]/80 shadow-sm'
              }`}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-1 md:pb-0 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-300 border ${
                  selectedCategory === cat.value
                    ? 'bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 border-transparent font-bold shadow-[0_0_12px_rgba(0,242,254,0.2)]'
                    : darkMode
                      ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <div 
                key={project.id} 
                className={`rounded-2xl border p-5 md:p-6 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_15px_35px_-10px_rgba(0,242,254,0.2)] ${
                  darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
                } border-slate-700/30 shadow-lg`}
              >
                <div>
                  {/* Title & Icon Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/30">
                        <ProjectIcon size={22} />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-lg leading-snug">{project.title}</h3>
                        <span className="text-[11px] text-slate-400 font-medium line-clamp-1">{project.subtitle}</span>
                      </div>
                    </div>
                  </div>

                  {/* Bullet Points */}
                  <div className="space-y-2 mb-5">
                    {project.bullets.map((bullet, bIdx) => (
                      <div key={bIdx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] mt-1.5 flex-shrink-0" />
                        <p className={`text-xs leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Visual Simulation Display */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500">
                        Live Concept Simulation
                      </span>
                      <span className="text-[9px] font-mono text-[#00f2fe]">
                        {project.metrics}
                      </span>
                    </div>
                    {renderVisualMockup(project.visualType)}
                  </div>
                </div>

                {/* Footer Content: Tech Tags & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tech.map((t) => (
                      <span 
                        key={t} 
                        className="text-[10px] px-2 py-0.5 rounded-md font-mono bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/40 pt-3.5 mt-auto">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`flex items-center gap-1.5 text-xs font-semibold transition-colors duration-300 px-3 py-1.5 rounded-lg border ${
                        darkMode 
                          ? 'border-slate-800 bg-slate-900/60 text-gray-300 hover:text-[#00f2fe] hover:border-[#00f2fe]/40' 
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:text-[#4facfe]'
                      }`}
                    >
                      <GithubIcon size={14} />
                      <span>GitHub</span>
                    </a>

                    {project.demo !== "#" && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 px-3 py-1.5 rounded-lg hover:shadow-[0_0_12px_rgba(0,242,254,0.3)] transition-all font-bold"
                      >
                        <ExternalLink size={13} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="inline-flex p-4 bg-slate-900/60 rounded-full border border-slate-800 text-slate-500 mb-4">
            <Code2 size={32} />
          </div>
          <h3 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>No projects found</h3>
          <p className="text-sm text-slate-500 mt-1">Try refining your search query or filter tags.</p>
        </div>
      )}
    </section>
  );
};

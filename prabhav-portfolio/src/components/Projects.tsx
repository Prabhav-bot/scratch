import React, { useState } from 'react';
import { ExternalLink, Search, Brain, GraduationCap, Code } from 'lucide-react';

const GithubIcon = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="lucide-icon">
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

  const projects = [
    {
      id: "careerpathai",
      title: "CareerPathAI",
      subtitle: "Personalized Learning Path Platform",
      desc: "Engineered an AI-driven platform utilizing GPT-4 and Llama models to generate tailored learning roadmaps based on user skill sets and professional goals. Implemented NLP for intelligent input parsing and adaptive engines that dynamically adjust content based on real-time progress.",
      tech: ["GPT-4", "Llama", "NLP", "Python", "React.js", "GenAI"],
      category: "ai",
      github: "https://github.com/Prabhav-bot", // Fallback main github
      demo: "#",
      icon: Brain,
      visualType: "roadmap"
    },
    {
      id: "piax",
      title: "PIAX",
      subtitle: "React Based Educational Web Application",
      desc: "Developed an AI-powered educational platform helping learners craft tailored learning paths through dynamic progress tracking and data analysis. Designed a highly interactive dashboard with modular course progress visualization.",
      tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "React JS"],
      category: "web",
      github: "https://github.com/Prabhav-bot/piax",
      demo: "https://prabhav-bot.github.io/piax/",
      icon: GraduationCap,
      visualType: "progress"
    }
  ];

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "ai", label: "AI & Machine Learning" },
    { value: "web", label: "Web Applications" }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const renderVisualMockup = (type: string) => {
    switch (type) {
      case "roadmap":
        return (
          <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 font-mono text-xs">
            <div className="text-[10px] text-cyan-400 flex justify-between">
              <span>AI ROADMAP GENERATOR</span>
              <span className="animate-pulse">ONLINE</span>
            </div>
            
            {/* Dynamic Roadmap Visual Nodes */}
            <div className="flex flex-col gap-3 relative before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded border border-slate-800/80 flex justify-between items-center">
                  <span className="font-semibold text-gray-200">1. Foundations: JS & Algorithms</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">100%</span>
                </div>
              </div>
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-cyan-500 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded border border-cyan-500/30 flex justify-between items-center">
                  <span className="font-semibold text-gray-200">2. Intermediate React & State</span>
                  <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-1.5 py-0.5 rounded animate-pulse">In Progress</span>
                </div>
              </div>
              <div className="flex items-center gap-3 relative pl-6">
                <div className="absolute left-1.5 w-3.5 h-3.5 rounded-full bg-slate-800 border-4 border-slate-950 flex-shrink-0" />
                <div className="flex-1 bg-slate-900/80 p-2 rounded border border-slate-800/40 flex justify-between items-center text-slate-500">
                  <span>3. Advanced AI & OpenAI APIs</span>
                  <span className="text-[10px]">Locked</span>
                </div>
              </div>
            </div>
          </div>
        );
      case "progress":
        return (
          <div className="w-full bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col gap-3 font-mono text-xs">
            <div className="text-[10px] text-emerald-400 flex justify-between">
              <span>PIAX DASHBOARD</span>
              <span>DATA ANALYTICS</span>
            </div>
            
            {/* Dynamic Progress Chart Bar */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>React Course Engagement</span>
                <span>85% Completed</span>
              </div>
              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 w-[85%] rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-1">
              <div className="p-2 bg-slate-900 border border-slate-800/80 rounded flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500 uppercase">Study Hours</span>
                <span className="font-bold text-emerald-400">42 hrs</span>
              </div>
              <div className="p-2 bg-slate-900 border border-slate-800/80 rounded flex flex-col gap-0.5">
                <span className="text-[8px] text-slate-500 uppercase">Performance</span>
                <span className="font-bold text-cyan-400">A+ (Top 5%)</span>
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
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Featured Projects
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full mb-8" />
        
        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 max-w-2xl mx-auto">
          {/* Search bar */}
          <div className="relative w-full md:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search projects by tech, title..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-full border text-sm font-medium focus:outline-none transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-900/60 border-slate-800 text-white focus:border-[#00f2fe]/80 focus:ring-1 focus:ring-[#00f2fe]/80' 
                  : 'bg-white border-slate-200 text-slate-800 focus:border-[#4facfe]/80 focus:ring-1 focus:ring-[#4facfe]/80'
              }`}
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-1 md:pb-0 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 border ${
                  selectedCategory === cat.value
                    ? 'bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 border-transparent font-bold'
                    : darkMode
                      ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-250 hover:bg-slate-800/30'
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const ProjectIcon = project.icon;
            return (
              <div 
                key={project.id} 
                className={`rounded-2xl border p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_15px_30px_-10px_rgba(0,242,254,0.15)] ${
                  darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
                } border-slate-700/30`}
              >
                <div>
                  {/* Title & Icon Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20">
                        <ProjectIcon size={22} />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-xl leading-snug">{project.title}</h3>
                        <span className="text-xs text-slate-500 font-medium">{project.subtitle}</span>
                      </div>
                    </div>
                  </div>

                  {/* Project Description */}
                  <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                    {project.desc}
                  </p>

                  {/* Visual Simulation Display */}
                  <div className="mb-6">
                    <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block mb-2">Platform Mockup Demo</span>
                    {renderVisualMockup(project.visualType)}
                  </div>
                </div>

                {/* Footer Content: Tech Tags & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.map((t) => (
                      <span 
                        key={t} 
                        className="text-[10px] px-2.5 py-1 rounded-full font-mono bg-slate-900 border border-slate-800 text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-800/40 pt-4 mt-auto">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`flex items-center gap-2 text-xs font-semibold transition-colors duration-300 ${
                        darkMode ? 'text-gray-400 hover:text-[#00f2fe]' : 'text-slate-600 hover:text-[#4facfe]'
                      }`}
                    >
                      <GithubIcon size={16} />
                      <span>Source Code</span>
                    </a>

                    {project.demo !== "#" && (
                      <a 
                        href={project.demo} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-2 text-xs font-semibold text-[#00f2fe] hover:underline"
                      >
                        <ExternalLink size={16} />
                        <span>Live Preview</span>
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
            <Code size={32} />
          </div>
          <h3 className={`font-semibold text-lg ${darkMode ? 'text-white' : 'text-slate-900'}`}>No projects found</h3>
          <p className="text-sm text-slate-500 mt-1">Try refining your search query or filter tags.</p>
        </div>
      )}
    </section>
  );
};

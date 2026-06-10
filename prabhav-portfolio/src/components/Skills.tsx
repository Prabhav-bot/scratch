import React, { useState } from 'react';
import { Terminal, Globe, Shield, Brain, Wrench, Cpu, CheckCircle } from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

export const Skills: React.FC<SkillsProps> = ({ darkMode }) => {
  const [activeTab, setActiveTab] = useState("all");

  const skillCategories = [
    { id: "all", label: "All Skills", icon: Cpu },
    { id: "languages", label: "Languages & Frameworks", icon: Terminal },
    { id: "geospatial", label: "Geospatial Tech", icon: Globe },
    { id: "domains", label: "Specialized Domains", icon: Shield },
    { id: "ai", label: "AI & Data Analysis", icon: Brain },
    { id: "tools", label: "Professional Tools", icon: Wrench }
  ];

  const skillsData = [
    // Languages & Frameworks
    { name: "Python", category: "languages", level: "Highly Proficient", desc: "Data processing, AI backend, automation" },
    { name: "TypeScript", category: "languages", level: "Experienced", desc: "Type-safe robust frontend & backend apps" },
    { name: "JavaScript", category: "languages", level: "Highly Proficient", desc: "Dynamic rendering & general scripting" },
    { name: "Node.js", category: "languages", level: "Experienced", desc: "REST APIs, asynchronous task processing" },
    { name: "React.js", category: "languages", level: "Highly Proficient", desc: "Component architecture, SPA dashboards" },
    { name: "Tailwind CSS", category: "languages", level: "Highly Proficient", desc: "Responsive layout design, rapid styling" },
    { name: "HTML5 & CSS3", category: "languages", level: "Highly Proficient", desc: "Semantic structure & responsive layouts" },
    
    // Geospatial Tech
    { name: "Cesium.js", category: "geospatial", level: "Specialist", desc: "Virtual globe building & 3D maps rendering" },
    { name: "3D Tiles", category: "geospatial", level: "Specialist", desc: "Level of detail rendering for massive datasets" },
    { name: "Geospatial Mapping", category: "geospatial", level: "Experienced", desc: "Coordinate projections, shape loading" },
    { name: "2D/3D Data Rendering", category: "geospatial", level: "Specialist", desc: "Spatial telemetry & data layer overlays" },

    // Specialized Domains
    { name: "Cyber Security", category: "domains", level: "Experienced", desc: "Intrusion analysis, secure coding standards" },
    { name: "Threat Intelligence", category: "domains", level: "Experienced", desc: "Log monitoring, security metrics evaluation" },
    { name: "HRMS Workflow", category: "domains", level: "Experienced", desc: "Onboarding-to-joining lifecycle flows" },
    { name: "AI-Health Systems", category: "domains", level: "Experienced", desc: "Telemetry ingestion & AI assessment" },

    // AI & Data Analysis
    { name: "GPT-4 Integration", category: "ai", level: "Highly Proficient", desc: "Function calling, prompt engineering, agent flows" },
    { name: "Llama Integration", category: "ai", level: "Experienced", desc: "Local LLM setups & custom RAG pipeline tuning" },
    { name: "OpenAI API", category: "ai", level: "Highly Proficient", desc: "Embeddings, custom assistant implementations" },
    { name: "Gen AI", category: "ai", level: "Highly Proficient", desc: "LLMs, prompt workflows, automated tasking" },
    { name: "Data Analysis", category: "ai", level: "Experienced", desc: "Pandas, data pipelines, visual insights" },

    // Professional Tools
    { name: "Excel & MS Office", category: "tools", level: "Experienced", desc: "Data organization, macros, summary tables" },
    { name: "Google Slides", category: "tools", level: "Experienced", desc: "Technical layouts & client presentation decks" },
    { name: "Git & GitHub", category: "tools", level: "Highly Proficient", desc: "Branch workflow, PR checks, Git hooks" }
  ];

  const filteredSkills = activeTab === "all" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Skills & Core Expertise
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full mb-8" />
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
          {skillCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 border-transparent shadow-[0_0_12px_rgba(0,242,254,0.2)]'
                    : darkMode
                      ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                      : 'border-slate-200 bg-white text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                }`}
              >
                <Icon size={14} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Skills Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className={`p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 flex flex-col justify-between ${
              darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
            } border-slate-700/30`}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-base md:text-lg tracking-tight">{skill.name}</span>
                <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <CheckCircle size={10} />
                  <span>{skill.level}</span>
                </div>
              </div>
              
              {/* Description */}
              <p className={`text-xs md:text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-slate-500'}`}>
                {skill.desc}
              </p>
            </div>
            
            {/* Visual Skill Indicator (Animated Gauge Representation) */}
            <div className="mt-4 pt-3 border-t border-slate-800/30">
              <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${
                    skill.level === "Specialist" 
                      ? "from-[#00f2fe] to-[#4facfe] w-[95%]" 
                      : skill.level === "Highly Proficient"
                        ? "from-[#4facfe] to-[#10b981] w-[88%]"
                        : "from-[#10b981] to-[#00f2fe] w-[75%]"
                  } rounded-full`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

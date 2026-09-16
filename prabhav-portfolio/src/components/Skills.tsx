import React, { useState } from 'react';
import { Terminal, Globe, Shield, Brain, Wrench, Cpu, CheckCircle, Code2 } from 'lucide-react';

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
    { name: "Python", category: "languages", level: "Highly Proficient", desc: "Backend APIs, AI pipelines, system automation & scripting" },
    { name: "TypeScript", category: "languages", level: "Highly Proficient", desc: "Type-safe robust frontend & full-stack applications" },
    { name: "JavaScript", category: "languages", level: "Highly Proficient", desc: "Core language, ESNext features, asynchronous programming" },
    { name: "Node.js", category: "languages", level: "Experienced", desc: "RESTful architecture, Express, server-side data processing" },
    { name: "React.js", category: "languages", level: "Highly Proficient", desc: "Component architecture, state management, SPA dashboards" },
    { name: "Tailwind CSS", category: "languages", level: "Highly Proficient", desc: "Utility-first design systems, responsive layout styling" },
    { name: "HTML5", category: "languages", level: "Highly Proficient", desc: "Semantic markup, modern web accessibility standards" },
    { name: "CSS3", category: "languages", level: "Highly Proficient", desc: "Advanced layouts (Flex/Grid), CSS animations, custom styling" },
    
    // Geospatial Tech
    { name: "Cesium.js", category: "geospatial", level: "Specialist", desc: "Virtual 3D globes, geospatial visualization pipelines, camera controls" },
    { name: "3D Tiles", category: "geospatial", level: "Specialist", desc: "Hierarchical Level of Detail (HLOD) rendering for massive heterogeneous datasets" },
    { name: "Geospatial Mapping", category: "geospatial", level: "Specialist", desc: "Coordinate systems, projections, spatial data ingestion" },
    { name: "2D/3D Data Rendering", category: "geospatial", level: "Specialist", desc: "High-precision rendering pipelines, spatial layer composition" },

    // Specialized Domains
    { name: "Cyber Security", category: "domains", level: "Experienced", desc: "Platform security, secure API design, threat mitigation" },
    { name: "Threat Intelligence", category: "domains", level: "Experienced", desc: "Anomaly detection, security telemetry, real-time protection" },
    { name: "HRMS Workflow", category: "domains", level: "Experienced", desc: "Enterprise employee lifecycle from onboarding to offboarding" },
    { name: "AI-Health Systems", category: "domains", level: "Experienced", desc: "Healthcare process optimization and medical telemetry tracking" },

    // AI & Data Analysis
    { name: "GPT-4", category: "ai", level: "Highly Proficient", desc: "OpenAI API, function calling, personalized curriculum generation" },
    { name: "Llama", category: "ai", level: "Experienced", desc: "Open-source LLM integration, local reasoning engines, prompt tuning" },
    { name: "OpenAI", category: "ai", level: "Highly Proficient", desc: "Embeddings, prompt engineering, agentic workflow development" },
    { name: "Gen AI for Software Dev", category: "ai", level: "Highly Proficient", desc: "Intelligent code assistant flows, NLP parsing & automated pipelines" },
    { name: "Data Analysis", category: "ai", level: "Experienced", desc: "Data aggregation, statistical visualization, dynamic progress telemetry" },

    // Professional Tools
    { name: "Git / GitHub", category: "tools", level: "Highly Proficient", desc: "Version control, branching workflows, PR reviews, CI/CD actions" },
    { name: "Excel", category: "tools", level: "Experienced", desc: "Structured data analysis, reporting, spreadsheet formulas" },
    { name: "MS Office", category: "tools", level: "Experienced", desc: "Technical documentation, specification sheets, team coordination" },
    { name: "Google Slides", category: "tools", level: "Experienced", desc: "High-impact technical presentations, architecture decks" }
  ];

  const filteredSkills = activeTab === "all" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-3">
          <Code2 size={14} />
          Technical Stack
        </div>
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Skills & Technical Proficiencies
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
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all duration-300 ${
                  activeTab === cat.id
                    ? 'bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 border-transparent shadow-[0_0_15px_rgba(0,242,254,0.25)] font-bold'
                    : darkMode
                      ? 'border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:bg-slate-850'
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className={`p-5 rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 flex flex-col justify-between ${
              darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
            } border-slate-700/30 shadow-md`}
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-base md:text-lg tracking-tight">{skill.name}</span>
                <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
                  <CheckCircle size={10} />
                  <span>{skill.level}</span>
                </div>
              </div>
              
              {/* Description */}
              <p className={`text-xs md:text-sm leading-relaxed ${darkMode ? 'text-gray-400' : 'text-slate-600'}`}>
                {skill.desc}
              </p>
            </div>
            
            {/* Visual Skill Gauge */}
            <div className="mt-4 pt-3 border-t border-slate-800/40">
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${
                    skill.level === "Specialist" 
                      ? "from-[#00f2fe] via-[#4facfe] to-[#10b981] w-[96%]" 
                      : skill.level === "Highly Proficient"
                        ? "from-[#4facfe] to-[#10b981] w-[90%]"
                        : "from-[#10b981] to-[#00f2fe] w-[80%]"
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

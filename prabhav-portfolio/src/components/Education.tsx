import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle2 } from 'lucide-react';

interface EducationProps {
  darkMode: boolean;
}

export const Education: React.FC<EducationProps> = ({ darkMode }) => {
  const educationData = {
    institution: "Babu Banarasi Das University",
    location: "Lucknow, Uttar Pradesh",
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science & Engineering",
    period: "June 2022 – June 2026",
    status: "Graduated",
    focusAreas: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (Python, C++)",
      "Database Management Systems (SQL & NoSQL)",
      "Web Technologies & Distributed Systems",
      "Artificial Intelligence & Machine Learning",
      "Network Security & Operating Systems"
    ],
    highlights: [
      "Specialized coursework in Advanced Full-Stack Web Architectures and 3D Visualization pipelines",
      "Active participant in technical symposiums, coding competitions, and hackathons",
      "Capstone engineering focus bridging AI-driven intelligent agents with scalable web backends"
    ]
  };

  return (
    <section id="education" className="py-24 px-4 max-w-5xl mx-auto scroll-mt-12">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider uppercase bg-[#00f2fe]/10 text-[#00f2fe] border border-[#00f2fe]/20 mb-3">
          <GraduationCap size={14} />
          Academic Background
        </div>
        <h2 className={`text-3xl md:text-4xl font-extrabold mb-3 tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>
          Education & Credentials
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-[#00f2fe] to-[#4facfe] mx-auto rounded-full" />
      </div>

      <div className={`rounded-2xl border p-6 md:p-10 transition-all duration-300 relative overflow-hidden ${
        darkMode ? 'glassmorphism text-white' : 'glassmorphism-light text-slate-900'
      } border-slate-700/30 shadow-xl`}>
        
        {/* Subtle accent glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#00f2fe]/10 via-transparent to-transparent pointer-events-none rounded-full blur-2xl" />

        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-slate-800/40">
          <div className="flex items-start gap-4">
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#00f2fe] to-[#4facfe] text-slate-950 shadow-[0_0_20px_rgba(0,242,254,0.3)]">
              <GraduationCap size={28} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <h3 className="text-2xl font-bold tracking-tight">
                  {educationData.institution}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  {educationData.status}
                </span>
              </div>
              <p className="text-base font-semibold text-[#00f2fe]">
                {educationData.degree} in {educationData.major}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-4 lg:gap-2 text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-slate-500" />
              <span>{educationData.period}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-slate-500" />
              <span>{educationData.location}</span>
            </div>
          </div>
        </div>

        {/* Content Breakdown: Coursework & Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
          
          {/* Key Engineering Foundations */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
              <BookOpen size={16} className="text-[#00f2fe]" />
              <span>Key Coursework & Competencies</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {educationData.focusAreas.map((area, idx) => (
                <div 
                  key={idx}
                  className={`p-2.5 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors ${
                    darkMode 
                      ? 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-[#00f2fe]/40' 
                      : 'bg-white/80 border-slate-200 text-slate-700 hover:border-[#4facfe]/40'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00f2fe] flex-shrink-0" />
                  <span className="truncate">{area}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Highlights & Projects */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-sm font-bold uppercase tracking-wider text-slate-400">
              <Award size={16} className="text-[#10b981]" />
              <span>Academic Engineering Highlights</span>
            </div>
            <div className="flex flex-col gap-3">
              {educationData.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  <p className={`text-xs md:text-sm leading-relaxed ${darkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { Terminal, X, Minimize2, Maximize2, CornerDownLeft, Command } from 'lucide-react';

interface DevTerminalProps {
  darkMode: boolean;
  onNavigate: (sectionId: string) => void;
  onOpenResume: () => void;
}

export const DevTerminal: React.FC<DevTerminalProps> = ({ darkMode, onNavigate, onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Array<{ command: string; output: string | React.ReactNode }>>([
    {
      command: "welcome",
      output: (
        <div>
          <p className="text-emerald-400 font-bold">Prabhav Developer Environment v2.4.0 (x86_64-fullstack)</p>
          <p className="text-slate-400 text-xs mt-1">
            Type <span className="text-[#00f2fe] font-mono font-bold">help</span> or click quick actions below to explore commands.
          </p>
        </div>
      )
    }
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let response: string | React.ReactNode = "";

    switch (trimmed) {
      case "help":
        response = (
          <div className="space-y-1 text-xs">
            <p className="text-cyan-300 font-bold">Available Commands:</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">experience</span>: View work history at Akiyama Solution</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">projects</span>: Jump to featured AI & Full-Stack projects</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">skills</span>: List technical skills and frameworks</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">education</span>: View B.Tech in CSE details</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">resume</span>: Open full printable resume modal</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">contact</span>: Show contact details</p>
            <p><span className="text-[#00f2fe] font-mono font-semibold w-24 inline-block">clear</span>: Clear terminal console</p>
          </div>
        );
        break;

      case "experience":
      case "exp":
        response = (
          <div className="text-xs space-y-1">
            <p className="text-emerald-400 font-bold">Akiyama Solution Private Limited (Vadodara, Gujarat)</p>
            <p className="text-slate-300">Role: Full-stack Developer Trainee (previously Intern)</p>
            <p className="text-slate-400">Timeline: Sept 2025 – Present | Trainee: May 2026 – Present</p>
            <p className="text-cyan-300 mt-1">Initiatives: Geospatial Dashboard, 3D Tiles, ARGUS, HRMS, BIO AI</p>
          </div>
        );
        onNavigate("experience");
        break;

      case "projects":
        response = (
          <div className="text-xs space-y-1">
            <p className="text-[#00f2fe] font-bold">1. 3D Canopy Tent Configurator: Interactive 3D/2D WebGL Configurator</p>
            <p className="text-cyan-300 font-bold">2. CareerPathAI: Personalized Learning Path (GPT-4 + Llama)</p>
            <p className="text-emerald-400 font-bold">3. PIAX: AI-Powered Educational Web App (React + Node.js)</p>
          </div>
        );
        onNavigate("projects");
        break;

      case "skills":
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p><strong className="text-white">Languages:</strong> Python, TypeScript, JavaScript, Node.js, React.js, Tailwind</p>
            <p><strong className="text-white">Geospatial:</strong> Cesium.js, 3D Tiles, Spatial Mapping, 2D/3D Rendering</p>
            <p><strong className="text-white">AI:</strong> GPT-4, Llama, OpenAI API, Gen AI for Dev, Data Analysis</p>
            <p><strong className="text-white">Security:</strong> ARGUS Threat Intelligence, Cyber Security</p>
          </div>
        );
        onNavigate("skills");
        break;

      case "education":
      case "edu":
        response = (
          <div className="text-xs space-y-1">
            <p className="text-white font-bold">Babu Banarasi Das University (Lucknow, UP)</p>
            <p className="text-slate-300">B.Tech in Computer Science & Engineering (2022 - 2026)</p>
          </div>
        );
        onNavigate("education");
        break;

      case "resume":
      case "cv":
        response = "Opening resume document...";
        onOpenResume();
        break;

      case "contact":
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p>Email: <a href="mailto:Ssrivastav263@gmail.com" className="text-[#00f2fe]">Ssrivastav263@gmail.com</a></p>
            <p>Phone: +91 70074 34638</p>
            <p>LinkedIn: linkedin.com/in/prabhavsrivastav</p>
          </div>
        );
        onNavigate("contact");
        break;

      case "clear":
      case "cls":
        setHistory([]);
        return;

      default:
        response = (
          <p className="text-red-400 text-xs">
            Command not recognized: '{cmd}'. Type <span className="text-[#00f2fe]">help</span> for valid commands.
          </p>
        );
    }

    setHistory((prev) => [...prev, { command: cmd, output: response }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    executeCommand(input);
    setInput("");
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-3.5 rounded-full bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-slate-950 font-bold shadow-[0_0_20px_rgba(0,242,254,0.4)] hover:scale-110 transition-all duration-300 flex items-center gap-2 group"
        title="Open Full-Stack Terminal"
      >
        <Terminal size={18} />
        <span className="text-xs font-mono hidden md:inline group-hover:inline">Developer CLI</span>
      </button>
    );
  }

  return (
    <div className={`fixed bottom-6 right-6 z-50 w-full max-w-lg transition-all duration-300 shadow-2xl rounded-2xl border overflow-hidden ${
      darkMode ? 'bg-slate-950/95 border-slate-700 text-gray-100' : 'bg-slate-900/95 border-slate-700 text-gray-100'
    } ${isMinimized ? 'h-12' : 'h-[360px]'} flex flex-col font-mono text-xs backdrop-blur-md`}>
      
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 cursor-pointer" onClick={() => setIsOpen(false)} />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 cursor-pointer" onClick={() => setIsMinimized(!isMinimized)} />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="text-slate-400 text-[11px] font-semibold flex items-center gap-1 ml-2">
            <Terminal size={12} className="text-[#00f2fe]" />
            prabhav@dev-env: ~
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMinimized(!isMinimized)}
            className="text-slate-400 hover:text-white p-1"
          >
            {isMinimized ? <Maximize2 size={13} /> : <Minimize2 size={13} />}
          </button>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-white p-1"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Terminal History */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3">
            {history.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-300">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-slate-400">~</span>
                  <span className="text-white font-semibold">{item.command}</span>
                </div>
                <div className="pl-4 text-slate-300">{item.output}</div>
              </div>
            ))}
          </div>

          {/* Quick command pills */}
          <div className="px-3 py-1.5 bg-slate-900/60 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <Command size={10} className="text-[#00f2fe]" /> Quick:
            </span>
            {["experience", "projects", "skills", "education", "resume", "clear"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => executeCommand(cmd)}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[#00f2fe] text-[10px] whitespace-nowrap transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Input Prompt */}
          <form onSubmit={handleSubmit} className="flex items-center gap-2 px-3 py-2 bg-slate-950 border-t border-slate-800">
            <span className="text-emerald-400">➜</span>
            <span className="text-[#00f2fe]">~</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type command (e.g. 'help', 'resume')..."
              className="flex-1 bg-transparent text-white focus:outline-none text-xs font-mono"
            />
            <button type="submit" className="text-slate-400 hover:text-[#00f2fe]">
              <CornerDownLeft size={13} />
            </button>
          </form>
        </>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import {
  Cpu,
  Github,
  Code2,
  Terminal,
  ExternalLink,
  Layers,
  Zap,
  CheckCircle2,
  HardDrive,
  Server,
  Sliders,
  FileCode,
  ShieldCheck,
  ChevronRight,
  BookOpen,
} from 'lucide-react';
import { VENTOY_SUBPROJECTS } from '../data/mockData';

export const SubprojectsAnalysis: React.FC = () => {
  const [selectedSubproject, setSelectedSubproject] = useState(VENTOY_SUBPROJECTS[0].id);

  const activeProject =
    VENTOY_SUBPROJECTS.find((s) => s.id === selectedSubproject) || VENTOY_SUBPROJECTS[0];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
              <Code2 className="w-4 h-4" />
              <span>Reverse Engineering & Subproject Matrix</span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Ventoy & iVentoy Core Architecture Research
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-3xl">
              In-depth research of the official Ventoy ecosystem subprojects: Core Runtime, PXE Engine, Disk Formatters, VentoyVHD hooks, and WebUI plugins.
            </p>
          </div>

          <a
            href="https://github.com/ventoy?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition-all self-start md:self-auto"
          >
            <Github className="w-4 h-4" />
            <span>Official GitHub Repos</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Subprojects Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {VENTOY_SUBPROJECTS.map((sub) => {
          const isSelected = selectedSubproject === sub.id;
          return (
            <button
              key={sub.id}
              onClick={() => setSelectedSubproject(sub.id)}
              className={`p-4 rounded-2xl border text-left transition-all flex flex-col justify-between space-y-2 ${
                isSelected
                  ? 'bg-blue-600/10 border-blue-500 text-white shadow-lg shadow-blue-500/10'
                  : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                  {sub.category}
                </span>
                {isSelected && <Zap className="w-4 h-4 text-cyan-400" />}
              </div>

              <div className="font-bold text-sm text-slate-100 line-clamp-1">{sub.name}</div>
            </button>
          );
        })}
      </div>

      {/* Selected Subproject Reverse-Engineering Detail Panel */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center space-x-3 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                {activeProject.category}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Tech Stack: <span className="text-slate-200">{activeProject.techStack}</span>
              </span>
            </div>
            <h3 className="text-xl font-bold text-white">{activeProject.name}</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl">{activeProject.description}</p>
          </div>

          <a
            href={activeProject.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-xl text-xs font-semibold border border-slate-700 transition-all self-start md:self-auto"
          >
            <Code2 className="w-4 h-4" />
            <span>Browse Source Code</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Two-Column Deep Dive */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Key Architectural Features */}
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
            <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Key Capabilities & Features</span>
            </h4>

            <ul className="space-y-2.5">
              {activeProject.keyFeatures.map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Reverse-Engineered Mechanics Explanation */}
          <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-3">
            <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-amber-400" />
              <span>Reverse-Engineered Low-Level Mechanics</span>
            </h4>

            <p className="text-xs text-slate-300/90 leading-relaxed bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 font-mono">
              {activeProject.reverseEngineeredMechanics}
            </p>
          </div>
        </div>

        {/* Visual Pipeline & Hook Flow Diagram */}
        <div className="bg-slate-950 rounded-xl p-5 border border-slate-800 space-y-4">
          <h4 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Execution Lifecycle & Memory Hook Pipeline</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1 relative">
              <div className="text-[10px] font-mono text-cyan-400 font-bold">STAGE 1</div>
              <div className="font-bold text-slate-200">BIOS / UEFI Handshake</div>
              <div className="text-[11px] text-slate-400">
                Loads iPXE or MBR sector 0 into memory. Verifies Secure Boot keys.
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] font-mono text-cyan-400 font-bold">STAGE 2</div>
              <div className="font-bold text-slate-200">Image Indexing & Map</div>
              <div className="text-[11px] text-slate-400">
                Parses VHD header or ISO offset map. Constructs INT13h / BlockIO hook.
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] font-mono text-cyan-400 font-bold">STAGE 3</div>
              <div className="font-bold text-slate-200">Kernel Driver Injection</div>
              <div className="text-[11px] text-slate-400">
                Applies vdiskchain filter to storport.sys (Windows) or casper hook (Linux).
              </div>
            </div>

            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[10px] font-mono text-cyan-400 font-bold">STAGE 4</div>
              <div className="font-bold text-slate-200">OS Direct Boot</div>
              <div className="text-[11px] text-slate-400">
                Kernel mounts virtual drive as root device. Unattended installation triggers.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

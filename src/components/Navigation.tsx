import React from 'react';
import {
  Server,
  HardDrive,
  Cpu,
  Sliders,
  FileCode,
  Monitor,
  Sparkles,
  Radio,
  Wifi,
  Terminal,
  BookOpen,
} from 'lucide-react';
import { PXEServerConfig } from '../types/iventoy';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  serverConfig: PXEServerConfig;
  activeClientCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  serverConfig,
  activeClientCount,
}) => {
  const isRunning = serverConfig.status === 'running';

  const tabs = [
    { id: 'pxe-center', label: 'iVentoy PXE Center', icon: Server },
    { id: 'images', label: 'Image Library (VHD/ISO)', icon: HardDrive },
    { id: 'subprojects', label: 'Ventoy Architecture', icon: Cpu },
    { id: 'plugson', label: 'VentoyPlugson (JSON)', icon: Sliders },
    { id: 'autoinstall', label: 'AutoInstall Studio', icon: FileCode },
    { id: 'simulator', label: 'Virtual Boot Simulator', icon: Monitor },
    { id: 'ai-assistant', label: 'AI Boot Advisor', icon: Sparkles },
    { id: 'deployment-guide', label: 'Linux 部署與 HTML 手冊', icon: BookOpen },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-slate-100 sticky top-0 z-40 shadow-lg">
      {/* Top Banner Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
            <Radio className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-extrabold text-lg tracking-tight text-white">iVentoy Web</h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                MultiOS Suite v2.0
              </span>
            </div>
            <p className="text-xs text-slate-400">
              PXE Boot Server & Multi-Format (VHD/ISO/IMG) Management Console
            </p>
          </div>
        </div>

        {/* Server Quick Stats */}
        <div className="flex items-center space-x-3 text-xs">
          {/* Status Badge */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isRunning ? 'bg-emerald-400 animate-ping' : 'bg-rose-500'
              }`}
            />
            <span className="font-semibold text-slate-200">
              {isRunning ? 'PXE Active' : 'PXE Offline'}
            </span>
            <span className="text-slate-400 text-[11px] font-mono">
              ({serverConfig.serverIP}:{serverConfig.tftpPort})
            </span>
          </div>

          {/* Active Clients Badge */}
          <div className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700">
            <Wifi className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-slate-300 font-medium">Clients:</span>
            <span className="font-bold text-cyan-400 font-mono">{activeClientCount}</span>
          </div>

          {/* Mode Pill */}
          <div className="hidden sm:flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono">
            <Terminal className="w-3 h-3 text-amber-400" />
            <span>Mode: {serverConfig.dhcpMode}</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/80">
        <nav className="flex space-x-1 overflow-x-auto py-2 scrollbar-none" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

import React, { useState } from 'react';
import {
  FileCode,
  Copy,
  Download,
  Check,
  Plus,
  Trash2,
  Sliders,
  Terminal,
  Settings,
  ShieldAlert,
} from 'lucide-react';
import { AutoInstallTemplate } from '../types/iventoy';
import { AUTO_INSTALL_TEMPLATES } from '../data/mockData';

export const AutoInstallStudio: React.FC = () => {
  const [templates, setTemplates] = useState<AutoInstallTemplate[]>(AUTO_INSTALL_TEMPLATES);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(templates[0].id);
  const [copied, setCopied] = useState(false);

  const activeTemplate = templates.find((t) => t.id === selectedTemplateId) || templates[0];

  // Replace placeholders in active template content
  let processedContent = activeTemplate.content;
  Object.entries(activeTemplate.variables).forEach(([key, value]) => {
    const regex = new RegExp(`{{${key}}}`, 'g');
    processedContent = processedContent.replace(regex, value);
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(processedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([processedContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeTemplate.filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const updateVariable = (varName: string, varValue: string) => {
    setTemplates((prev) =>
      prev.map((tpl) => {
        if (tpl.id === activeTemplate.id) {
          return {
            ...tpl,
            variables: {
              ...tpl.variables,
              [varName]: varValue,
            },
          };
        }
        return tpl;
      })
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
            <FileCode className="w-4 h-4" />
            <span>VentoyAutoInstall Script Studio</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Automated OS Unattended Setup
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Generate zero-touch automated installation scripts for Windows autounattend.xml and Ubuntu Cloud-Init user-data.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Script!' : 'Copy Script'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download {activeTemplate.filename}</span>
          </button>
        </div>
      </div>

      {/* Selector Pills */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
        {templates.map((tpl) => (
          <button
            key={tpl.id}
            onClick={() => setSelectedTemplateId(tpl.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              selectedTemplateId === tpl.id
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            [{tpl.osType}] {tpl.name}
          </button>
        ))}
      </div>

      {/* Main Grid: Variables Editor (Left) & Script Output (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Variables Configuration (1 Col) */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-cyan-400" />
            <span>Template Variable Values</span>
          </h3>

          <div className="space-y-3">
            {Object.entries(activeTemplate.variables).map(([key, val]) => (
              <div key={key}>
                <label className="block text-xs font-medium text-slate-400 mb-1 font-mono">
                  {key}
                </label>
                <input
                  type="text"
                  value={val}
                  onChange={(e) => updateVariable(key, e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="font-semibold text-slate-200">Ventoy AutoInstall Injector:</div>
            <p className="text-[11px] leading-relaxed">
              When a client boots via iVentoy, the PXE server mounts this script file directly into memory or virtual floppy drive (`A:\autounattend.xml`), ensuring zero user interaction during setup.
            </p>
          </div>
        </div>

        {/* Script Code Viewer (2 Cols) */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold text-white font-mono">
                {activeTemplate.filename}
              </span>
            </div>
            <span className="text-[10px] font-mono bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
              Processed Content
            </span>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300/90 overflow-x-auto flex-1 min-h-[480px] leading-relaxed">
            {processedContent}
          </pre>
        </div>
      </div>
    </div>
  );
};

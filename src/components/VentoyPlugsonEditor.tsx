import React, { useState } from 'react';
import {
  Sliders,
  Copy,
  Download,
  Check,
  Plus,
  Trash2,
  FileCode,
  Palette,
  Shield,
  HardDrive,
  RefreshCw,
} from 'lucide-react';
import { VentoyPluginConfig, BootImage, AutoInstallTemplate } from '../types/iventoy';
import { DEFAULT_VENTOY_JSON } from '../data/mockData';

interface VentoyPlugsonEditorProps {
  images: BootImage[];
  templates: AutoInstallTemplate[];
}

export const VentoyPlugsonEditor: React.FC<VentoyPlugsonEditorProps> = ({
  images,
  templates,
}) => {
  const [config, setConfig] = useState<VentoyPluginConfig>(DEFAULT_VENTOY_JSON);
  const [copied, setCopied] = useState(false);

  const jsonString = JSON.stringify(config, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ventoy.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const addPersistenceMapping = () => {
    if (images.length === 0) return;
    const firstImg = images[0];
    setConfig((prev) => ({
      ...prev,
      persistence: [
        ...prev.persistence,
        {
          image: `/${firstImg.filename}`,
          backend: `/ventoy/persistence/${firstImg.filename.replace(/\.[^/.]+$/, '')}_save.dat`,
          autosize: true,
        },
      ],
    }));
  };

  const removePersistenceMapping = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      persistence: prev.persistence.filter((_, i) => i !== index),
    }));
  };

  const addAutoInstallMapping = () => {
    if (images.length === 0 || templates.length === 0) return;
    setConfig((prev) => ({
      ...prev,
      autoInstall: [
        ...prev.autoInstall,
        {
          image: `/${images[0].filename}`,
          template: `/ventoy/script/${templates[0].filename}`,
        },
      ],
    }));
  };

  const removeAutoInstallMapping = (index: number) => {
    setConfig((prev) => ({
      ...prev,
      autoInstall: prev.autoInstall.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
            <Sliders className="w-4 h-4" />
            <span>VentoyPlugson Web Configurator</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            ventoy.json Plugin Editor
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Visually configure themes, persistent storage overlays, auto-install script bindings, and security controls for your Ventoy drives.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-semibold transition-all"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied JSON!' : 'Copy ventoy.json'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-600/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download ventoy.json</span>
          </button>
        </div>
      </div>

      {/* Editor Main Layout (2 Cols: Left Controls, Right JSON Output) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column: Visual Settings */}
        <div className="space-y-6">
          {/* Theme & Display Settings */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2 border-b border-slate-800 pb-3">
              <Palette className="w-4 h-4 text-purple-400" />
              <span>Theme & Display Settings</span>
            </h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  GFX Mode Resolution
                </label>
                <select
                  value={config.theme.gfxmode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, gfxmode: e.target.value },
                    }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="1920x1080">1920x1080 (Full HD)</option>
                  <option value="1366x768">1366x768 (Laptop Standard)</option>
                  <option value="1024x768">1024x768 (Legacy XGA)</option>
                  <option value="2560x1440">2560x1440 (2K QHD)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Display Mode
                </label>
                <select
                  value={config.theme.display_mode}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      theme: { ...prev.theme, display_mode: e.target.value as any },
                    }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="GUI">Graphical (GUI Theme)</option>
                  <option value="CLI">Text Mode (CLI Console)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">
                Theme File Relative Path
              </label>
              <input
                type="text"
                value={config.theme.file}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    theme: { ...prev.theme, file: e.target.value },
                  }))
                }
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Plugin Control Flags */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2 border-b border-slate-800 pb-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span>Core Feature Toggles</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <label className="flex items-center space-x-2 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.control.ventoy_auto_install}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      control: { ...prev.control, ventoy_auto_install: e.target.checked },
                    }))
                  }
                  className="rounded text-blue-600 focus:ring-0 bg-slate-900 border-slate-700"
                />
                <span className="text-slate-200 font-medium">Auto Install Engine</span>
              </label>

              <label className="flex items-center space-x-2 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.control.ventoy_persistence}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      control: { ...prev.control, ventoy_persistence: e.target.checked },
                    }))
                  }
                  className="rounded text-blue-600 focus:ring-0 bg-slate-900 border-slate-700"
                />
                <span className="text-slate-200 font-medium">Persistence Overlays</span>
              </label>

              <label className="flex items-center space-x-2 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.control.ventoy_vdiskchain}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      control: { ...prev.control, ventoy_vdiskchain: e.target.checked },
                    }))
                  }
                  className="rounded text-blue-600 focus:ring-0 bg-slate-900 border-slate-700"
                />
                <span className="text-slate-200 font-medium">VentoyVHD Driver</span>
              </label>

              <label className="flex items-center space-x-2 p-3 bg-slate-800/80 rounded-xl border border-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.control.ventoy_password}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      control: { ...prev.control, ventoy_password: e.target.checked },
                    }))
                  }
                  className="rounded text-blue-600 focus:ring-0 bg-slate-900 border-slate-700"
                />
                <span className="text-slate-200 font-medium">Menu Password Protect</span>
              </label>
            </div>
          </div>

          {/* Persistence Overlay Mappings */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <HardDrive className="w-4 h-4 text-cyan-400" />
                <span>Persistence Overlay Mappings</span>
              </h3>
              <button
                onClick={addPersistenceMapping}
                className="p-1.5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg text-xs font-semibold transition-all flex items-center space-x-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Map</span>
              </button>
            </div>

            <div className="space-y-3">
              {config.persistence.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-300">
                      Rule #{idx + 1}
                    </span>
                    <button
                      onClick={() => removePersistenceMapping(idx)}
                      className="p-1 text-slate-400 hover:text-rose-400 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">
                        Target Image
                      </label>
                      <input
                        type="text"
                        value={item.image}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig((prev) => {
                            const updated = [...prev.persistence];
                            updated[idx].image = val;
                            return { ...prev, persistence: updated };
                          });
                        }}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-slate-400 mb-0.5">
                        Backend Overlay Dat File
                      </label>
                      <input
                        type="text"
                        value={item.backend}
                        onChange={(e) => {
                          const val = e.target.value;
                          setConfig((prev) => {
                            const updated = [...prev.persistence];
                            updated[idx].backend = val;
                            return { ...prev, persistence: updated };
                          });
                        }}
                        className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs font-mono text-slate-100"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live ventoy.json Preview Code Panel */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <FileCode className="w-4 h-4 text-blue-400" />
              <span>Live ventoy.json Output</span>
            </h3>

            <button
              onClick={() => setConfig(DEFAULT_VENTOY_JSON)}
              className="flex items-center space-x-1 text-xs text-slate-400 hover:text-slate-200"
            >
              <RefreshCw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300/90 overflow-x-auto flex-1 min-h-[450px] leading-relaxed">
            {jsonString}
          </pre>
        </div>
      </div>
    </div>
  );
};

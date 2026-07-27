import React, { useState } from 'react';
import {
  X,
  HardDrive,
  Cpu,
  Terminal,
  FileCode,
  ShieldCheck,
  Save,
  Copy,
  Check,
} from 'lucide-react';
import { BootImage } from '../types/iventoy';

interface ImageDetailModalProps {
  image: BootImage;
  onClose: () => void;
  onSave: (updated: BootImage) => void;
}

export const ImageDetailModal: React.FC<ImageDetailModalProps> = ({
  image,
  onClose,
  onSave,
}) => {
  const [kernelParams, setKernelParams] = useState(image.kernelParams || '');
  const [initrdPath, setInitrdPath] = useState(image.initrdPath || '');
  const [copiedSha, setCopiedSha] = useState(false);

  const handleSave = () => {
    onSave({
      ...image,
      kernelParams: kernelParams || undefined,
      initrdPath: initrdPath || undefined,
    });
    onClose();
  };

  const copySha = () => {
    navigator.clipboard.writeText(image.sha256);
    setCopiedSha(true);
    setTimeout(() => setCopiedSha(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <HardDrive className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-600/20 text-blue-300 border border-blue-500/30 uppercase">
                  {image.type}
                </span>
                <span className="text-[10px] font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                  {image.osCategory}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white mt-0.5">{image.name}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Format Specific Properties */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Filename</span>
            <span className="font-mono text-slate-200 font-semibold truncate block">
              {image.filename}
            </span>
          </div>

          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">File Size</span>
            <span className="font-mono text-slate-200 font-semibold">
              {(image.sizeMB / 1024).toFixed(2)} GB ({image.sizeMB} MB)
            </span>
          </div>

          <div className="bg-slate-800/60 p-3 rounded-xl border border-slate-800">
            <span className="text-slate-400 block text-[10px]">Architecture & Boot</span>
            <span className="font-semibold text-purple-300">
              {image.architecture} ({image.bootMode})
            </span>
          </div>
        </div>

        {/* VHD / VHDX Geometry Deep Dive */}
        {(image.type === 'VHD' || image.type === 'VHDX') && (
          <div className="p-4 bg-purple-950/20 rounded-xl border border-purple-800/30 space-y-2 text-xs">
            <div className="font-bold text-purple-300 flex items-center space-x-2">
              <Cpu className="w-4 h-4" />
              <span>VentoyVHD Kernel Driver Geometry Analysis</span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
              <div>
                Disk Allocation Type: <span className="font-bold font-mono">{image.vhdType}</span>
              </div>
              <div>
                Sector Translation: <span className="font-bold font-mono">{image.vhdSectorSize} Bytes</span>
              </div>
              <div className="col-span-2 text-slate-400 text-[10px]">
                Memory Hook: Patches storport.sys & vboot driver dynamically before Windows kernel initialization.
              </div>
            </div>
          </div>
        )}

        {/* Kernel Cmdline & Initrd Config */}
        <div className="space-y-3 pt-2">
          <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Kernel Boot Cmdline & Initrd Paths</span>
          </h4>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Kernel Command Line Parameters</label>
            <input
              type="text"
              value={kernelParams}
              onChange={(e) => setKernelParams(e.target.value)}
              placeholder="e.g. boot=casper quiet splash ---"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-xs text-slate-400 mb-1">Initrd Ramdisk Path</label>
            <input
              type="text"
              value={initrdPath}
              onChange={(e) => setInitrdPath(e.target.value)}
              placeholder="e.g. /casper/initrd"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>

        {/* SHA256 Checksum */}
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs font-mono">
          <div className="truncate pr-2">
            <span className="text-slate-500 block text-[10px]">SHA256 Integrity Hash</span>
            <span className="text-cyan-400/90 text-[11px]">{image.sha256}</span>
          </div>
          <button
            onClick={copySha}
            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all"
          >
            {copiedSha ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-2 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center space-x-2 px-5 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
          >
            <Save className="w-4 h-4" />
            <span>Save Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

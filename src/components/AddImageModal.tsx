import React, { useState } from 'react';
import { X, HardDrive, Plus, Cpu, Terminal } from 'lucide-react';
import { BootImage, BootImageType, OSCategory, ArchType, BootModeType } from '../types/iventoy';

interface AddImageModalProps {
  onClose: () => void;
  onAddImage: (newImg: BootImage) => void;
}

export const AddImageModal: React.FC<AddImageModalProps> = ({ onClose, onAddImage }) => {
  const [name, setName] = useState('');
  const [filename, setFilename] = useState('');
  const [sizeGB, setSizeGB] = useState('4.5');
  const [type, setType] = useState<BootImageType>('ISO');
  const [osCategory, setOsCategory] = useState<OSCategory>('Linux');
  const [architecture, setArchitecture] = useState<ArchType>('x86_64');
  const [bootMode, setBootMode] = useState<BootModeType>('Both');
  const [vhdType, setVhdType] = useState<'Dynamic' | 'Fixed'>('Dynamic');
  const [vhdSectorSize, setVhdSectorSize] = useState<512 | 4096>(512);
  const [description, setDescription] = useState('');
  const [kernelParams, setKernelParams] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !filename) return;

    const sizeMB = Math.round(parseFloat(sizeGB || '4.5') * 1024);

    const newImg: BootImage = {
      id: `img-${Date.now()}`,
      name,
      filename,
      sizeMB,
      type,
      osCategory,
      architecture,
      bootMode,
      status: 'Active',
      vhdType: type === 'VHD' || type === 'VHDX' ? vhdType : undefined,
      vhdSectorSize: type === 'VHD' || type === 'VHDX' ? vhdSectorSize : undefined,
      kernelParams: kernelParams || undefined,
      ventoyHookVerified: true,
      description: description || `${type} boot image for ${name}`,
      sha256: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      uploadDate: new Date().toISOString().split('T')[0],
    };

    onAddImage(newImg);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/75 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Plus className="w-5 h-5 text-blue-400" />
            <span>Add Boot Image to iVentoy</span>
          </h3>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-400 mb-1">Display Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Debian 12.5 Bookworm Live"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 mb-1">Filename</label>
              <input
                type="text"
                required
                placeholder="debian-12.5.iso"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1">Size (GB)</label>
              <input
                type="number"
                step="0.1"
                required
                value={sizeGB}
                onChange={(e) => setSizeGB(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-slate-400 mb-1">Image Format Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-500"
              >
                <option value="ISO">ISO (Optical Disc Image)</option>
                <option value="VHD">VHD (Virtual Hard Disk)</option>
                <option value="VHDX">VHDX (Hyper-V VHDX 4K)</option>
                <option value="IMG">IMG (Raw Sector Disk)</option>
                <option value="RAW">RAW (DD Raw Image)</option>
                <option value="WIM">WIM (Windows Imaging Format)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 mb-1">OS Category</label>
              <select
                value={osCategory}
                onChange={(e) => setOsCategory(e.target.value as any)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-500"
              >
                <option value="Linux">Linux</option>
                <option value="Windows">Windows</option>
                <option value="WinPE">WinPE</option>
                <option value="BSD">FreeBSD / OpenBSD</option>
                <option value="Hypervisor">Hypervisor</option>
                <option value="Utility">Utility</option>
              </select>
            </div>
          </div>

          {(type === 'VHD' || type === 'VHDX') && (
            <div className="p-3 bg-purple-950/20 border border-purple-800/40 rounded-xl space-y-2">
              <div className="font-bold text-purple-300">VHD/VHDX Ventoy Driver Geometry</div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-slate-400">VHD Type</label>
                  <select
                    value={vhdType}
                    onChange={(e) => setVhdType(e.target.value as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-100"
                  >
                    <option value="Dynamic">Dynamic Expanding</option>
                    <option value="Fixed">Fixed Size</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400">Sector Size</label>
                  <select
                    value={vhdSectorSize}
                    onChange={(e) => setVhdSectorSize(Number(e.target.value) as any)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-100"
                  >
                    <option value={512}>512 Bytes (Standard)</option>
                    <option value={4096}>4096 Bytes (4K Native VHDX)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-slate-400 mb-1">Kernel Cmdline Parameters (Optional)</label>
            <input
              type="text"
              placeholder="quiet splash boot=casper"
              value={kernelParams}
              onChange={(e) => setKernelParams(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="block text-slate-400 mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Description of OS image..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
            >
              Add to Library
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

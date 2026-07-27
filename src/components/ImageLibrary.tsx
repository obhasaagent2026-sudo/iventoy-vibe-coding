import React, { useState } from 'react';
import {
  HardDrive,
  Search,
  Plus,
  Filter,
  Layers,
  Terminal,
  CheckCircle,
  AlertCircle,
  Sliders,
  FileCode,
  Download,
  Trash2,
  Info,
  Disc,
  Cpu,
  Check,
} from 'lucide-react';
import { BootImage, BootImageType, OSCategory } from '../types/iventoy';

interface ImageLibraryProps {
  images: BootImage[];
  setImages: React.Dispatch<React.SetStateAction<BootImage[]>>;
  onSelectImageDetail: (image: BootImage) => void;
  onOpenAddModal: () => void;
}

export const ImageLibrary: React.FC<ImageLibraryProps> = ({
  images,
  setImages,
  onSelectImageDetail,
  onOpenAddModal,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const filteredImages = images.filter((img) => {
    const matchesSearch =
      img.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      img.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
      img.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'ALL' || img.type === selectedType;
    const matchesCategory = selectedCategory === 'ALL' || img.osCategory === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  const handleDeleteImage = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to remove this boot image from the server library?')) {
      setImages((prev) => prev.filter((img) => img.id !== id));
    }
  };

  const getTypeBadge = (type: BootImageType) => {
    switch (type) {
      case 'VHD':
      case 'VHDX':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'ISO':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'IMG':
      case 'RAW':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
      case 'WIM':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Actions */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
            <HardDrive className="w-7 h-7 text-cyan-400" />
            <span>Boot Image Library (ISO / VHD / IMG)</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Manage multi-format operating system boot images with native VentoyVHD & vdiskchain kernel hooks.
          </p>
        </div>

        <button
          onClick={onOpenAddModal}
          className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20 transition-all self-start md:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Upload / Add Boot Image</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ISO, VHD, or OS name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {/* Format Type Pill Selector */}
          <div className="flex items-center space-x-1 p-1 bg-slate-800 rounded-xl">
            {['ALL', 'ISO', 'VHD', 'VHDX', 'IMG'].map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  selectedType === type
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* OS Category Selector */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          >
            <option value="ALL">All OS Categories</option>
            <option value="Linux">Linux Distributions</option>
            <option value="Windows">Windows OS</option>
            <option value="WinPE">WinPE Emergency</option>
            <option value="BSD">FreeBSD / OpenBSD</option>
            <option value="Hypervisor">Hypervisors (Proxmox/ESXi)</option>
            <option value="Utility">Utilities (MemTest)</option>
          </select>
        </div>
      </div>

      {/* Images Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredImages.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-slate-900 rounded-2xl border border-slate-800">
            <HardDrive className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-300">No Boot Images Found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
              No image matches the current filter criteria. Try clearing search keywords or upload a new ISO/VHD file.
            </p>
          </div>
        ) : (
          filteredImages.map((image) => (
            <div
              key={image.id}
              onClick={() => onSelectImageDetail(image)}
              className="bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-700 p-5 shadow-lg hover:shadow-cyan-500/5 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
            >
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${getTypeBadge(
                        image.type
                      )}`}
                    >
                      {image.type}
                    </span>
                    <span className="text-[10px] font-medium text-slate-400 bg-slate-800 px-2 py-0.5 rounded">
                      {image.osCategory}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1">
                    <span className="text-[11px] font-mono font-bold text-slate-300 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                      {(image.sizeMB / 1024).toFixed(2)} GB
                    </span>
                    <button
                      onClick={(e) => handleDeleteImage(image.id, e)}
                      className="p-1 text-slate-500 hover:text-rose-400 rounded transition-all opacity-0 group-hover:opacity-100"
                      title="Delete Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                  {image.name}
                </h3>

                <p className="text-xs text-slate-400 font-mono truncate bg-slate-950 p-2 rounded-lg border border-slate-800/80">
                  {image.filename}
                </p>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {image.description}
                </p>
              </div>

              {/* Technical Meta & Flags */}
              <div className="space-y-3 pt-3 border-t border-slate-800/80 text-xs">
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="bg-slate-800/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block">Arch & Mode</span>
                    <span className="font-semibold text-slate-200">
                      {image.architecture} ({image.bootMode})
                    </span>
                  </div>

                  <div className="bg-slate-800/60 p-2 rounded-lg border border-slate-800">
                    <span className="text-slate-500 block">Ventoy Hook</span>
                    <span className="font-semibold text-emerald-400 flex items-center space-x-1">
                      <Check className="w-3 h-3" />
                      <span>Verified</span>
                    </span>
                  </div>
                </div>

                {/* VHD Specific Info */}
                {(image.type === 'VHD' || image.type === 'VHDX') && (
                  <div className="bg-purple-950/30 p-2.5 rounded-lg border border-purple-800/40 text-[11px] space-y-1">
                    <div className="flex items-center justify-between text-purple-300 font-semibold">
                      <span>VentoyVHD Kernel Driver</span>
                      <span className="font-mono">{image.vhdType} VHD</span>
                    </div>
                    <div className="text-slate-400 text-[10px] flex items-center justify-between">
                      <span>Sector Geometry:</span>
                      <span className="font-mono text-purple-300">
                        {image.vhdSectorSize || 512} Bytes / Sector
                      </span>
                    </div>
                  </div>
                )}

                {/* Kernel Cmdline snippet */}
                {image.kernelParams && (
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800 font-mono text-[10px] text-amber-300/90 truncate">
                    cmdline: {image.kernelParams}
                  </div>
                )}

                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Added: {image.uploadDate}</span>
                  <span className="text-cyan-400 group-hover:underline font-semibold flex items-center space-x-1">
                    <span>Inspect Details</span>
                    <Info className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

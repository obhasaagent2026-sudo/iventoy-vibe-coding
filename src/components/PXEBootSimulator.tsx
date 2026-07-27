import React, { useState, useEffect } from 'react';
import {
  Monitor,
  Play,
  RotateCcw,
  FastForward,
  Power,
  HardDrive,
  Terminal,
  Cpu,
  CheckCircle2,
  Sliders,
  Layers,
} from 'lucide-react';
import { BootImage } from '../types/iventoy';

interface PXEBootSimulatorProps {
  images: BootImage[];
}

export const PXEBootSimulator: React.FC<PXEBootSimulatorProps> = ({ images }) => {
  const [selectedImageId, setSelectedImageId] = useState<string>(images[0]?.id || '');
  const [bootMode, setBootMode] = useState<'UEFI_X64' | 'BIOS' | 'UEFI_ARM64'>('UEFI_X64');
  const [bootStage, setBootStage] = useState<
    'OFF' | 'DHCP_HANDSHAKE' | 'TFTP_IPXE' | 'VENTOY_MENU' | 'LOADING_KERNEL' | 'OS_BOOTED'
  >('OFF');
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState<number>(0);
  const [activeMenuIndex, setActiveMenuIndex] = useState<number>(0);

  const selectedImage = images.find((i) => i.id === selectedImageId) || images[0];

  // Start simulation sequence
  const startBoot = () => {
    setBootStage('DHCP_HANDSHAKE');
    setProgress(10);
    setLogs([
      '[PXE ROM v2.1] Initializing Intel e1000 Gigabit Network Adapter...',
      'MAC Address: 52:54:00:12:34:56',
      'Sending DHCPDISCOVER on port 67...',
      'DHCP OFFER received from iVentoy Server (192.168.1.100)',
      'Assigned Client IP: 192.168.1.188 | Option 66: 192.168.1.100',
    ]);
  };

  const nextStage = () => {
    if (bootStage === 'DHCP_HANDSHAKE') {
      setBootStage('TFTP_IPXE');
      setProgress(35);
      setLogs((prev) => [
        ...prev,
        'TFTP: Requesting ipxe.efi from 192.168.1.100...',
        'iPXE 1.21.1+ (g84a2) -- Open Source Network Boot Firmware',
        'Features: DNS HTTP HTTPS iSCSI TFTP VLAN SRP b43 ELF MBOX PXE PXEXT',
        'Configuring (net0 52:54:00:12:34:56)...... ok',
        'Executing http://192.168.1.100:16000/ventoy_ipxe.cfg',
      ]);
    } else if (bootStage === 'TFTP_IPXE') {
      setBootStage('VENTOY_MENU');
      setProgress(60);
      setLogs((prev) => [
        ...prev,
        'iVentoy Core Module Loaded in RAM.',
        'Hooking UEFI BlockIO protocol handles...',
        'Parsing ventoy.json plugin configurations...',
        'Rendering Ventoy Graphical Boot Menu (1920x1080)...',
      ]);
    } else if (bootStage === 'VENTOY_MENU') {
      setBootStage('LOADING_KERNEL');
      setProgress(85);
      setLogs((prev) => [
        ...prev,
        `Booting image: ${selectedImage.name} (${selectedImage.filename})`,
        selectedImage.type === 'VHD' || selectedImage.type === 'VHDX'
          ? `[VentoyVHD] Injecting vdiskchain driver for ${selectedImage.vhdType} VHD (${selectedImage.vhdSectorSize}b sector)`
          : `[Ventoy Core] Patching initrd ramdisk /casper/initrd with loopback hook...`,
        'Transferring memory pages to Linux/Windows kernel entry point...',
      ]);
    } else if (bootStage === 'LOADING_KERNEL') {
      setBootStage('OS_BOOTED');
      setProgress(100);
      setLogs((prev) => [
        ...prev,
        '======================================================',
        `SUCCESS: Client successfully booted into ${selectedImage.name}!`,
        'Network boot completed with zero error codes.',
      ]);
    }
  };

  const powerOff = () => {
    setBootStage('OFF');
    setProgress(0);
    setLogs([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400 mb-1">
            <Monitor className="w-4 h-4" />
            <span>Virtual PXE Client Boot Test Sandbox</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Interactive PXE Boot Simulator
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            Simulate network client hardware booting into VHD, VHDX, ISO, and IMG boot targets step-by-step.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center space-x-3">
          {bootStage === 'OFF' ? (
            <button
              onClick={startBoot}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Power className="w-4 h-4" />
              <span>Power On Client</span>
            </button>
          ) : (
            <>
              <button
                onClick={nextStage}
                disabled={bootStage === 'OS_BOOTED'}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white disabled:opacity-50 transition-all"
              >
                <FastForward className="w-4 h-4" />
                <span>Advance Boot Stage</span>
              </button>

              <button
                onClick={powerOff}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset / Power Off</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Simulator Settings Bar */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 shadow-lg grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Select Boot Target Image
          </label>
          <select
            value={selectedImageId}
            onChange={(e) => setSelectedImageId(e.target.value)}
            disabled={bootStage !== 'OFF'}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
          >
            {images.map((img) => (
              <option key={img.id} value={img.id}>
                [{img.type}] {img.name} ({img.filename})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Client Firmware Boot Mode
          </label>
          <select
            value={bootMode}
            onChange={(e) => setBootMode(e.target.value as any)}
            disabled={bootStage !== 'OFF'}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 disabled:opacity-50"
          >
            <option value="UEFI_X64">UEFI x86_64 (Modern Hardware)</option>
            <option value="BIOS">Legacy BIOS (INT 13h)</option>
            <option value="UEFI_ARM64">UEFI ARM64 (Apple Silicon / Snapdragon)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">
            Current Boot Pipeline Phase
          </label>
          <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 font-bold flex items-center justify-between">
            <span>{bootStage}</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Virtual Monitor Screen */}
      <div className="bg-black rounded-2xl border-4 border-slate-800 p-6 shadow-2xl min-h-[480px] flex flex-col justify-between font-mono text-xs relative overflow-hidden">
        {/* Screen Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 text-slate-500 text-[11px]">
          <div className="flex items-center space-x-2">
            <span
              className={`w-2 h-2 rounded-full ${
                bootStage === 'OFF' ? 'bg-slate-600' : 'bg-emerald-400 animate-ping'
              }`}
            />
            <span>Virtual Monitor Framebuffer (1920x1080 @ 60Hz)</span>
          </div>
          <span>Mode: {bootMode}</span>
        </div>

        {/* Screen Body Content based on Boot Stage */}
        <div className="flex-1 py-6">
          {bootStage === 'OFF' && (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 space-y-3 my-12">
              <Power className="w-12 h-12 stroke-[1.5]" />
              <div className="text-sm font-bold text-slate-500">Virtual Client Machine Powered Off</div>
              <p className="text-xs text-slate-600 max-w-sm">
                Click 'Power On Client' above to simulate PXE network booting.
              </p>
            </div>
          )}

          {(bootStage === 'DHCP_HANDSHAKE' || bootStage === 'TFTP_IPXE') && (
            <div className="space-y-1.5 text-cyan-300/90 font-mono">
              {logs.map((log, idx) => (
                <div key={idx}>{log}</div>
              ))}
            </div>
          )}

          {bootStage === 'VENTOY_MENU' && (
            <div className="bg-slate-900/90 border-2 border-cyan-500/40 rounded-xl p-6 shadow-2xl max-w-2xl mx-auto space-y-4 text-slate-100">
              {/* Ventoy Boot Screen Simulation */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-cyan-500 rounded flex items-center justify-center font-bold text-black text-xs">
                    V
                  </div>
                  <span className="font-bold text-sm tracking-wide text-cyan-300">
                    Ventoy v1.0.99 iVentoy PXE
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">
                  [F1 Memdisk] [F2 Power] [F3 TreeView] [F4 LocalBoot]
                </span>
              </div>

              {/* Menu Items */}
              <div className="space-y-1.5 py-2">
                {images.map((img, idx) => {
                  const isSelected = img.id === selectedImage.id;
                  return (
                    <div
                      key={img.id}
                      className={`px-4 py-2 rounded-lg text-xs font-mono flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-600 text-white font-bold shadow'
                          : 'bg-slate-800/60 text-slate-300'
                      }`}
                    >
                      <span>
                        {isSelected ? '>&nbsp;' : '&nbsp;&nbsp;'} [{img.type}] {img.name}
                      </span>
                      <span className="text-[10px] opacity-80">{img.filename}</span>
                    </div>
                  );
                })}
              </div>

              <div className="text-[11px] text-slate-400 text-center pt-2 border-t border-slate-800">
                Press [ENTER] to boot selected image via VentoyVHD / ISO hook
              </div>
            </div>
          )}

          {(bootStage === 'LOADING_KERNEL' || bootStage === 'OS_BOOTED') && (
            <div className="space-y-3">
              <div className="space-y-1 text-emerald-400 font-mono">
                {logs.map((log, idx) => (
                  <div key={idx}>{log}</div>
                ))}
              </div>

              {bootStage === 'OS_BOOTED' && (
                <div className="mt-6 p-6 bg-emerald-950/40 rounded-xl border border-emerald-500/40 text-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <div className="text-base font-bold text-white">
                    {selectedImage.name} is Active!
                  </div>
                  <p className="text-xs text-emerald-300/80 max-w-md mx-auto">
                    Client machine successfully initialized kernel & root file system from iVentoy PXE server.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Screen Bottom Status Bar */}
        <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between text-[11px] text-slate-500">
          <span>Target: {selectedImage.filename}</span>
          <span>Status: {bootStage}</span>
        </div>
      </div>
    </div>
  );
};

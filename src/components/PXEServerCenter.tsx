import React, { useState, useEffect } from 'react';
import {
  Play,
  Square,
  RefreshCw,
  Network,
  Settings,
  Users,
  Plus,
  Trash2,
  ListFilter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Sliders,
  Database,
  Activity,
  Laptop,
  Terminal,
  Download,
  Info,
  ExternalLink,
  ShieldAlert,
  Radio,
  Copy,
  Check,
  Zap,
} from 'lucide-react';
import { PXEServerConfig, PXEClientSession, BootImage, MACFilterRule } from '../types/iventoy';

interface PXEServerCenterProps {
  serverConfig: PXEServerConfig;
  setServerConfig: React.Dispatch<React.SetStateAction<PXEServerConfig>>;
  clientSessions: PXEClientSession[];
  setClientSessions: React.Dispatch<React.SetStateAction<PXEClientSession[]>>;
  images: BootImage[];
}

export const PXEServerCenter: React.FC<PXEServerCenterProps> = ({
  serverConfig,
  setServerConfig,
  clientSessions,
  setClientSessions,
  images,
}) => {
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [showAddMacModal, setShowAddMacModal] = useState(false);
  const [newMac, setNewMac] = useState('');
  const [newIp, setNewIp] = useState('');
  const [newImageId, setNewImageId] = useState('');
  const [newNote, setNewNote] = useState('');

  // Modals for Real Client Integration & Local LAN Deployment
  const [showRealClientModal, setShowRealClientModal] = useState(false);
  const [showDockerModal, setShowDockerModal] = useState(false);
  const [realMac, setRealMac] = useState('00:15:5D:88:21:4B');
  const [realIp, setRealIp] = useState('192.168.1.188');
  const [realHost, setRealHost] = useState('BareMetal-ThinkPad-T14');
  const [realVendor, setRealVendor] = useState('Intel I219-LM Gigabit PXE NIC');
  const [isSendingHeartbeat, setIsSendingHeartbeat] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const isRunning = serverConfig.status === 'running';

  // Fetch real client sessions from Express server API on mount and on refresh
  const fetchServerClients = async () => {
    try {
      const res = await fetch('/api/pxe/clients');
      if (res.ok) {
        const data = await res.json();
        if (data.clients && Array.isArray(data.clients) && data.clients.length > 0) {
          // Merge with current client sessions avoiding duplicates
          setClientSessions(data.clients);
        }
      }
    } catch (err) {
      console.log('Using local client state');
    }
  };

  useEffect(() => {
    fetchServerClients();
  }, []);

  const toggleServer = () => {
    setServerConfig((prev) => ({
      ...prev,
      status: prev.status === 'running' ? 'stopped' : 'running',
    }));
  };

  const handleDhcpModeChange = (mode: PXEServerConfig['dhcpMode']) => {
    setServerConfig((prev) => ({ ...prev, dhcpMode: mode }));
  };

  const handleAddMacBinding = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMac) return;

    const newRule: MACFilterRule = {
      id: `mac-${Date.now()}`,
      mac: newMac.toUpperCase(),
      ip: newIp || undefined,
      assignedImageId: newImageId || undefined,
      note: newNote || 'Manual MAC Rule',
    };

    setServerConfig((prev) => ({
      ...prev,
      macFilters: [...prev.macFilters, newRule],
    }));

    setNewMac('');
    setNewIp('');
    setNewImageId('');
    setNewNote('');
    setShowAddMacModal(false);
  };

  const removeMacBinding = (id: string) => {
    setServerConfig((prev) => ({
      ...prev,
      macFilters: prev.macFilters.filter((rule) => rule.id !== id),
    }));
  };

  const handleSendRealHeartbeat = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingHeartbeat(true);

    try {
      const res = await fetch('/api/pxe/client-heartbeat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mac: realMac,
          ip: realIp,
          hostname: realHost,
          bootMode: 'UEFI_X64',
          selectedImageId: 'img-ubuntu-24',
          status: 'INSTALLING',
          progress: 45,
          clientVendor: realVendor,
          logMessage: `[${new Date().toLocaleTimeString()}] Real client heartbeat received via Express API /api/pxe/client-heartbeat`,
        }),
      });

      if (res.ok) {
        await fetchServerClients();
        setShowRealClientModal(false);
      }
    } catch (err) {
      console.error('Failed to post heartbeat:', err);
    } finally {
      setIsSendingHeartbeat(false);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const activeClient = clientSessions.find((c) => c.id === selectedClientId);

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  isRunning
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                }`}
              >
                ● Server {serverConfig.status}
              </span>
              <span className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-full font-mono flex items-center space-x-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>雲端預覽主控台 (Cloud Management Portal)</span>
              </span>
              <span className="text-xs text-slate-400 font-mono hidden sm:inline">
                TFTP: {serverConfig.tftpBlockSize}B | HTTP: {serverConfig.httpPort}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              iVentoy PXE Network Boot Engine
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              High-throughput PXE boot server delivering ISO, VHD, VHDX, and IMG installation media to network clients without local drive media.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={toggleServer}
              className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shadow-lg ${
                isRunning
                  ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/20'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/20'
              }`}
            >
              {isRunning ? (
                <>
                  <Square className="w-4 h-4 fill-current" />
                  <span>Stop PXE Service</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start PXE Service</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowRealClientModal(true)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/20 transition-all"
            >
              <Zap className="w-4 h-4" />
              <span>連線實體機 / 上報 API</span>
            </button>

            <button
              onClick={() => setShowDockerModal(true)}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
            >
              <Terminal className="w-4 h-4 text-emerald-400" />
              <span>1-Click Docker 局域網部署</span>
            </button>

            <button
              onClick={fetchServerClients}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all"
              title="重新同步伺服器狀態"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-slate-800/80">
          <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>DHCP Server Mode</span>
              <Network className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-lg font-bold text-slate-100 mt-1 font-mono">
              {serverConfig.dhcpMode}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {serverConfig.dhcpMode === 'Internal'
                ? 'Assigning IP pool'
                : 'Coexisting with router'}
            </div>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Default Boot Image</span>
              <Database className="w-4 h-4 text-blue-400" />
            </div>
            <div className="text-sm font-bold text-slate-100 mt-1 truncate">
              {images.find((i) => i.id === serverConfig.defaultBootImageId)?.name || 'None'}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-mono">
              {images.find((i) => i.id === serverConfig.defaultBootImageId)?.filename || '-'}
            </div>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>Active Network Clients</span>
              <Users className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-lg font-bold text-emerald-400 mt-1 font-mono">
              {clientSessions.length} / {serverConfig.maxConcurrentClients}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {clientSessions.filter((c) => c.status === 'INSTALLING' || c.status === 'TFTP_LOADING').length} transferring media
            </div>
          </div>

          <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-800">
            <div className="text-xs text-slate-400 flex items-center justify-between">
              <span>UEFI / BIOS Loaders</span>
              <Activity className="w-4 h-4 text-purple-400" />
            </div>
            <div className="text-xs font-bold text-purple-300 mt-1 font-mono truncate">
              UEFI: {serverConfig.uefiBootLoader}
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5 font-mono truncate">
              Legacy: {serverConfig.legacyBootLoader}
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Container vs Local Bare-Metal LAN PXE Architecture Explanation Box */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-blue-800/50 rounded-2xl p-5 shadow-lg">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 bg-blue-500/10 border border-blue-500/30 rounded-xl text-blue-400 shrink-0 mt-0.5">
            <Info className="w-5 h-5" />
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center space-x-2">
              <h3 className="text-sm font-bold text-slate-100">
                關於「實體機 PXE 客戶端接入」與「雲端 Web 管理介面」的技術架構說明
              </h3>
              <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded font-mono border border-cyan-500/30">
                Layer 2 LAN vs Layer 7 Web
              </span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              <strong>為何雲端 Preview 網頁預設沒有收到您身旁實體電腦的廣播？</strong> PXE 網絡啟動依賴局域網（LAN）廣播協議 (<strong>DHCP UDP 67</strong> / <strong>TFTP UDP 69</strong>)。
              本預覽環境運行於雲端 Cloud Run 容器（僅暴露 Port 3000 HTTP），實體機網卡的廣播封包無法跨越廣域網（Internet）與雲端防火牆到達本網頁。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                <div className="font-bold text-cyan-400 mb-1 flex items-center space-x-1.5">
                  <span>1. 實體機 API 心跳測試</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  點擊上方「<strong>連線實體機 / 上報 API</strong>」按鈕，可發送真實 HTTP POST 請求至 Express 後端 (`/api/pxe/client-heartbeat`) 註冊實體機。
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                <div className="font-bold text-emerald-400 mb-1 flex items-center space-x-1.5">
                  <span>2. 一鍵本地 LAN 部署</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  要在您家/公司區網提供真實 PXE 啟動，請執行 <code className="bg-slate-800 px-1 py-0.5 rounded text-slate-200">deploy_iventoy.sh</code> 或使用 Docker <code className="bg-slate-800 px-1 py-0.5 rounded text-slate-200">--net=host</code>。
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3">
                <div className="font-bold text-purple-400 mb-1 flex items-center space-x-1.5">
                  <span>3. 虛擬啟動模擬器</span>
                </div>
                <p className="text-slate-400 text-[11px]">
                  切換至頂部「<strong>Virtual Boot Simulator</strong>」頁籤，可模擬無盤工作站 complete TFTP/HTTP 鏡像載入全過程。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Network Settings & Config (1 Col) */}
        <div className="space-y-6 lg:col-span-1">
          {/* DHCP & Network Configuration Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
            <div className="flex items-center space-x-2 text-slate-100 font-bold text-base border-b border-slate-800 pb-3">
              <Sliders className="w-5 h-5 text-cyan-400" />
              <span>DHCP & Pool Settings</span>
            </div>

            {/* DHCP Mode Selector */}
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                DHCP Mode
              </label>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-800 rounded-xl">
                {(['Internal', 'External', 'DualHome'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleDhcpModeChange(mode)}
                    className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      serverConfig.dhcpMode === mode
                        ? 'bg-blue-600 text-white shadow'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* IP Settings */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  PXE Server IP (Option 66)
                </label>
                <input
                  type="text"
                  value={serverConfig.serverIP}
                  onChange={(e) =>
                    setServerConfig((prev) => ({ ...prev, serverIP: e.target.value }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Subnet Mask
                  </label>
                  <input
                    type="text"
                    value={serverConfig.subnetMask}
                    onChange={(e) =>
                      setServerConfig((prev) => ({ ...prev, subnetMask: e.target.value }))
                    }
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">
                    Gateway
                  </label>
                  <input
                    type="text"
                    value={serverConfig.gateway}
                    onChange={(e) =>
                      setServerConfig((prev) => ({ ...prev, gateway: e.target.value }))
                    }
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {serverConfig.dhcpMode === 'Internal' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      Start IP
                    </label>
                    <input
                      type="text"
                      value={serverConfig.dhcpStartIP}
                      onChange={(e) =>
                        setServerConfig((prev) => ({ ...prev, dhcpStartIP: e.target.value }))
                      }
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      End IP
                    </label>
                    <input
                      type="text"
                      value={serverConfig.dhcpEndIP}
                      onChange={(e) =>
                        setServerConfig((prev) => ({ ...prev, dhcpEndIP: e.target.value }))
                      }
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              )}

              {/* Default Boot Image */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Default PXE Image
                </label>
                <select
                  value={serverConfig.defaultBootImageId}
                  onChange={(e) =>
                    setServerConfig((prev) => ({ ...prev, defaultBootImageId: e.target.value }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  {images.map((img) => (
                    <option key={img.id} value={img.id}>
                      [{img.type}] {img.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* TFTP Block Size */}
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  TFTP Packet Block Size (Bytes)
                </label>
                <select
                  value={serverConfig.tftpBlockSize}
                  onChange={(e) =>
                    setServerConfig((prev) => ({
                      ...prev,
                      tftpBlockSize: Number(e.target.value) as any,
                    }))
                  }
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500 font-mono"
                >
                  <option value={512}>512 (Standard legacy compatibility)</option>
                  <option value={1024}>1024 (Enhanced)</option>
                  <option value={1456}>1456 (Optimal ethernet MTU - Default)</option>
                  <option value={8192}>8192 (High speed local LAN)</option>
                  <option value={16384}>16384 (Ultra fast 10GbE jumbo)</option>
                </select>
              </div>
            </div>
          </div>

          {/* MAC Address Filters & Specific Image Assignment */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-lg space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-slate-100 font-bold text-base">
                <ListFilter className="w-5 h-5 text-emerald-400" />
                <span>MAC-to-Image Binding</span>
              </div>
              <button
                onClick={() => setShowAddMacModal(true)}
                className="p-1.5 bg-blue-600/20 hover:bg-blue-600/40 text-blue-400 rounded-lg transition-all"
                title="Add MAC Rule"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 max-h-60 overflow-y-auto pr-1 scrollbar-thin">
              {serverConfig.macFilters.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500">
                  No custom MAC bindings configured. All clients receive default boot image.
                </div>
              ) : (
                serverConfig.macFilters.map((rule) => {
                  const assignedImg = images.find((i) => i.id === rule.assignedImageId);
                  return (
                    <div
                      key={rule.id}
                      className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/60 flex items-center justify-between gap-2"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-xs font-bold text-cyan-300">
                            {rule.mac}
                          </span>
                          {rule.ip && (
                            <span className="text-[10px] bg-slate-700 text-slate-300 px-1.5 py-0.2 rounded font-mono">
                              {rule.ip}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          Image: <span className="text-slate-200 font-medium">{assignedImg?.name || 'Default'}</span>
                        </div>
                        {rule.note && (
                          <div className="text-[10px] text-slate-500 italic">{rule.note}</div>
                        )}
                      </div>

                      <button
                        onClick={() => removeMacBinding(rule.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Live PXE Client Sessions Monitor (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-lg space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Laptop className="w-5 h-5 text-blue-400" />
                  <span>Live Network Client Monitor</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Real-time status of connected machines booting via TFTP/HTTP
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-400">Active Sessions:</span>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono text-xs font-bold border border-cyan-500/30">
                  {clientSessions.length}
                </span>
              </div>
            </div>

            {/* Clients Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-800 uppercase text-[10px] tracking-wider">
                    <th className="pb-3 font-semibold">Client / MAC</th>
                    <th className="pb-3 font-semibold">Assigned Image</th>
                    <th className="pb-3 font-semibold">Boot Mode</th>
                    <th className="pb-3 font-semibold">Status & Progress</th>
                    <th className="pb-3 font-semibold">Speed</th>
                    <th className="pb-3 font-semibold text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {clientSessions.map((client) => {
                    const img = images.find((i) => i.id === client.selectedImageId);
                    const isSelected = selectedClientId === client.id;

                    return (
                      <tr
                        key={client.id}
                        className={`hover:bg-slate-800/50 transition-all cursor-pointer ${
                          isSelected ? 'bg-slate-800/80' : ''
                        }`}
                        onClick={() => setSelectedClientId(isSelected ? null : client.id)}
                      >
                        {/* Client Info */}
                        <td className="py-3 pr-2">
                          <div className="font-bold text-slate-200">{client.hostname}</div>
                          <div className="font-mono text-[11px] text-cyan-400">{client.mac}</div>
                          <div className="text-[10px] text-slate-500 font-mono">{client.ip}</div>
                        </td>

                        {/* Image */}
                        <td className="py-3 pr-2">
                          <div className="text-slate-200 font-medium truncate max-w-[150px]">
                            {img?.name || 'Unknown'}
                          </div>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                            {img?.type || 'ISO'}
                          </span>
                        </td>

                        {/* Boot Mode */}
                        <td className="py-3 pr-2 font-mono text-[11px] text-purple-300">
                          {client.bootMode}
                        </td>

                        {/* Status & Progress */}
                        <td className="py-3 pr-2 min-w-[160px]">
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span
                              className={`font-semibold ${
                                client.status === 'SUCCESS'
                                  ? 'text-emerald-400'
                                  : client.status === 'INSTALLING' ||
                                    client.status === 'TFTP_LOADING'
                                  ? 'text-cyan-400'
                                  : 'text-amber-400'
                              }`}
                            >
                              {client.status}
                            </span>
                            <span className="font-mono text-slate-400">{client.progress}%</span>
                          </div>

                          <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div
                              className={`h-full transition-all duration-300 ${
                                client.status === 'SUCCESS'
                                  ? 'bg-emerald-500'
                                  : client.status === 'INSTALLING'
                                  ? 'bg-gradient-to-r from-blue-500 to-cyan-400'
                                  : 'bg-amber-500'
                              }`}
                              style={{ width: `${client.progress}%` }}
                            />
                          </div>
                        </td>

                        {/* Transfer Speed */}
                        <td className="py-3 pr-2 font-mono text-slate-300">
                          <div>{client.speedMBs} MB/s</div>
                          <div className="text-[10px] text-slate-500">
                            {client.transferredMB} / {client.totalMB} MB
                          </div>
                        </td>

                        {/* Expand Icon */}
                        <td className="py-3 text-right">
                          <button className="p-1 text-slate-400 hover:text-white">
                            {isSelected ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Selected Client Detailed Log Drawer */}
            {activeClient && (
              <div className="mt-4 p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-cyan-300 font-mono">
                    <Clock className="w-4 h-4 text-cyan-400" />
                    <span>Boot Trace Log: {activeClient.hostname} ({activeClient.mac})</span>
                  </div>
                  <span className="text-[10px] text-slate-500">
                    Client Vendor: {activeClient.clientVendor}
                  </span>
                </div>

                <div className="bg-black/80 rounded-lg p-3 font-mono text-[11px] text-slate-300 space-y-1.5 max-h-48 overflow-y-auto">
                  {activeClient.logTrace.map((log, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="text-slate-600 select-none">&gt;</span>
                      <span className="text-emerald-400/90">{log}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add MAC Modal */}
      {showAddMacModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Plus className="w-5 h-5 text-blue-400" />
              <span>Add MAC Binding Rule</span>
            </h3>

            <form onSubmit={handleAddMacBinding} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  MAC Address (e.g. 52:54:00:12:34:56)
                </label>
                <input
                  type="text"
                  required
                  placeholder="XX:XX:XX:XX:XX:XX"
                  value={newMac}
                  onChange={(e) => setNewMac(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Fixed IP Address (Optional)
                </label>
                <input
                  type="text"
                  placeholder="192.168.1.155"
                  value={newIp}
                  onChange={(e) => setNewIp(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Assigned Boot Image
                </label>
                <select
                  value={newImageId}
                  onChange={(e) => setNewImageId(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                >
                  <option value="">Default Server Image</option>
                  {images.map((img) => (
                    <option key={img.id} value={img.id}>
                      [{img.type}] {img.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">
                  Note / Host Description
                </label>
                <input
                  type="text"
                  placeholder="Rack 3 Server 12"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="flex justify-end space-x-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddMacModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                >
                  Save Binding Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Real Physical Client Integration & Heartbeat API Modal */}
      {showRealClientModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-white font-bold text-base">
                <Zap className="w-5 h-5 text-cyan-400" />
                <span>實體機 PXE 客戶端連線與 API 心跳註冊</span>
              </div>
              <button
                onClick={() => setShowRealClientModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-800/80 p-3 rounded-xl border border-slate-700">
                本對話框可讓您將<strong>真實局域網（LAN）設備</strong>或使用 <code className="text-cyan-300">curl</code> 命令直接向本後端 Server API 上報實體網卡 MAC 與啟動階段。
              </p>

              <form onSubmit={handleSendRealHeartbeat} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      實體網卡 MAC (MAC Address)
                    </label>
                    <input
                      type="text"
                      required
                      value={realMac}
                      onChange={(e) => setRealMac(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-cyan-300 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      區網 IP (Local LAN IP)
                    </label>
                    <input
                      type="text"
                      required
                      value={realIp}
                      onChange={(e) => setRealIp(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      主機名稱 (Hostname)
                    </label>
                    <input
                      type="text"
                      required
                      value={realHost}
                      onChange={(e) => setRealHost(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">
                      網卡型號 (NIC Vendor)
                    </label>
                    <input
                      type="text"
                      required
                      value={realVendor}
                      onChange={(e) => setRealVendor(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSendingHeartbeat}
                  className="w-full py-2.5 rounded-xl text-xs font-semibold bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg shadow-cyan-600/20 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                >
                  <Zap className="w-4 h-4" />
                  <span>{isSendingHeartbeat ? '發送中...' : '發送真實 HTTP API 心跳至 Express Server'}</span>
                </button>
              </form>

              {/* cURL Command for external Linux/iPXE client */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                  <span>實體機 CLI 直接上報指令 (cURL Command):</span>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        `curl -X POST ${window.location.origin}/api/pxe/client-heartbeat -H "Content-Type: application/json" -d '{"mac":"${realMac}","ip":"${realIp}","hostname":"${realHost}"}'`,
                        'curl'
                      )
                    }
                    className="flex items-center space-x-1 text-[11px] text-cyan-400 hover:text-cyan-300"
                  >
                    {copiedText === 'curl' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === 'curl' ? '已複製' : '複製 cURL 指令'}</span>
                  </button>
                </div>
                <pre className="bg-black/90 p-3 rounded-xl font-mono text-[11px] text-emerald-400 border border-slate-800 overflow-x-auto whitespace-pre-wrap">
                  curl -X POST {window.location.origin}/api/pxe/client-heartbeat \{'\n'}
                  {'  '}-H "Content-Type: application/json" \{'\n'}
                  {'  '}-d '{'{"mac":"' + realMac + '","ip":"' + realIp + '","hostname":"' + realHost + '"}'}'
                </pre>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowRealClientModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                關閉窗口
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Docker Bare-Metal Network Deployment Modal */}
      {showDockerModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2 text-white font-bold text-base">
                <Terminal className="w-5 h-5 text-emerald-400" />
                <span>1-Click Docker 局域網（LAN）實體 PXE 服務部署</span>
              </div>
              <button
                onClick={() => setShowDockerModal(false)}
                className="text-slate-400 hover:text-white text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-slate-300 leading-relaxed">
                要在您的實體局域網（Unraid / Synology / PVE / Linux 伺服器）上提供真實的 UDP 67/69 無盤 PXE 啟動服務，請在本地宿主機上以 <code className="bg-slate-800 px-1 py-0.5 rounded text-emerald-300 font-mono">--net=host</code> 模式運行容器：
              </p>

              {/* One-click Docker CLI */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-bold text-slate-200">
                  <span>單行 Docker 啟動指令：</span>
                  <button
                    onClick={() =>
                      copyToClipboard(
                        'docker run -d --name iventoy-server --net=host --restart=always -v /opt/iventoy/iso:/iventoy/iso iventoy/iventoy:latest',
                        'docker'
                      )
                    }
                    className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300"
                  >
                    {copiedText === 'docker' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedText === 'docker' ? '已複製' : '複製 Docker 指令'}</span>
                  </button>
                </div>
                <pre className="bg-black/90 p-3 text-emerald-400 rounded-xl font-mono text-[11px] border border-slate-800 overflow-x-auto whitespace-pre-wrap">
                  docker run -d --name iventoy-server --net=host --restart=always \{'\n'}
                  {'  '}-v /opt/iventoy/iso:/iventoy/iso \{'\n'}
                  {'  '}iventoy/iventoy:latest
                </pre>
              </div>

              {/* Download Compose file */}
              <div className="flex items-center justify-between p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                <div>
                  <div className="font-bold text-slate-100">下載或檢視 docker-compose.yml</div>
                  <div className="text-slate-400 text-[11px]">包含可持久化 ISO 鏡像掛載與 Host 網絡設定</div>
                </div>
                <a
                  href="/api/pxe/docker-compose"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold flex items-center space-x-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>下載 docker-compose.yml</span>
                </a>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                onClick={() => setShowDockerModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                關閉窗口
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import {
  Download,
  BookOpen,
  Terminal,
  Server,
  FileCode,
  ShieldAlert,
  CheckCircle,
  ExternalLink,
  Code,
  Layers,
  Cpu,
  Send,
  HelpCircle,
  ArrowRight,
  HardDrive,
} from 'lucide-react';

export const DeploymentGuide: React.FC = () => {
  const handleDownloadManual = () => {
    window.open('/api/download-manual', '_blank');
  };

  const handleDownloadScript = () => {
    window.open('/api/download-script', '_blank');
  };

  const handleOpenHtmlDirectly = () => {
    window.open('/iventoy_manual.html', '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
              Linux Binary & Tutorial Export Guide
            </span>
          </div>
          <h2 className="text-2xl font-extrabold text-white flex items-center space-x-3">
            <BookOpen className="w-7 h-7 text-cyan-400" />
            <span>Linux 部署與 HTML 使用手冊匯出指南</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-2xl">
            完整說明如何從 Google AI Studio 匯出本系統可執行程式，並提供完整的 HTML 版安裝與 Linux 伺服器部署教程。
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownloadManual}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-500/20 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>下載 HTML 完整手冊</span>
          </button>

          <button
            onClick={handleDownloadScript}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-all"
          >
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>下載 Linux 一鍵部署腳本 (.sh)</span>
          </button>

          <button
            onClick={handleOpenHtmlDirectly}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-blue-600/30 text-blue-300 hover:bg-blue-600/40 border border-blue-500/40 transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            <span>在新分頁直接預覽 HTML 手冊</span>
          </button>
        </div>
      </div>

      {/* Export Instructions Alert */}
      <div className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-900 rounded-2xl border border-blue-800/40 p-6 shadow-lg">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-500/20 rounded-xl border border-blue-500/30 text-blue-400 shrink-0">
            <Send className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <span>如何匯出可執行程式至您的實體機 / Email / 雲端硬碟？</span>
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              因 AI Studio 網頁平台具備沙盒隔離防護機制，系統無法直接在背景調用權限向外部 Email 寄送信件。但您可以透過以下 <strong className="text-cyan-300">2 種極簡步驟</strong> 取得完整可執行原始碼，並將生成的 HTML 手冊下載後手動轉寄至您的郵箱：
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                <div className="text-xs font-bold text-cyan-400 flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center text-[10px]">1</span>
                  <span>AI Studio 官方打包下載</span>
                </div>
                <p className="text-xs text-slate-400">
                  點擊右上方 <strong className="text-slate-200">Settings / Share</strong> 菜單，選擇 <strong className="text-slate-200">「Download ZIP」</strong> 或 <strong className="text-slate-200">「Export to GitHub」</strong> 匯出專案。
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1.5">
                <div className="text-xs font-bold text-amber-400 flex items-center space-x-2">
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center text-[10px]">2</span>
                  <span>下載獨立 HTML 教程檔案</span>
                </div>
                <p className="text-xs text-slate-400">
                  點擊上方 <strong className="text-cyan-300">「下載 HTML 完整手冊」</strong> 按鈕取得包含全套指令的單一 HTML 檔案，下載後即可作為 Email 附件發送給您自己。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step by Step Linux Deployment Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Step-by-Step Guide */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
            <Terminal className="w-5 h-5 text-cyan-400" />
            <span>Linux 實體伺服器部署步驟 (Ubuntu / Debian / CentOS)</span>
          </h3>

          {/* Step 1 */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-cyan-300">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-xs">
                1
              </span>
              <span>解壓縮專案與安裝 Node.js 20 LTS 環境</span>
            </div>
            <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-cyan-400 overflow-x-auto">
{`# 在 Ubuntu / Debian 伺服器上執行
sudo apt-get update && sudo apt-get install -y curl build-essential git
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs`}
            </pre>
          </div>

          {/* Step 2 */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-cyan-300">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-xs">
                2
              </span>
              <span>安裝依賴與編譯 Production 打包</span>
            </div>
            <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-cyan-400 overflow-x-auto">
{`# 進入專案目錄
cd iventoy-web

# 安裝 npm 套件
npm install

# 自動編譯產出 dist/server.cjs 與前端靜態檔
npm run build`}
            </pre>
          </div>

          {/* Step 3 */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-cyan-300">
              <span className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-xs">
                3
              </span>
              <span>設定 Systemd 背景常駐服務</span>
            </div>
            <p className="text-xs text-slate-400">
              建立 <code className="text-amber-300">/etc/systemd/system/iventoy.service</code> 文件：
            </p>
            <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[11px] font-mono text-amber-300 overflow-x-auto">
{`[Unit]
Description=iVentoy Web Network Boot Server
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=/opt/iventoy-web
ExecStart=/usr/bin/node dist/server.cjs
Restart=always
Environment=NODE_ENV=production
Environment=PORT=3000

[Install]
WantedBy=multi-user.target`}
            </pre>
            <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono text-cyan-400 overflow-x-auto">
{`sudo systemctl daemon-reload
sudo systemctl enable --now iventoy`}
            </pre>
          </div>
        </div>

        {/* Firewall & PXE Requirements Panel */}
        <div className="space-y-6">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center space-x-2 border-b border-slate-800 pb-3">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
              <span>防火牆 PXE Ports 開放設定</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="font-mono text-cyan-400">UDP 67 / 68</span>
                <span className="text-slate-300 font-semibold">DHCP / BOOTP</span>
              </div>
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="font-mono text-cyan-400">UDP 69</span>
                <span className="text-slate-300 font-semibold">TFTP 檔案傳輸</span>
              </div>
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="font-mono text-cyan-400">UDP 4011</span>
                <span className="text-slate-300 font-semibold">PXE Proxy 模式</span>
              </div>
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="font-mono text-cyan-400">TCP 10809</span>
                <span className="text-slate-300 font-semibold">iVentoy PXE 控制</span>
              </div>
              <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <span className="font-mono text-cyan-400">TCP 3000</span>
                <span className="text-slate-300 font-semibold">Web 管理控制台</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] text-slate-400 mb-2">UFW (Ubuntu 防火牆) 一鍵開放：</p>
              <pre className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[10px] font-mono text-emerald-400">
{`sudo ufw allow 67,68,69,4011/udp
sudo ufw allow 10809,3000/tcp
sudo ufw reload`}
              </pre>
            </div>
          </div>

          {/* Quick Summary Card */}
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl space-y-3">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <HardDrive className="w-5 h-5 text-purple-400" />
              <span>多格式開機檔支援</span>
            </h3>
            <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
              <li><strong className="text-cyan-300">ISO 鏡像：</strong> Windows / Linux / WinPE / Proxmox</li>
              <li><strong className="text-purple-300">VHD / VHDX：</strong> 支援固定與動態磁區</li>
              <li><strong className="text-amber-300">IMG / RAW：</strong> 救援工具與 MemTest</li>
              <li><strong className="text-blue-300">AutoInstall：</strong> 靜默安裝 (XML / Kickstart)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

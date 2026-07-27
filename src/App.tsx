import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { PXEServerCenter } from './components/PXEServerCenter';
import { ImageLibrary } from './components/ImageLibrary';
import { SubprojectsAnalysis } from './components/SubprojectsAnalysis';
import { VentoyPlugsonEditor } from './components/VentoyPlugsonEditor';
import { AutoInstallStudio } from './components/AutoInstallStudio';
import { PXEBootSimulator } from './components/PXEBootSimulator';
import { AIBootAssistant } from './components/AIBootAssistant';
import { DeploymentGuide } from './components/DeploymentGuide';
import { ImageDetailModal } from './components/ImageDetailModal';
import { AddImageModal } from './components/AddImageModal';

import {
  INITIAL_BOOT_IMAGES,
  INITIAL_PXE_CONFIG,
  INITIAL_CLIENT_SESSIONS,
  AUTO_INSTALL_TEMPLATES,
} from './data/mockData';
import { BootImage, PXEServerConfig, PXEClientSession } from './types/iventoy';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('pxe-center');

  const [images, setImages] = useState<BootImage[]>(INITIAL_BOOT_IMAGES);
  const [serverConfig, setServerConfig] = useState<PXEServerConfig>(INITIAL_PXE_CONFIG);
  const [clientSessions, setClientSessions] = useState<PXEClientSession[]>(INITIAL_CLIENT_SESSIONS);

  const [selectedImageDetail, setSelectedImageDetail] = useState<BootImage | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  const handleUpdateImage = (updatedImg: BootImage) => {
    setImages((prev) => prev.map((img) => (img.id === updatedImg.id ? updatedImg : img)));
  };

  const handleAddImage = (newImg: BootImage) => {
    setImages((prev) => [newImg, ...prev]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Navigation Top Header */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        serverConfig={serverConfig}
        activeClientCount={clientSessions.length}
      />

      {/* Main App Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'pxe-center' && (
          <PXEServerCenter
            serverConfig={serverConfig}
            setServerConfig={setServerConfig}
            clientSessions={clientSessions}
            setClientSessions={setClientSessions}
            images={images}
          />
        )}

        {activeTab === 'images' && (
          <ImageLibrary
            images={images}
            setImages={setImages}
            onSelectImageDetail={(img) => setSelectedImageDetail(img)}
            onOpenAddModal={() => setIsAddModalOpen(true)}
          />
        )}

        {activeTab === 'subprojects' && <SubprojectsAnalysis />}

        {activeTab === 'plugson' && (
          <VentoyPlugsonEditor images={images} templates={AUTO_INSTALL_TEMPLATES} />
        )}

        {activeTab === 'autoinstall' && <AutoInstallStudio />}

        {activeTab === 'simulator' && <PXEBootSimulator images={images} />}

        {activeTab === 'ai-assistant' && <AIBootAssistant />}

        {activeTab === 'deployment-guide' && <DeploymentGuide />}
      </main>

      {/* Modals */}
      {selectedImageDetail && (
        <ImageDetailModal
          image={selectedImageDetail}
          onClose={() => setSelectedImageDetail(null)}
          onSave={handleUpdateImage}
        />
      )}

      {isAddModalOpen && (
        <AddImageModal
          onClose={() => setIsAddModalOpen(false)}
          onAddImage={handleAddImage}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            iVentoy Web Network Boot Platform — Reverse-Engineered Ventoy Multiboot Suite
          </div>
          <div className="font-mono text-[11px] text-slate-600">
            Support for ISO | VHD | VHDX | IMG | RAW | WIM
          </div>
        </div>
      </footer>
    </div>
  );
}

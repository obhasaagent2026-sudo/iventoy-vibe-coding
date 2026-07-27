export type BootImageType = 'ISO' | 'VHD' | 'VHDX' | 'IMG' | 'RAW' | 'WIM' | 'EFI';

export type OSCategory = 'Linux' | 'Windows' | 'WinPE' | 'BSD' | 'Hypervisor' | 'Utility' | 'Custom';

export type ArchType = 'x86_64' | 'ia32' | 'arm64';

export type BootModeType = 'BIOS' | 'UEFI' | 'Both';

export interface BootImage {
  id: string;
  name: string;
  filename: string;
  sizeMB: number;
  type: BootImageType;
  osCategory: OSCategory;
  architecture: ArchType;
  bootMode: BootModeType;
  status: 'Active' | 'Indexing' | 'Incompatible' | 'Mounted';
  vhdSectorSize?: 512 | 4096;
  vhdType?: 'Fixed' | 'Dynamic';
  kernelParams?: string;
  initrdPath?: string;
  autoinstallTemplateId?: string;
  persistenceSizeMB?: number;
  ventoyHookVerified: boolean;
  description: string;
  sha256: string;
  uploadDate: string;
}

export interface MACFilterRule {
  id: string;
  mac: string;
  ip?: string;
  assignedImageId?: string;
  autoinstallScriptId?: string;
  note?: string;
}

export interface PXEServerConfig {
  status: 'running' | 'stopped' | 'paused';
  dhcpMode: 'Internal' | 'External' | 'DualHome' | 'ProxyDHCP';
  serverIP: string;
  subnetMask: string;
  gateway: string;
  dns: string;
  dhcpStartIP: string;
  dhcpEndIP: string;
  tftpPort: number;
  tftpBlockSize: 512 | 1024 | 1456 | 8192 | 16384;
  httpPort: number;
  nbdPort: number;
  macFilterMode: 'AllowAll' | 'Whitelist' | 'Blacklist';
  macFilters: MACFilterRule[];
  defaultBootImageId: string;
  uefiBootLoader: 'ipxe.efi' | 'grub2.efi' | 'ventoy.efi';
  legacyBootLoader: 'ipxe.kkpxe' | 'syslinux.0' | 'grub.exe';
  maxConcurrentClients: number;
}

export type ClientStatus =
  | 'DHCP_DISCOVER'
  | 'TFTP_LOADING'
  | 'HTTP_FETCHING'
  | 'KERNEL_BOOTING'
  | 'INSTALLING'
  | 'SUCCESS'
  | 'FAILED';

export interface PXEClientSession {
  id: string;
  mac: string;
  ip: string;
  hostname: string;
  bootMode: 'BIOS' | 'UEFI_X64' | 'UEFI_ARM64';
  selectedImageId: string;
  status: ClientStatus;
  progress: number; // 0 - 100
  speedMBs: number;
  transferredMB: number;
  totalMB: number;
  startTime: string;
  clientVendor: string;
  logTrace: string[];
}

export interface VentoyPluginConfig {
  theme: {
    file: string;
    gfxmode: string;
    display_mode: 'GUI' | 'CLI';
    hotkey: boolean;
  };
  control: {
    ventoy_auto_install: boolean;
    ventoy_persistence: boolean;
    ventoy_password: boolean;
    ventoy_vdiskchain: boolean;
  };
  persistence: Array<{
    image: string;
    backend: string;
    autosize?: boolean;
  }>;
  autoInstall: Array<{
    image: string;
    template: string;
  }>;
}

export interface AutoInstallTemplate {
  id: string;
  name: string;
  osType: 'Windows' | 'Ubuntu' | 'RHEL_CentOS' | 'Debian';
  filename: string;
  content: string;
  variables: Record<string, string>;
}

export interface VentoySubproject {
  id: string;
  name: string;
  repoUrl: string;
  category: 'Core Runtime' | 'Network Engine' | 'Disk Utility' | 'Plugin Engine' | 'VHD Driver';
  techStack: string;
  description: string;
  keyFeatures: string[];
  reverseEngineeredMechanics: string;
  architectureDiagram?: string;
}

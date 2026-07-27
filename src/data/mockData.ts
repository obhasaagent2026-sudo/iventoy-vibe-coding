import {
  BootImage,
  PXEServerConfig,
  PXEClientSession,
  VentoyPluginConfig,
  AutoInstallTemplate,
  VentoySubproject,
} from '../types/iventoy';

export const INITIAL_BOOT_IMAGES: BootImage[] = [
  {
    id: 'img-ubuntu-24',
    name: 'Ubuntu 24.04.1 LTS Desktop',
    filename: 'ubuntu-24.04.1-desktop-amd64.iso',
    sizeMB: 5820,
    type: 'ISO',
    osCategory: 'Linux',
    architecture: 'x86_64',
    bootMode: 'Both',
    status: 'Active',
    kernelParams: 'boot=casper quiet splash ---',
    initrdPath: '/casper/initrd',
    autoinstallTemplateId: 'tpl-ubuntu-cloudinit',
    persistenceSizeMB: 4096,
    ventoyHookVerified: true,
    description: 'Latest Ubuntu LTS desktop ISO featuring Linux kernel 6.8 and GNOME desktop.',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    uploadDate: '2026-07-10',
  },
  {
    id: 'img-win11-vhd',
    name: 'Windows 11 Enterprise (Native VHD Boot)',
    filename: 'win11-23H2-enterprise-x64.vhd',
    sizeMB: 24500,
    type: 'VHD',
    osCategory: 'Windows',
    architecture: 'x86_64',
    bootMode: 'UEFI',
    status: 'Active',
    vhdSectorSize: 512,
    vhdType: 'Dynamic',
    autoinstallTemplateId: 'tpl-win11-unattend',
    ventoyHookVerified: true,
    description: 'Fully pre-configured Windows 11 Enterprise virtual hard disk for native UEFI VHD booting via VentoyVHD vdiskchain driver.',
    sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    uploadDate: '2026-07-15',
  },
  {
    id: 'img-arch-linux',
    name: 'Arch Linux 2025.01 ISO',
    filename: 'archlinux-2025.01.01-x86_64.iso',
    sizeMB: 1120,
    type: 'ISO',
    osCategory: 'Linux',
    architecture: 'x86_64',
    bootMode: 'Both',
    status: 'Active',
    kernelParams: 'archisobasedir=arch archisolabel=ARCH_202501',
    initrdPath: '/arch/boot/x86_64/initramfs-linux.img',
    ventoyHookVerified: true,
    description: 'Arch Linux rolling release ISO with Archinstall script included.',
    sha256: '1289a2e8c2057393433894bf4f73ca42289c565ec0902c48834ec26190be6be3',
    uploadDate: '2026-07-02',
  },
  {
    id: 'img-win11-pe',
    name: 'WinPE 11 Sergei Strelec Maintenance',
    filename: 'win11_pe_sergei_strelec.img',
    sizeMB: 4200,
    type: 'IMG',
    osCategory: 'WinPE',
    architecture: 'x86_64',
    bootMode: 'Both',
    status: 'Active',
    ventoyHookVerified: true,
    description: 'Emergency WinPE disk image loaded with hardware diagnostics, disk partitioning, and backup utilities.',
    sha256: 'c3ab8ff13720e8ad9047dd39466b3c8974e592c2fa383d4a3960714caef0c4f2',
    uploadDate: '2026-06-28',
  },
  {
    id: 'img-proxmox-8',
    name: 'Proxmox VE 8.2 Hypervisor',
    filename: 'proxmox-ve-8.2-1.iso',
    sizeMB: 1280,
    type: 'ISO',
    osCategory: 'Hypervisor',
    architecture: 'x86_64',
    bootMode: 'UEFI',
    status: 'Active',
    kernelParams: 'proxmox-install',
    ventoyHookVerified: true,
    description: 'Proxmox Virtual Environment hypervisor installer for bare-metal virtualization nodes.',
    sha256: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
    uploadDate: '2026-07-05',
  },
  {
    id: 'img-freebsd-vhdx',
    name: 'FreeBSD 14.1 RELEASE VHDX',
    filename: 'freebsd-14.1-release.vhdx',
    sizeMB: 8192,
    type: 'VHDX',
    osCategory: 'BSD',
    architecture: 'x86_64',
    bootMode: 'UEFI',
    status: 'Active',
    vhdSectorSize: 4096,
    vhdType: 'Dynamic',
    ventoyHookVerified: true,
    description: 'FreeBSD server environment packaged inside GPT 4K-sector VHDX file.',
    sha256: 'f7e8d9c0b1a29384756102938475610293847561029384756102938475610293',
    uploadDate: '2026-07-18',
  },
  {
    id: 'img-memtest86',
    name: 'MemTest86 v10.6 UEFI Raw Disk',
    filename: 'memtest86-usb.img',
    sizeMB: 128,
    type: 'RAW',
    osCategory: 'Utility',
    architecture: 'x86_64',
    bootMode: 'UEFI',
    status: 'Active',
    ventoyHookVerified: true,
    description: 'PassMark MemTest86 standalone RAM testing environment.',
    sha256: '887766554433221100fefe123456789012345678901234567890123456789012',
    uploadDate: '2026-05-12',
  },
];

export const INITIAL_PXE_CONFIG: PXEServerConfig = {
  status: 'running',
  dhcpMode: 'Internal',
  serverIP: '192.168.1.100',
  subnetMask: '255.255.255.0',
  gateway: '192.168.1.1',
  dns: '1.1.1.1',
  dhcpStartIP: '192.168.1.150',
  dhcpEndIP: '192.168.1.220',
  tftpPort: 69,
  tftpBlockSize: 1456,
  httpPort: 16000,
  nbdPort: 10809,
  macFilterMode: 'AllowAll',
  macFilters: [
    {
      id: 'mac-1',
      mac: '52:54:00:12:34:56',
      ip: '192.168.1.151',
      assignedImageId: 'img-win11-vhd',
      autoinstallScriptId: 'tpl-win11-unattend',
      note: 'Lab Workstation Node 01',
    },
    {
      id: 'mac-2',
      mac: '00:15:5D:8A:2F:10',
      ip: '192.168.1.152',
      assignedImageId: 'img-ubuntu-24',
      autoinstallScriptId: 'tpl-ubuntu-cloudinit',
      note: 'Dev Server Rack B',
    },
  ],
  defaultBootImageId: 'img-ubuntu-24',
  uefiBootLoader: 'ipxe.efi',
  legacyBootLoader: 'ipxe.kkpxe',
  maxConcurrentClients: 64,
};

export const INITIAL_CLIENT_SESSIONS: PXEClientSession[] = [
  {
    id: 'cli-001',
    mac: '52:54:00:12:34:56',
    ip: '192.168.1.151',
    hostname: 'DELL-OPTIPLEX-7090',
    bootMode: 'UEFI_X64',
    selectedImageId: 'img-win11-vhd',
    status: 'INSTALLING',
    progress: 72,
    speedMBs: 84.5,
    transferredMB: 17640,
    totalMB: 24500,
    startTime: '01:42:10',
    clientVendor: 'Dell Inc.',
    logTrace: [
      '01:42:10 - DHCP DISCOVER received from 52:54:00:12:34:56',
      '01:42:11 - DHCP OFFER sent (IP: 192.168.1.151, Option 66: 192.168.1.100, Option 67: ipxe.efi)',
      '01:42:12 - TFTP: Client downloading ipxe.efi (BlockSize: 1456)',
      '01:42:14 - iPXE initialization successful. Fetching http://192.168.1.100:16000/boot.cfg',
      '01:42:16 - iVentoy kernel hook injected for win11-23H2-enterprise-x64.vhd (Dynamic VHD, 512b sector)',
      '01:42:20 - HTTP: Streaming VHD sectors to client memory buffer...',
      '01:44:05 - VHD mounted in client RAMDisk. Unattend.xml applied. Booting Windows setup...',
    ],
  },
  {
    id: 'cli-002',
    mac: '00:15:5D:8A:2F:10',
    ip: '192.168.1.152',
    hostname: 'HP-PROLIANT-DL380',
    bootMode: 'UEFI_X64',
    selectedImageId: 'img-ubuntu-24',
    status: 'SUCCESS',
    progress: 100,
    speedMBs: 112.0,
    transferredMB: 5820,
    totalMB: 5820,
    startTime: '01:35:00',
    clientVendor: 'Hewlett-Packard',
    logTrace: [
      '01:35:00 - DHCP DISCOVER received from 00:15:5D:8A:2F:10',
      '01:35:01 - DHCP ACK assigned IP 192.168.1.152',
      '01:35:02 - HTTP: Streamed ubuntu-24.04.1-desktop-amd64.iso (5820 MB)',
      '01:36:15 - Linux kernel 6.8 loaded with casper initrd.',
      '01:38:00 - Autoinstall completed successfully. Rebooting to local disk.',
    ],
  },
  {
    id: 'cli-003',
    mac: 'B8:27:EB:99:41:02',
    ip: '192.168.1.153',
    hostname: 'LENOVO-THINKPAD-X1',
    bootMode: 'BIOS',
    selectedImageId: 'img-arch-linux',
    status: 'TFTP_LOADING',
    progress: 28,
    speedMBs: 12.4,
    transferredMB: 313,
    totalMB: 1120,
    startTime: '01:51:30',
    clientVendor: 'Lenovo',
    logTrace: [
      '01:51:30 - DHCP REQUEST received via Legacy PXE ROM',
      '01:51:31 - TFTP: Delivering ipxe.kkpxe bootloader...',
      '01:52:00 - Client loaded iPXE. Downloading initramfs-linux.img',
    ],
  },
];

export const AUTO_INSTALL_TEMPLATES: AutoInstallTemplate[] = [
  {
    id: 'tpl-win11-unattend',
    name: 'Windows 11 Unattended Automated Setup',
    osType: 'Windows',
    filename: 'autounattend.xml',
    variables: {
      COMPUTER_NAME: 'DESKTOP-VENTOY',
      ADMIN_PASSWORD: 'Password123!',
      PRODUCT_KEY: 'W269N-WFGWX-YVC9B-4J6C9-T83GX',
      TIMEZONE: 'Pacific Standard Time',
      BYPASS_TPM: 'true',
    },
    content: `<?xml version="1.0" encoding="utf-8"?>
<unattend xmlns="urn:schemas-microsoft-com:unattend">
  <settings pass="windowsPE">
    <component name="Microsoft-Windows-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS">
      <UserData>
        <AcceptEula>true</AcceptEula>
        <FullName>iVentoy Admin</FullName>
        <Organization>iVentoy Enterprise</Organization>
        <ProductKey>
          <Key>{{PRODUCT_KEY}}</Key>
        </ProductKey>
      </UserData>
      <DiskConfiguration>
        <WillShowUI>Never</WillShowUI>
        <Disk wcm:action="add">
          <DiskID>0</DiskID>
          <WillWipeDisk>true</WillWipeDisk>
          <CreatePartitions>
            <CreatePartition wcm:action="add">
              <Order>1</Order>
              <Type>Primary</Type>
              <Size>500</Size>
            </CreatePartition>
            <CreatePartition wcm:action="add">
              <Order>2</Order>
              <Type>Primary</Type>
              <Extend>true</Extend>
            </CreatePartition>
          </CreatePartitions>
        </Disk>
      </DiskConfiguration>
      <RunSynchronous>
        <RunSynchronousCommand wcm:action="add">
          <Order>1</Order>
          <Path>reg add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassTPMCheck /t REG_DWORD /d 1 /f</Path>
        </RunSynchronousCommand>
        <RunSynchronousCommand wcm:action="add">
          <Order>2</Order>
          <Path>reg add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassSecureBootCheck /t REG_DWORD /d 1 /f</Path>
        </RunSynchronousCommand>
        <RunSynchronousCommand wcm:action="add">
          <Order>3</Order>
          <Path>reg add "HKLM\\SYSTEM\\Setup\\LabConfig" /v BypassRAMCheck /t REG_DWORD /d 1 /f</Path>
        </RunSynchronousCommand>
      </RunSynchronous>
    </component>
  </settings>
  <settings pass="oobeSystem">
    <component name="Microsoft-Windows-Shell-Setup" processorArchitecture="amd64" publicKeyToken="31bf3856ad364e35" language="neutral" versionScope="nonSxS">
      <ComputerName>{{COMPUTER_NAME}}</ComputerName>
      <TimeZone>{{TIMEZONE}}</TimeZone>
      <UserAccounts>
        <LocalAccounts>
          <LocalAccount wcm:action="add">
            <Name>admin</Name>
            <Group>Administrators</Group>
            <Password>
              <Value>{{ADMIN_PASSWORD}}</Value>
              <PlainText>true</PlainText>
            </Password>
          </LocalAccount>
        </LocalAccounts>
      </UserAccounts>
    </component>
  </settings>
</unattend>`,
  },
  {
    id: 'tpl-ubuntu-cloudinit',
    name: 'Ubuntu 24.04 Autoinstall / Cloud-Init',
    osType: 'Ubuntu',
    filename: 'user-data',
    variables: {
      HOSTNAME: 'ubuntu-node',
      USERNAME: 'ventoy',
      SSH_KEY: 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAI...',
      TIMEZONE: 'Etc/UTC',
    },
    content: `#cloud-config
autoinstall:
  version: 1
  identity:
    hostname: {{HOSTNAME}}
    username: {{USERNAME}}
    password: "$6$rounds=40000$salt$X0G9.8/v0eY9..." # hashed password
  locale: en_US.UTF-8
  keyboard:
    layout: us
  timezone: {{TIMEZONE}}
  ssh:
    install-server: true
    authorized-keys:
      - {{SSH_KEY}}
    allow-pw: true
  storage:
    layout:
      name: direct
  packages:
    - curl
    - wget
    - git
    - htop
    - net-tools`,
  },
];

export const VENTOY_SUBPROJECTS: VentoySubproject[] = [
  {
    id: 'ventoy-core',
    name: 'Ventoy Core Engine',
    repoUrl: 'https://github.com/ventoy/Ventoy',
    category: 'Core Runtime',
    techStack: 'C, Assembly, GRUB2, iPXE, Shell',
    description: 'The core multiboot runtime engine that hooks BIOS INT13h & UEFI BlockIO calls to create virtual disk abstractions without unpacking ISOs or VHDs.',
    keyFeatures: [
      'ISO / VHD / VHDX / WIM / IMG direct boot without formatting',
      'Dynamic hooking into Linux kernel initramfs & Windows ntfs.sys / vboot',
      'Support for exFAT, NTFS, FAT32, ext4, xfs, btrfs file systems',
      'Native Secure Boot support via enrolled MOK keys',
    ],
    reverseEngineeredMechanics: 'Ventoy injects a custom GRUB2 module (ventoy.mod) that parses the image file sector map on disk. During OS load, it replaces disk interrupt handlers (INT 13h in BIOS or UEFI GOP/BlockIO) so the OS kernel perceives the ISO or VHD file as a physical hardware disk partition.',
  },
  {
    id: 'iventoy-pxe',
    name: 'iVentoy Network PXE Engine',
    repoUrl: 'https://github.com/ventoy/iVentoy',
    category: 'Network Engine',
    techStack: 'C++, Go, WebAssembly, iPXE, TFTP/HTTP, NBD',
    description: 'An enterprise network boot solution based on Ventoy technology, delivering ISO/VHD images to multiple network clients via PXE.',
    keyFeatures: [
      'Dual-homed PXE boot support (Works alongside existing enterprise DHCP)',
      'Cross-platform delivery for x86_64, IA32, and ARM64 UEFI/BIOS clients',
      'HTTP / NBD acceleration for ultra-fast boot image streaming',
      'MAC address binding & automated unattended installation scripts',
    ],
    reverseEngineeredMechanics: 'iVentoy runs a light TFTP server for initial stage bootloaders (ipxe.efi / ipxe.kkpxe). Once iPXE is booted in client RAM, it switches over to high-speed HTTP streaming or NBD (Network Block Device) protocol to load giant VHD/ISO files over 1GbE/10GbE network interfaces.',
  },
  {
    id: 'ventoy2disk',
    name: 'Ventoy2Disk Formatting Utility',
    repoUrl: 'https://github.com/ventoy/Ventoy/tree/master/Ventoy2Disk',
    category: 'Disk Utility',
    techStack: 'C, Win32 API, GTK3, parted, sfdisk',
    description: 'Disk partition manager that formats target drives into two partitions: a small VTOYEFI FAT boot partition and a large exFAT/NTFS data storage partition.',
    keyFeatures: [
      'MBR and GPT partition table generation',
      'Alignment to 2048 sectors (1MB boundary) for SSD performance',
      'Preserve user partition space at disk tail end',
      'Secure Boot key injection into EFI partition',
    ],
    reverseEngineeredMechanics: 'Creates Partition 1 (Data, exFAT/NTFS) starting at sector 2048, and Partition 2 (VTOYEFI, FAT32, ~32MB) containing GRUB2 EFI binaries and Ventoy kernel hooks. Sector 0-2048 holds the customized Ventoy MBR bootloader code.',
  },
  {
    id: 'ventoyvhd',
    name: 'VentoyVHD / vdiskchain Driver',
    repoUrl: 'https://github.com/ventoy/VentoyVHD',
    category: 'VHD Driver',
    techStack: 'C, GRUB2 modules, Windows Kernel Driver, Linux Initramfs hook',
    description: 'Specialized kernel driver and bootloader extension enabling native booting of Windows VHD/VHDX and Linux loopback disk images.',
    keyFeatures: [
      'Fixed and Dynamic VHD/VHDX parsing',
      '512-byte and 4096-byte (4K Native) sector translation',
      'Windows bootmgr vdiskchain injection',
      'Linux device-mapper loopback integration',
    ],
    reverseEngineeredMechanics: 'When a VHD/VHDX is selected, VentoyVHD hooks `bootmgr` or `winload.efi` in memory, passing the VHD sector table. It patches `storport.sys` or installs a virtual disk filter driver before Windows mounts C: drive.',
  },
  {
    id: 'ventoyplugson',
    name: 'VentoyPlugson Web Configurator',
    repoUrl: 'https://github.com/ventoy/Ventoy/tree/master/WebUI',
    category: 'Plugin Engine',
    techStack: 'HTML5, JavaScript, Embedded C Web Server',
    description: 'A browser-based GUI tool for generating and validating complex `ventoy.json` plugin configurations directly on the bootable drive.',
    keyFeatures: [
      'Visual theme selector and resolution manager',
      'Auto-install script assignment per ISO',
      'Persistence file creator and link generator',
      'Menu item aliasing, grouping, and password protection',
    ],
    reverseEngineeredMechanics: 'Runs an embedded micro-webserver on port 24681 that reads `/ventoy/ventoy.json` from the drive, validates JSON schema parameters, and writes updated configuration flags atomically.',
  },
];

export const DEFAULT_VENTOY_JSON: VentoyPluginConfig = {
  theme: {
    file: '/ventoy/theme/blur/theme.txt',
    gfxmode: '1920x1080',
    display_mode: 'GUI',
    hotkey: true,
  },
  control: {
    ventoy_auto_install: true,
    ventoy_persistence: true,
    ventoy_password: false,
    ventoy_vdiskchain: true,
  },
  persistence: [
    {
      image: '/ubuntu-24.04.1-desktop-amd64.iso',
      backend: '/ventoy/persistence/ubuntu_dat.dat',
      autosize: true,
    },
  ],
  autoInstall: [
    {
      image: '/ubuntu-24.04.1-desktop-amd64.iso',
      template: '/ventoy/script/user-data',
    },
    {
      image: '/win11-23H2-enterprise-x64.vhd',
      template: '/ventoy/script/autounattend.xml',
    },
  ],
};

#!/usr/bin/env bash
# ==============================================================================
# iVentoy Web Linux One-Click Installer & Systemd Service Deployer
# Supported OS: Ubuntu 20.04/22.04/24.04, Debian 11/12, CentOS 8/9, Arch Linux
# ==============================================================================

set -e

GREEN='\031[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${CYAN}====================================================${NC}"
echo -e "${CYAN}   iVentoy Web Network Boot Server Deployer v2.0    ${NC}"
echo -e "${CYAN}====================================================${NC}"

# Check root privileges
if [ "$EUID" -ne 0 ]; then
  echo -e "${RED}[ERROR] Please run this script as root or using sudo.${NC}"
  exit 1
fi

# 1. Detect Package Manager & Install Dependencies
echo -e "\n${YELLOW}[1/5] Checking System Dependencies & Node.js Runtime...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${CYAN}Installing Node.js 20 LTS...${NC}"
    if command -v apt-get &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
        apt-get install -y nodejs build-essential git
    elif command -v dnf &> /dev/null; then
        curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -
        dnf install -y nodejs gcc-c++ make git
    elif command -v pacman &> /dev/null; then
        pacman -Sy --noconfirm nodejs npm gcc make git
    else
        echo -e "${RED}[ERROR] Unsupported package manager. Please install Node.js 18+ manually.${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}Node.js $(node -v) is already installed.${NC}"
fi

# 2. Install Project Dependencies
echo -e "\n${YELLOW}[2/5] Installing npm package dependencies...${NC}"
npm install

# 3. Build Production Target
echo -e "\n${YELLOW}[3/5] Building production bundled application...${NC}"
npm run build

# 4. Configure Systemd Service
echo -e "\n${YELLOW}[4/5] Creating Systemd background daemon service...${NC}"
SERVICE_FILE="/etc/systemd/system/iventoy.service"
CURRENT_DIR=$(pwd)

cat <<EOF > "$SERVICE_FILE"
[Unit]
Description=iVentoy Web Network Boot Platform
After=network.target

[Service]
Type=simple
User=root
WorkingDirectory=$CURRENT_DIR
ExecStart=$(which node) dist/server.cjs
Restart=always
RestartSec=5
Environment=NODE_ENV=production
Environment=PORT=3000

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable iventoy
systemctl restart iventoy

# 5. Firewall Info & Completion Summary
echo -e "\n${YELLOW}[5/5] Checking service status...${NC}"
sleep 2

if systemctl is-active --quiet iventoy; then
    echo -e "\n${GREEN}====================================================${NC}"
    echo -e "${GREEN} SUCCESS: iVentoy Web Server is running!${NC}"
    echo -e "${GREEN}====================================================${NC}"
    echo -e "Web Management UI: ${CYAN}http://$(hostname -I | awk '{print $1}'):3000${NC}"
    echo -e "Service Control:   ${YELLOW}sudo systemctl [start|stop|restart|status] iventoy${NC}"
    echo -e "Service Logs:      ${YELLOW}sudo journalctl -u iventoy -f${NC}\n"
else
    echo -e "${RED}[ERROR] Service failed to start. Check logs with 'journalctl -u iventoy'${NC}"
fi

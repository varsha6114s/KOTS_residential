#!/bin/bash

# Exit on error
set -e

echo "🚀 Starting GCP Free Tier Setup..."

# 1. SWAP SPACE CONFIGURATION (CRITICAL for 1GB RAM instances)
# check if swap exists
if [ $(swapon --show | wc -l) -eq 0 ]; then
    echo "📦 Creating 2GB Swap Space (Essential for e2-micro)..."
    fallocate -l 2G /swapfile
    chmod 600 /swapfile
    mkswap /swapfile
    swapon /swapfile
    echo '/swapfile none swap sw 0 0' | tee -a /etc/fstab
    echo "✅ Swap created successfully."
else
    echo "✅ Swap space already exists."
fi

# 2. INSTALL DOCKER
if ! command -v docker &> /dev/null; then
    echo "🐳 Installing Docker..."
    apt-get update
    apt-get install -y ca-certificates curl gnupg
    install -m 0755 -d /etc/apt/keyrings
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | gpg --dearmor -o /etc/apt/keyrings/docker.gpg
    chmod a+r /etc/apt/keyrings/docker.gpg

    echo \
      "deb [arch=\"$(dpkg --print-architecture)\" signed-by=/etc/apt/keyrings/docker.gpg] https://download.docker.com/linux/ubuntu \
      $(. /etc/os-release && echo \"$VERSION_CODENAME\") stable" | \
      tee /etc/apt/sources.list.d/docker.list > /dev/null
    
    apt-get update
    apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
    echo "✅ Docker installed."
else
    echo "✅ Docker is already installed."
fi

# 3. DEPLOY
echo "🚀 Deploying with Docker Compose..."
# Stop any existing containers to be safe
docker compose -f docker-compose.prod.yml down --remove-orphans || true

# Build and start
# We use --build to ensure latest code is running
docker compose -f docker-compose.prod.yml up -d --build

echo ""
echo "🎉 Deployment Complete!"
echo "-----------------------------------"
echo "👉 User Portal: http://$(curl -s ifconfig.me)"
echo "👉 Admin Portal: http://$(curl -s ifconfig.me):8080"
echo "-----------------------------------"

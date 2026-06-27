#!/bin/bash
echo ""
echo "╔══════════════════════════════════════╗"
echo "║        Starting Nexus App            ║"
echo "╚══════════════════════════════════════╝"
echo ""

# Check Node is installed
if ! command -v node &> /dev/null; then
  echo "✕ Node.js is not installed."
  echo "  Download it from https://nodejs.org (LTS version)"
  exit 1
fi

echo "✓ Node $(node -v) found"

# Go to backend
cd "$(dirname "$0")/backend"

# Create .env if it doesn't exist
if [ ! -f .env ]; then
  echo ""
  echo "⚠️  No .env file found — creating one from .env.example"
  echo "   Edit backend/.env and add your MONGO_URI before using the app"
  cp .env.example .env
fi

# Install deps if needed
if [ ! -d node_modules ]; then
  echo ""
  echo "Installing backend dependencies..."
  npm install
fi

echo ""
echo "Starting backend on http://localhost:5000 ..."
echo "Open frontend/index.html in your browser (or use Live Server)"
echo ""
echo "Press Ctrl+C to stop"
echo ""

npm run dev

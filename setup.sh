#!/bin/bash

echo ""
echo "===================================="
echo "AI Menu Extractor - Setup Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "[1/4] Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install backend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[2/4] Installing frontend dependencies..."
cd frontend
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install frontend dependencies"
    exit 1
fi
cd ..

echo ""
echo "[3/4] Checking backend .env file..."
if [ ! -f "backend/.env" ]; then
    echo "ERROR: backend/.env not found"
    exit 1
fi

echo ""
echo "===================================="
echo "Setup Complete!"
echo "===================================="
echo ""
echo "IMPORTANT: Before running, add your Gemini API key:"
echo "1. Open: backend/.env"
echo "2. Replace \"your_gemini_api_key_here\" with your actual Gemini API key"
echo "3. Obtain your key from Google Cloud or your Gemini provider"
echo ""
echo "To start the project:"
echo "Terminal 1: cd backend && npm run dev"
echo "Terminal 2: cd frontend && npm run dev"
echo ""
echo "Frontend will open at: http://localhost:3000"
echo "Backend API at: http://localhost:5000"
echo ""

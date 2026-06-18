@echo off
echo.
echo ====================================
echo AI Menu Extractor - Setup Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [1/4] Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo [2/4] Installing frontend dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] Checking backend .env file...
if not exist "backend\.env" (
    echo ERROR: backend\.env not found
    pause
    exit /b 1
)

echo.
echo ====================================
echo Setup Complete!
echo ====================================
echo.
echo IMPORTANT: Before running, add your Gemini API key:
echo 1. Open: backend\.env
echo 2. Replace "your_gemini_api_key_here" with your actual Gemini API key
echo 3. Obtain your key from Google Cloud or your Gemini provider
echo.
echo To start the project:
echo Terminal 1: cd backend && npm run dev
echo Terminal 2: cd frontend && npm run dev
echo.
echo Frontend will open at: http://localhost:3000
echo Backend API at: http://localhost:5000
echo.
pause

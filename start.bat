@echo off
echo.
echo ╔══════════════════════════════════════╗
echo ║        Starting Nexus App            ║
echo ╚══════════════════════════════════════╝
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo X Node.js is not installed.
  echo   Download it from https://nodejs.org ^(LTS version^)
  pause
  exit /b 1
)

cd /d "%~dp0backend"

if not exist ".env" (
  echo No .env file found - copying from .env.example
  echo Edit backend\.env and add your MONGO_URI
  copy .env.example .env
)

if not exist "node_modules" (
  echo Installing backend dependencies...
  npm install
)

echo.
echo Starting backend on http://localhost:5000
echo Open frontend\index.html in your browser
echo.
npm run dev
pause

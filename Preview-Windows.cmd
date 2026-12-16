@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js 22 or 24 first. & pause & exit /b 1)
echo Only use this preview on a trusted PRIVATE home Wi-Fi network.
echo Only the nine public configs will be shared for 15 minutes. Press Ctrl+C to stop.
echo Press a key to start, then open preview\Import.html in a browser.
pause
node src\preview.js
pause

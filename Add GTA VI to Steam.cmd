@echo off
where node >nul 2>nul || (echo Install Node.js 22 or newer from nodejs.org first. & pause & exit /b 1)
node "%~dp0gta6-steam.mjs" %*
pause

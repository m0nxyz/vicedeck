@echo off
rem You can also drop the saved PSNProfiles page on this file.
where node >nul 2>nul || (echo Install Node.js 22 or newer from nodejs.org first. & pause & exit /b 1)
node "%~dp0gta6-steam.mjs" pictures %1
pause

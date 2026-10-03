@echo off
rem Double-click to start Publisher. It scans your library and opens http://localhost:4000. Close this window to stop it.
cd /d "%~dp0"
call npm run build --silent || (echo Build failed & pause & exit /b 1)
call npm start
pause

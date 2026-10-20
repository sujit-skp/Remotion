@echo off
rem Start Chrome so the Flow Auto-Pilot keeps working while Chrome is behind VS Code,
rem minimised, or on another tab. Windows "occlusion" detection otherwise hides the page
rem and Chrome throttles it (menus/flyouts stall, hover stops working).
rem
rem 1. Close EVERY Chrome window first (flags only apply to a fresh Chrome process).
rem 2. Double-click this file. Your normal profile, logins and extensions are kept.
rem 3. It also starts the helper server (tools\log_server.js, minimised window) unless it is already running:
rem    the live log (logs\extension_live.log, fresh on every Start) and moving each Flow download from
rem    Downloads\DevKathaHQ\<story>\ into Stories\<story>\media\.

tasklist /FI "IMAGENAME eq chrome.exe" 2>NUL | find /I "chrome.exe" >NUL
if not errorlevel 1 (
  echo Chrome is still running. Close all Chrome windows ^(check the tray^) and run this again.
  pause
  exit /b 1
)

powershell -NoProfile -Command "try { Invoke-WebRequest -UseBasicParsing -Method Options http://127.0.0.1:7890/log -TimeoutSec 1 | Out-Null; exit 0 } catch { exit 1 }"
if errorlevel 1 start "DevKathaHQ server" /min node "%~dp0log_server.js"

start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" ^
  --disable-features=CalculateNativeWinOcclusion ^
  --disable-backgrounding-occluded-windows ^
  --disable-renderer-backgrounding ^
  --disable-background-timer-throttling ^
  "https://flow.google.com/"

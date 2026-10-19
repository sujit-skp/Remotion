@echo off
rem Start Chrome so the Flow Auto-Pilot keeps working while Chrome is behind VS Code,
rem minimised, or on another tab. Windows "occlusion" detection otherwise hides the page
rem and Chrome throttles it (menus/flyouts stall, hover stops working).
rem
rem 1. Close EVERY Chrome window first (flags only apply to a fresh Chrome process).
rem 2. Double-click this file. Your normal profile, logins and extensions are kept.
rem 3. Optional: start the log server too:  node DevKathaHQ\tools\log_server.js

tasklist /FI "IMAGENAME eq chrome.exe" 2>NUL | find /I "chrome.exe" >NUL
if not errorlevel 1 (
  echo Chrome is still running. Close all Chrome windows ^(check the tray^) and run this again.
  pause
  exit /b 1
)

start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" ^
  --disable-features=CalculateNativeWinOcclusion ^
  --disable-backgrounding-occluded-windows ^
  --disable-renderer-backgrounding ^
  --disable-background-timer-throttling ^
  "https://flow.google.com/"

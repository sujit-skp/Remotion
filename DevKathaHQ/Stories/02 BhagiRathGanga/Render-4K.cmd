@echo off
setlocal
title DevKathaHQ - 4K Master Render (Bhagirath and Ganga)
cd /d "%~dp0..\.."

echo ============================================================
echo   DevKathaHQ: 02 BhagiRathGanga - 4K Master Render
echo   Composition : Katha-BhagirathGanga
echo   Output Target: Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4
echo   Resolution   : 3840x2160 True 4K UHD (--scale=2, CRF 14)
echo   Hardware     : NVIDIA NVENC GPU Accelerated (RTX 3050)
echo   Duration     : 12m 55s (23,267 frames across 6 parts)
echo   Est. Time    : ~2.0 - 2.5 hours (4K UHD)
echo ============================================================
echo.

node ..\tools\render-parts.mjs Katha-BhagirathGanga "Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4" --4k --vo "Stories/02 BhagiRathGanga/voiceover.json"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: 4K Master Video Render Complete!
    echo   File: Stories\02 BhagiRathGanga\media\videos\BhagirathGanga-4K.mp4
    echo ============================================================
) else (
    echo.
    echo [ERROR] Render failed with exit code %ERRORLEVEL%.
)

pause

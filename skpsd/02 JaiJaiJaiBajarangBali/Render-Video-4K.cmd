@echo off
setlocal
title sUjIt P - 4K Master Render (Jai Jai Jai Bajrangbali)
cd /d "%~dp0..\..\DevKathaHQ"

echo ============================================================
echo   sUjIt P (@skpsd): 02 Jai Jai Jai Bajrangbali - 4K Master Render
echo   Composition  : JaiJaiJaiBajrangbali-4K
echo   Output Target: %~dp0media\videos\JaiJaiJaiBajrangbali-4K.mp4
echo   Resolution   : 3840x2160 True 4K UHD (--scale=2, CRF 14)
echo   Hardware     : NVIDIA GPU Accelerated (ANGLE / NVENC)
echo   Duration     : ~2m 00s (3,615 frames @ 30 FPS)
echo ============================================================
echo.

call npx remotion render src/index.ts JaiJaiJaiBajrangbali-4K "%~dp0media\videos\JaiJaiJaiBajrangbali-4K.mp4" --scale=2 --crf=14 --gl=angle

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: 4K Master Video Render Complete!
    echo   File: %~dp0media\videos\JaiJaiJaiBajrangbali-4K.mp4
    echo ============================================================
) else (
    echo.
    echo [ERROR] Render failed with exit code %ERRORLEVEL%.
)

pause

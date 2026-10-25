@echo off
setlocal
title sUjIt P - Render Thumbnails (Jai Jai Jai Bajrangbali)
cd /d "%~dp0..\..\DevKathaHQ"

echo ============================================================
echo   sUjIt P (@skpsd) : 02 JaiJaiJaiBajarangBali - Thumbnails
echo   Compositions : Thumb-JaiJaiJai-Dancing, Thumb-JaiJaiJai-Darshan, Thumb-JaiJaiJai-Protector
echo   Resolution   : 3840x2160 UHD (--scale=2)
echo ============================================================
echo.

call npx remotion still src/index.ts Thumb-JaiJaiJai-Dancing "%~dp0media\images\thumbnails\thumb1.png" --scale=2
call npx remotion still src/index.ts Thumb-JaiJaiJai-Darshan "%~dp0media\images\thumbnails\thumb2.png" --scale=2
call npx remotion still src/index.ts Thumb-JaiJaiJai-Protector "%~dp0media\images\thumbnails\thumb3.png" --scale=2

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo   SUCCESS: Thumbnails rendered to media/images/thumbnails/
    echo ============================================================
) else (
    echo.
    echo [ERROR] Thumbnail render failed.
)

pause

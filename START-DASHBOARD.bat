@echo off
title SonyLIV Test Dashboard Launcher
color 0A

echo.
echo ============================================================
echo            SonyLIV Test Automation Dashboard
echo ============================================================
echo.
echo Starting the dashboard server...
echo.
echo The dashboard will open automatically in your browser.
echo If it doesn't, navigate to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server.
echo.
echo ============================================================
echo.

cd /d "%~dp0"
npm start

pause
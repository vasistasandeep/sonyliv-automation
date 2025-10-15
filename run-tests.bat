@echo off
title SonyLIV Test Automation Menu
echo ===============================================
echo       SonyLIV Automation Test Suite
echo ===============================================
echo.
echo For the EASIEST experience, use the Web Dashboard!
echo Simply run: npm run dashboard
echo Or double-click: START-DASHBOARD.bat
echo.
echo ===============================================
echo.
echo This script helps you run different types of tests.
echo.
echo Available Test Commands:
echo.
echo 1. Run all tests:                     npm test
echo 2. Run with UI mode:                  npm run test:ui
echo 3. Run specific browser:              npm run test:chromium
echo 4. Run mobile tests:                  npm run test:mobile
echo 5. Run core functionality tests:      npm run test:core
echo 6. Run authentication tests:          npm run test:login
echo 7. Run content browsing tests:        npm run test:content
echo 8. Run video playback tests:          npm run test:video
echo 9. Run subscription tests:            npm run test:subscription
echo 10. Run performance tests:            npm run test:performance
echo 11. Run mobile responsive tests:      npm run test:mobile-responsive
echo 12. Generate test report:             npm run report
echo 13. Record new test steps:            npm run codegen
echo.
echo ===============================================
echo.
set /p choice="Enter your choice (1-13) or 'q' to quit: "

if "%choice%"=="1" (
    echo Running all tests...
    npm test
) else if "%choice%"=="2" (
    echo Opening UI mode...
    npm run test:ui
) else if "%choice%"=="3" (
    echo Running tests on Chromium...
    npm run test:chromium
) else if "%choice%"=="4" (
    echo Running mobile tests...
    npm run test:mobile
) else if "%choice%"=="5" (
    echo Running core functionality tests...
    npm run test:core
) else if "%choice%"=="6" (
    echo Running authentication tests...
    npm run test:login
) else if "%choice%"=="7" (
    echo Running content browsing tests...
    npm run test:content
) else if "%choice%"=="8" (
    echo Running video playback tests...
    npm run test:video
) else if "%choice%"=="9" (
    echo Running subscription tests...
    npm run test:subscription
) else if "%choice%"=="10" (
    echo Running performance tests...
    npm run test:performance
) else if "%choice%"=="11" (
    echo Running mobile responsive tests...
    npm run test:mobile-responsive
) else if "%choice%"=="12" (
    echo Opening test report...
    npm run report
) else if "%choice%"=="13" (
    echo Starting codegen for SonyLIV...
    npm run codegen
) else if "%choice%"=="q" (
    echo Goodbye!
    exit /b
) else (
    echo Invalid choice. Please try again.
    pause
    goto :start
)

echo.
echo ===============================================
echo Test execution completed!
echo ===============================================
pause
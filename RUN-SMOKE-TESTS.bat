@echo off
echo ============================================================
echo    SonyLIV Smoke Tests - Quick Validation
echo ============================================================
echo.
echo Running 5 quick tests to verify SonyLIV is working...
echo This should take 2-3 minutes
echo.

npm run test:smoke

echo.
echo ============================================================
echo    Smoke Tests Complete!
echo ============================================================
echo.
echo To see detailed results, run: npm run report
echo.
pause

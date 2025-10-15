@echo off
echo ============================================================
echo    Push SonyLIV Automation to GitHub
echo ============================================================
echo.

echo Step 1: Adding all files to git...
git add .

echo.
echo Step 2: Creating initial commit...
git commit -m "Initial commit: SonyLIV Test Automation Suite with Dashboard"

echo.
echo Step 3: Setting main branch...
git branch -M main

echo.
echo ============================================================
echo    IMPORTANT: Next Steps
echo ============================================================
echo.
echo 1. Go to: https://github.com/vasistasandeep?tab=repositories
echo 2. Click "New" button (green button in top right)
echo 3. Repository name: sonyliv-automation
echo 4. Description: Comprehensive SonyLIV test automation suite with beautiful web dashboard
echo 5. Choose: Public or Private
echo 6. DO NOT initialize with README (we already have one)
echo 7. Click "Create repository"
echo.
echo 8. After creating, copy the repository URL and run:
echo    git remote add origin https://github.com/vasistasandeep/sonyliv-automation.git
echo    git push -u origin main
echo.
echo ============================================================
pause

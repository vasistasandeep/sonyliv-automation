# 🚀 How to Run SonyLIV Test Automation

## ⚡ Quick Start - Choose Your Speed

### 🏃 FASTEST: Smoke Tests (10 seconds!)
```powershell
npm run test:smoke -- --project=chromium
```
**5 quick tests to validate SonyLIV is working**

### 🎨 EASIEST: Dashboard (No coding!)
```powershell
Double-click: START-DASHBOARD.bat
```
**Beautiful web interface - just click and run**

### 🔍 COMPREHENSIVE: Full Test Suite (15 minutes)
```powershell
npm test
```
**75+ tests across all browsers**

---

## 📦 First Time Setup (One-time only)

### Step 1: Install Dependencies
```powershell
npm install
```

### Step 2: Install Browsers
```powershell
npx playwright install
```

### Step 3: You're Ready!
```powershell
npm run test:smoke -- --project=chromium
```

---

## 🎯 Three Ways to Run Tests

### 🌟 Method 1: Web Dashboard (EASIEST!)

**For You (Local):**
```powershell
npm run dashboard
```
OR double-click: `START-DASHBOARD.bat`

**Dashboard Features:**
- ✅ Click to run any test suite (including Smoke Tests ⚡)
- ✅ See real-time results
- ✅ View reports instantly
- ✅ Beautiful UI interface

---

### ⌨️ Method 2: Command Line

**Quick Smoke Tests (Recommended for daily use):**
```powershell
npm run test:smoke -- --project=chromium    # 10 seconds, 5 tests
```

**Run All Tests:**
```powershell
npm test
```

**Run Specific Test Suites:**
```powershell
npm run test:smoke             # ⚡ Smoke tests (FASTEST - 10s with single browser)
npm run test:core              # Core functionality tests
npm run test:login             # Authentication tests
npm run test:content           # Content browsing tests
npm run test:video             # Video playback tests
npm run test:subscription      # Premium subscription tests
npm run test:mobile-responsive # Mobile & responsive tests
npm run test:performance       # Performance tests
```

**Run on Specific Browser:**
```powershell
npm run test:chromium          # Chrome only
npm run test:firefox           # Firefox only
npm run test:webkit            # Safari only
```

**View Reports:**
```powershell
npm run report                 # Opens HTML report
```

---

### 🎨 Method 3: Interactive UI Mode

**For Debugging & Learning:**
```powershell
npm run test:ui
```

This opens Playwright's interactive UI where you can:
- ✅ Run tests step-by-step
- ✅ See what's happening in real-time
- ✅ Debug failures easily
- ✅ Time travel through test execution

---

## 👥 For Your Team (Cloning from GitHub)

If someone else wants to run this:

### Step 1: Clone Repository
```powershell
git clone https://github.com/vasistasandeep/sonyliv-automation.git
cd sonyliv-automation
```

### Step 2: Install Everything
```powershell
npm install
npx playwright install
```

### Step 3: Run!
```powershell
npm run dashboard
```

---

## 📊 After Running Tests

### View HTML Reports
```powershell
npm run report
```

### Check Test Results
Reports are saved in:
- `playwright-report/index.html` - Beautiful HTML report
- `test-results/` - Screenshots & videos of failures

---

## 🎯 Quick Command Reference

```powershell
# Installation
npm install                    # Install dependencies
npx playwright install         # Install browsers

# Running Tests
npm run dashboard             # Start web dashboard ⭐ RECOMMENDED
npm test                      # Run all tests
npm run test:ui               # Interactive mode
npm run test:debug            # Debug mode

# Specific Suites
npm run test:core             # 7 core tests
npm run test:login            # 10 authentication tests
npm run test:content          # 11 content tests
npm run test:video            # 11 video playback tests
npm run test:subscription     # 10 subscription tests
npm run test:mobile-responsive # 15 mobile tests
npm run test:performance      # 11 performance tests

# Reports
npm run report                # Open HTML report

# Help
npm run                       # See all available commands
```

---

## 🎬 Video Tutorial (What Happens)

### When You Run the Dashboard:
1. Server starts on port 3000
2. Browser opens automatically
3. You see a beautiful dashboard with:
   - 📊 Statistics cards
   - 🎯 Test suite buttons
   - 📺 Live console
   - 📈 Progress bars
4. Click any "Run Tests" button
5. Watch tests execute in real-time
6. See results immediately
7. Click "View Report" for detailed HTML report

---

## 💡 Pro Tips

### Tip 1: Headed Mode (See Browser)
```powershell
npm run test:headed
```
Watch the browser automate in real-time!

### Tip 2: Slow Motion (For Demos)
Edit `playwright.config.ts` and add:
```typescript
use: {
  launchOptions: {
    slowMo: 1000  // 1 second delay between actions
  }
}
```

### Tip 3: Run Only Failed Tests
```powershell
npx playwright test --last-failed
```

### Tip 4: Generate Code
```powershell
npm run codegen
```
Record your actions and generate test code!

---

## 🚨 Troubleshooting

### Issue: "npm not found"
**Solution:** Install Node.js from https://nodejs.org

### Issue: "Browsers not installed"
**Solution:** 
```powershell
npx playwright install
```

### Issue: "Port 3000 already in use"
**Solution:** 
```powershell
# Kill the process using port 3000
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### Issue: Tests failing
**Solution:** 
1. Check your internet connection
2. SonyLIV website might be down
3. Run in headed mode to see what's happening:
   ```powershell
   npm run test:headed
   ```

---

## 📱 Running on Different Environments

### Windows (PowerShell)
```powershell
npm run dashboard
```

### Windows (CMD)
```cmd
npm run dashboard
```

### Mac/Linux
```bash
npm run dashboard
```

All commands work the same! ✅

---

## 🎓 Learning Path

### Beginner:
1. Start with: `npm run dashboard`
2. Click "Run Core Tests"
3. Watch the magic happen
4. Click "View Report"

### Intermediate:
1. Try: `npm run test:ui`
2. Explore the interactive interface
3. Run tests with debugger

### Advanced:
1. Edit test files in `tests/` folder
2. Add your own test cases
3. Run from command line
4. Integrate with CI/CD

---

## 🎉 You're All Set!

Your test automation suite is ready to use. Just run:

```powershell
npm run dashboard
```

And start testing! 🚀

---

## 📞 Need Help?

- **Documentation:** Check README.md
- **Quick Start:** See QUICK-START-GUIDE.md
- **GitHub:** https://github.com/vasistasandeep/sonyliv-automation
- **Dashboard Guide:** dashboard/README.md

Happy Testing! 🎭✨

---

*Last Updated: October 15, 2025*
*Repository: https://github.com/vasistasandeep/sonyliv-automation*
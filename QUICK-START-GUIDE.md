# 🚀 SonyLIV Test Automation - Quick Start Guide

## For Non-Technical Users

### The Easiest Way: Double-Click to Start!

1. **Navigate to the project folder:**
   ```
   Desktop\micro_saas\sonyliv_automation
   ```

2. **Double-click this file:**
   ```
   START-DASHBOARD.bat
   ```

3. **That's it!** The dashboard will open automatically in your browser.

---

## What You'll See

### 🎨 Beautiful Dashboard Interface

The dashboard shows:
- **Statistics Cards** at the top (Total Tests, Passed, Failed, Running)
- **Quick Action Buttons** (Run All Tests, View Report, etc.)
- **Test Suite Cards** - One card for each type of test
- **Live Console** at the bottom showing real-time logs

---

## How to Use the Dashboard

### 🎯 Running Individual Tests

1. **Find the test suite** you want to run (e.g., "Core Functionality")
2. **Click the "Run Tests" button** on that card
3. **Watch the progress:**
   - Button changes to "Running..." with a spinner
   - Progress bar fills up
   - Console shows live output
   - Statistics update in real-time
4. **See the results:**
   - Green border = Tests Passed ✅
   - Red border = Tests Failed ❌
   - Check console for details

### 🚀 Running All Tests

1. **Click the "Run All Tests" button** in Quick Actions section
2. **Wait for all tests** to complete (takes several minutes)
3. **Review results** in the console and statistics

### 📊 Viewing Reports

1. **Click "View HTML Report"** in Quick Actions
2. **Detailed HTML report** opens showing:
   - All test results
   - Screenshots of failures
   - Video recordings
   - Execution timelines
   - Stack traces for errors

### 🎭 Using UI Mode (Advanced)

1. **Click "Open UI Mode"** in Quick Actions
2. **Playwright's interactive UI** launches
3. **Features:**
   - Step through tests one by one
   - Inspect elements live
   - Re-run specific tests
   - Debug failures interactively

### 🛑 Stopping Tests

If tests are taking too long:
1. **Click "Stop All Tests"** in Quick Actions
2. All running tests will be terminated

---

## Understanding Test Suites

### 1. 🏠 Core Functionality (7 Tests)
**What it tests:**
- Homepage loads correctly
- Navigation menu works
- Search functionality
- Login modal opens
- Content can be played
- Footer links work

**When to run:** Basic smoke testing to ensure the site works

---

### 2. 🔐 Authentication (10 Tests)
**What it tests:**
- Login modal displays correctly
- Email validation
- Password validation
- Social login buttons (Google, Facebook)
- Sign up process
- Forgot password flow

**When to run:** When testing user account features

---

### 3. 🎬 Content Browsing (11 Tests)
**What it tests:**
- Search with different terms
- Category navigation (TV Shows, Sports, etc.)
- Content cards and interactions
- Infinite scroll
- Filters and sorting
- Trending content
- Carousels

**When to run:** When testing content discovery features

---

### 4. ▶️ Video Playback (11 Tests)
**What it tests:**
- Video player loads
- Play/pause controls
- Volume controls
- Quality settings
- Subtitles/captions
- Fullscreen mode
- Keyboard shortcuts
- Error handling

**When to run:** When testing video player functionality

---

### 5. 👑 Premium Subscription (10 Tests)
**What it tests:**
- Premium content identification
- Subscription plan display
- Payment methods
- Free trial offers
- Premium vs free content
- Subscription benefits
- Cancellation information

**When to run:** When testing subscription and payment flows

---

### 6. 📱 Mobile Responsive (15 Tests)
**What it tests:**
- Mobile navigation menu
- Touch gestures
- Mobile search
- Portrait vs landscape
- iOS Safari compatibility
- Android Chrome compatibility
- Tablet layouts

**When to run:** When testing mobile device compatibility

---

### 7. ⚡ Performance (11 Tests)
**What it tests:**
- Homepage load time
- Navigation speed
- Search performance
- Memory usage
- Network performance
- Image loading
- Third-party scripts impact

**When to run:** When checking site speed and performance

---

## Tips & Tricks

### ✅ Best Practices

1. **Run tests one at a time** when developing features
2. **Use "Run All Tests"** before releases
3. **Check the console** for detailed logs
4. **View HTML reports** for failure analysis
5. **Use UI Mode** when debugging specific issues

### ⚠️ Common Issues

**Dashboard won't open:**
- Make sure port 3000 is not in use
- Try restarting your computer
- Check if Node.js is installed

**Tests fail to run:**
- Install browsers first: In terminal run `npm run install:browsers`
- Check internet connection
- Verify SonyLIV website is accessible

**Browser doesn't auto-open:**
- Manually navigate to: `http://localhost:3000/index.html`
- Bookmark it for future use

---

## Reading Test Results

### ✅ Green Border = PASSED
- All tests in that suite passed
- Site functionality working as expected
- No issues found

### ❌ Red Border = FAILED
- Some tests failed
- Click "View HTML Report" for details
- Check console for error messages
- Screenshots/videos available in report

### 🔄 Purple Border = RUNNING
- Tests currently executing
- Wait for completion
- Watch console for progress

---

## Console Messages

### Colors Mean Different Things:

- **🔵 Blue/Cyan** = Information (test started, progress updates)
- **🟢 Green** = Success (test passed, action completed)
- **🔴 Red** = Error (test failed, critical issue)
- **🟡 Yellow** = Warning (non-critical issue, skipped test)

---

## Stopping the Dashboard

When you're done:
1. Go to the terminal/command prompt window
2. Press `Ctrl + C`
3. Confirm if prompted
4. Dashboard server will stop

Or simply close the terminal window.

---

## Getting Help

### Check These Resources:

1. **Dashboard README**: `dashboard/README.md`
2. **Main README**: `README.md`
3. **Console Output**: Shows detailed error messages
4. **HTML Reports**: Open after tests complete

### Contact:

For questions or issues, contact your test automation team.

---

## Summary

**To Start:**
```
Double-click START-DASHBOARD.bat
```

**To Run Tests:**
```
Click any "Run Tests" button
```

**To View Results:**
```
Click "View HTML Report"
```

**To Stop:**
```
Press Ctrl+C in terminal
```

---

**That's it! You're ready to test SonyLIV! 🎉**

The dashboard makes testing as easy as clicking a button. No technical knowledge required!
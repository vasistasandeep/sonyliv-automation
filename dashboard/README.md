# 🎭 SonyLIV Test Automation Dashboard

## Quick Start Guide

### Starting the Dashboard

Simply run one command:

```bash
npm run dashboard
```

Or:

```bash
npm start
```

The dashboard will automatically:
- Start the web server on port 3000
- Open your browser to http://localhost:3000/index.html
- Display a beautiful, user-friendly interface

## Features

### 📊 **Live Statistics Dashboard**
- Real-time test execution stats
- Total, passed, failed, and running test counts
- Beautiful visual indicators with color coding

### 🎯 **One-Click Test Execution**
- Run individual test suites with a single click
- Run all tests sequentially
- Visual progress bars for each suite
- Real-time console output

### 📋 **Test Suites Available**

1. **Core Functionality** (7 tests)
   - Homepage, navigation, search, login, playback

2. **Authentication** (10 tests)
   - Login, signup, password validation, social login

3. **Content Browsing** (11 tests)
   - Search, filters, categories, infinite scroll

4. **Video Playback** (11 tests)
   - Player controls, quality, subtitles, fullscreen

5. **Premium Subscription** (10 tests)
   - Plans, payments, free trials, premium content

6. **Mobile Responsive** (15 tests)
   - Mobile navigation, touch gestures, cross-device

7. **Performance** (11 tests)
   - Load times, Core Web Vitals, memory usage

8. **Browser Testing**
   - Chrome, Firefox, Safari specific tests

### 🚀 **Quick Actions**

- **Run All Tests**: Execute all test suites sequentially
- **View HTML Report**: Opens the detailed Playwright HTML report
- **Open UI Mode**: Launches Playwright's interactive UI
- **Stop All Tests**: Emergency stop for running tests

### 📺 **Live Console**

- Real-time test execution logs
- Color-coded messages (info, success, error, warning)
- Automatic scrolling to latest output
- Timestamped entries

## Dashboard Features

### Visual Feedback
- ✅ **Green border**: Tests passed
- ❌ **Red border**: Tests failed
- 🔄 **Purple border**: Tests running
- 📊 **Progress bars**: Real-time progress

### Status Indicators
- Running tests show spinner animation
- Completed tests show check marks
- Failed tests show X marks
- Test counts displayed on each card

### Responsive Design
- Works on desktop, tablet, and mobile
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Hover effects for better UX

## How to Use

### 1. Start Dashboard
```bash
npm run dashboard
```

### 2. Run Tests
- Click any "Run Tests" button on a test card
- Watch real-time progress in console
- View statistics update automatically

### 3. View Reports
- Click "View HTML Report" for detailed results
- See screenshots and videos of failures
- Analyze test traces and timelines

### 4. Advanced Testing
- Click "Open UI Mode" for interactive debugging
- Step through tests one by one
- Inspect element selectors live

## API Endpoints

The dashboard server provides REST API:

### POST /run-test
```json
{
  "suite": "core|login|content|video|subscription|mobile-responsive|performance"
}
```

### GET /open-report
Opens the HTML test report

### GET /open-ui
Launches Playwright UI mode

### GET /stop-tests
Stops all running tests

### GET /status
Returns currently running tests

### GET /health
Health check endpoint

## Stopping the Dashboard

Press `Ctrl+C` in the terminal to:
- Stop the web server
- Kill all running tests
- Clean up processes

## Troubleshooting

### Dashboard Won't Start
```bash
# Check if port 3000 is available
netstat -ano | findstr :3000

# Try a different port by editing dashboard/server.js
```

### Tests Not Running
- Ensure Playwright browsers are installed: `npm run install:browsers`
- Check console output for error messages
- Verify test files exist in `/tests` directory

### Browser Doesn't Open Automatically
Manually navigate to: http://localhost:3000/index.html

## Tips

1. **Run tests one at a time** for faster feedback
2. **Use "Run All Tests"** for comprehensive validation
3. **Check console output** for detailed logs
4. **View HTML reports** for failure analysis
5. **Use UI Mode** for debugging specific tests

## Benefits

✅ **No Command Line Required** - Just click buttons  
✅ **Visual Feedback** - See progress in real-time  
✅ **Easy to Use** - Designed for non-technical users  
✅ **Professional UI** - Beautiful, modern design  
✅ **Live Updates** - Real-time statistics and logs  
✅ **Comprehensive** - All features in one place  

## Technical Details

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript
- **Port**: 3000 (configurable)
- **Process Management**: Child processes for test execution
- **Auto-Launch**: Opens browser automatically

Enjoy testing with style! 🎭✨
const express = require('express');
const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Store running processes
const runningProcesses = new Map();

// API Routes

// Run specific test suite
app.post('/run-test', (req, res) => {
    const { suite } = req.body;
    
    if (!suite) {
        return res.status(400).json({ success: false, error: 'Suite name required' });
    }

    // Prevent duplicate runs
    if (runningProcesses.has(suite)) {
        return res.status(409).json({ success: false, error: 'Test already running' });
    }

    const testCommands = {
        'smoke': 'npm run test:smoke',
        'core': 'npm run test:core',
        'login': 'npm run test:login',
        'content': 'npm run test:content',
        'video': 'npm run test:video',
        'subscription': 'npm run test:subscription',
        'mobile-responsive': 'npm run test:mobile-responsive',
        'performance': 'npm run test:performance',
        'chromium': 'npm run test:chromium',
        'firefox': 'npm run test:firefox',
        'webkit': 'npm run test:webkit'
    };

    const command = testCommands[suite];
    
    if (!command) {
        return res.status(400).json({ success: false, error: 'Invalid test suite' });
    }

    const projectRoot = path.join(__dirname, '..');
    
    console.log(`Starting test suite: ${suite}`);
    console.log(`Command: ${command}`);
    console.log(`Directory: ${projectRoot}`);

    const process = exec(command, {
        cwd: projectRoot,
        maxBuffer: 10 * 1024 * 1024 // 10MB buffer
    }, (error, stdout, stderr) => {
        // Remove from running processes
        runningProcesses.delete(suite);

        // Parse output for test results
        const output = stdout + stderr;
        const passedMatch = output.match(/(\d+) passed/);
        const failedMatch = output.match(/(\d+) failed/);
        
        const passed = passedMatch ? parseInt(passedMatch[1]) : 0;
        const failed = failedMatch ? parseInt(failedMatch[1]) : 0;

        console.log(`Test suite ${suite} completed. Passed: ${passed}, Failed: ${failed}`);
    });

    runningProcesses.set(suite, process);

    // Return immediately with success
    res.json({
        success: true,
        message: `Test suite "${suite}" started`,
        suite: suite
    });

    // Monitor the process and send results when done
    process.on('exit', (code) => {
        console.log(`Test suite ${suite} exited with code ${code}`);
    });
});

// Open HTML report
app.get('/open-report', (req, res) => {
    const reportPath = path.join(__dirname, '..', 'playwright-report', 'index.html');
    
    if (fs.existsSync(reportPath)) {
        const command = process.platform === 'win32' 
            ? `start "" "${reportPath}"` 
            : process.platform === 'darwin' 
                ? `open "${reportPath}"` 
                : `xdg-open "${reportPath}"`;

        exec(command, { cwd: path.join(__dirname, '..') }, (error) => {
            if (error) {
                console.error('Error opening report:', error);
                res.json({ success: false, error: error.message });
            } else {
                res.json({ success: true, message: 'Report opened' });
            }
        });
    } else {
        // Generate report first
        exec('npm run report', { cwd: path.join(__dirname, '..') }, (error) => {
            if (error) {
                res.json({ success: false, error: 'No test report found. Please run tests first.' });
            } else {
                res.json({ success: true, message: 'Report generated and opened' });
            }
        });
    }
});

// Open Playwright UI Mode
app.get('/open-ui', (req, res) => {
    const command = 'npm run test:ui';
    
    exec(command, { 
        cwd: path.join(__dirname, '..'),
        detached: true
    });

    res.json({ success: true, message: 'UI Mode launching...' });
});

// Stop all running tests
app.get('/stop-tests', (req, res) => {
    let stopped = 0;
    
    runningProcesses.forEach((process, suite) => {
        try {
            process.kill();
            stopped++;
            console.log(`Stopped test suite: ${suite}`);
        } catch (error) {
            console.error(`Error stopping ${suite}:`, error);
        }
    });

    runningProcesses.clear();

    res.json({ 
        success: true, 
        message: `Stopped ${stopped} running test(s)`,
        stopped: stopped
    });
});

// Get test status
app.get('/status', (req, res) => {
    const running = Array.from(runningProcesses.keys());
    
    res.json({
        running: running,
        count: running.length
    });
});

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
    console.log('='.repeat(60));
    console.log('🎭 SonyLIV Test Automation Dashboard');
    console.log('='.repeat(60));
    console.log(`✓ Server running at: http://localhost:${PORT}`);
    console.log(`✓ Dashboard URL: http://localhost:${PORT}/index.html`);
    console.log(`✓ Press Ctrl+C to stop the server`);
    console.log('='.repeat(60));
    console.log('');
    console.log('Opening dashboard in your browser...');
    console.log('');

    // Auto-open browser
    setTimeout(() => {
        const url = `http://localhost:${PORT}/index.html`;
        const command = process.platform === 'win32' 
            ? `start "" "${url}"` 
            : process.platform === 'darwin' 
                ? `open "${url}"` 
                : `xdg-open "${url}"`;

        exec(command, (error) => {
            if (error) {
                console.log(`Please manually open: ${url}`);
            }
        });
    }, 1000);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n\nShutting down dashboard server...');
    
    // Stop all running tests
    runningProcesses.forEach((process, suite) => {
        try {
            process.kill();
            console.log(`Stopped test suite: ${suite}`);
        } catch (error) {
            // Ignore errors during shutdown
        }
    });

    process.exit(0);
});
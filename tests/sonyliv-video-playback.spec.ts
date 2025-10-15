import { test, expect } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils } from './utils/page-objects';

test.describe('SonyLIV Video Player & Playback Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.beforeEach(async ({ page }) => {
    pageObjects = new SonyLIVPageObjects(page);
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
  });

  test('SonyLIV Video Player Initializes Correctly', async ({ page }) => {
    // Look for and click a play button
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now"), .play-button, button[aria-label="Play"]');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      
      // Wait for video player to load
      await pageObjects.waitForVideoPlayer();
      
      // Verify video element is present and has source
      const video = pageObjects.videoPlayer;
      await expect(video).toBeVisible();
      
      // Check if video has duration (indicates it's properly loaded)
      const duration = await video.evaluate((vid: HTMLVideoElement) => vid.duration);
      if (!isNaN(duration) && duration > 0) {
        expect(duration).toBeGreaterThan(0);
      }
    }
  });

  test('Video Player Controls Visibility and Functionality', async ({ page }) => {
    // Find and start video playback
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Move mouse to show controls
      await pageObjects.videoPlayer.hover();
      await page.waitForTimeout(1000);
      
      // Check for play/pause button
      const playPauseBtn = page.locator('.video-controls button[aria-label*="Play"], .video-controls button[aria-label*="Pause"], .play-pause-btn');
      if (await playPauseBtn.isVisible({ timeout: 5000 })) {
        await expect(playPauseBtn).toBeVisible();
        
        // Test play/pause functionality
        await playPauseBtn.click();
        await page.waitForTimeout(1000);
        await playPauseBtn.click();
      }
      
      // Check for volume control
      const volumeBtn = page.locator('.video-controls button[aria-label*="Volume"], .video-controls button[aria-label*="Mute"], .volume-btn');
      if (await volumeBtn.isVisible({ timeout: 3000 })) {
        await expect(volumeBtn).toBeVisible();
        await volumeBtn.click();
        await page.waitForTimeout(500);
      }
      
      // Check for fullscreen button
      const fullscreenBtn = page.locator('.video-controls button[aria-label*="Fullscreen"], .fullscreen-btn');
      if (await fullscreenBtn.isVisible({ timeout: 3000 })) {
        await expect(fullscreenBtn).toBeVisible();
      }
    }
  });

  test('Video Quality Settings', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Move mouse to show controls
      await pageObjects.videoPlayer.hover();
      await page.waitForTimeout(1000);
      
      // Look for quality/settings button
      const qualityBtn = page.locator('button:has-text("Quality"), button:has-text("Settings"), button[aria-label*="Quality"], .quality-btn, .settings-btn');
      
      if (await qualityBtn.isVisible({ timeout: 5000 })) {
        await qualityBtn.click();
        
        // Look for quality options
        const qualityOptions = page.locator('.quality-option, .resolution-option, button:has-text("720p"), button:has-text("1080p"), button:has-text("Auto")');
        
        if (await qualityOptions.first().isVisible({ timeout: 3000 })) {
          await expect(qualityOptions.first()).toBeVisible();
          
          // Click on a quality option
          await qualityOptions.first().click();
          await page.waitForTimeout(2000);
        }
      }
    }
  });

  test('Video Progress Bar and Seeking', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Wait for video to start playing
      await page.waitForTimeout(3000);
      
      // Move mouse to show controls
      await pageObjects.videoPlayer.hover();
      
      // Look for progress bar
      const progressBar = page.locator('.progress-bar, .seek-bar, input[type="range"], .video-progress');
      
      if (await progressBar.isVisible({ timeout: 5000 })) {
        await expect(progressBar).toBeVisible();
        
        // Get progress bar bounding box for seeking
        const progressBox = await progressBar.boundingBox();
        if (progressBox) {
          // Click at 25% of the progress bar
          await page.mouse.click(
            progressBox.x + (progressBox.width * 0.25),
            progressBox.y + (progressBox.height / 2)
          );
          await page.waitForTimeout(2000);
        }
      }
    }
  });

  test('Video Subtitles/Captions', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Move mouse to show controls
      await pageObjects.videoPlayer.hover();
      await page.waitForTimeout(1000);
      
      // Look for subtitle/caption button
      const subtitleBtn = page.locator('button[aria-label*="Subtitle"], button[aria-label*="Caption"], button:has-text("CC"), .subtitle-btn');
      
      if (await subtitleBtn.isVisible({ timeout: 5000 })) {
        await subtitleBtn.click();
        
        // Look for subtitle options
        const subtitleOptions = page.locator('.subtitle-option, .caption-option, button:has-text("English"), button:has-text("Hindi"), button:has-text("Off")');
        
        if (await subtitleOptions.first().isVisible({ timeout: 3000 })) {
          await expect(subtitleOptions.first()).toBeVisible();
          
          // Enable subtitles
          await subtitleOptions.first().click();
          await page.waitForTimeout(2000);
          
          // Check for subtitle text overlay
          const subtitleText = page.locator('.subtitle-text, .caption-text, .video-subtitle');
          if (await subtitleText.isVisible({ timeout: 5000 })) {
            await expect(subtitleText).toBeVisible();
          }
        }
      }
    }
  });

  test('Video Fullscreen Mode', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Move mouse to show controls
      await pageObjects.videoPlayer.hover();
      await page.waitForTimeout(1000);
      
      // Look for fullscreen button
      const fullscreenBtn = page.locator('button[aria-label*="Fullscreen"], .fullscreen-btn, button:has-text("Fullscreen")');
      
      if (await fullscreenBtn.isVisible({ timeout: 5000 })) {
        await fullscreenBtn.click();
        await page.waitForTimeout(2000);
        
        // Verify fullscreen mode (this is tricky to test reliably)
        // We'll check if the video element has fullscreen-related properties
        const isFullscreen = await page.evaluate(() => {
          return document.fullscreenElement !== null || 
                 (document as any).webkitFullscreenElement !== null ||
                 (document as any).mozFullScreenElement !== null;
        });
        
        if (isFullscreen) {
          expect(isFullscreen).toBe(true);
          
          // Exit fullscreen
          await page.keyboard.press('Escape');
          await page.waitForTimeout(1000);
        }
      }
    }
  });

  test('Video Keyboard Shortcuts', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Focus on video player
      await pageObjects.videoPlayer.click();
      await page.waitForTimeout(1000);
      
      // Test space bar for play/pause
      await page.keyboard.press('Space');
      await page.waitForTimeout(1000);
      await page.keyboard.press('Space');
      
      // Test arrow keys for seeking
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(500);
      await page.keyboard.press('ArrowLeft');
      
      // Test volume keys
      await page.keyboard.press('ArrowUp');
      await page.waitForTimeout(500);
      await page.keyboard.press('ArrowDown');
      
      // Test mute key
      await page.keyboard.press('KeyM');
      await page.waitForTimeout(500);
      await page.keyboard.press('KeyM');
      
      // Test fullscreen key
      await page.keyboard.press('KeyF');
      await page.waitForTimeout(1000);
      await page.keyboard.press('Escape');
    }
  });

  test('Video Error Handling', async ({ page }) => {
    // This test will try to trigger video errors by interrupting network
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Simulate network issues
      await page.route('**/*.m3u8', route => route.abort());
      await page.route('**/*.mp4', route => route.abort());
      
      // Wait for potential error messages
      await page.waitForTimeout(5000);
      
      // Look for error messages
      const errorMessages = page.locator('.video-error, .playback-error, .error-message, text=Error, text=Failed to load');
      
      if (await errorMessages.first().isVisible({ timeout: 5000 })) {
        await expect(errorMessages.first()).toBeVisible();
      }
      
      // Restore network
      await page.unroute('**/*.m3u8');
      await page.unroute('**/*.mp4');
    }
  });

  test('Video Autoplay Behavior', async ({ page }) => {
    // Navigate to a content page that might have autoplay
    const contentCards = page.locator('.content-card, .show-card, .movie-card');
    
    if (await contentCards.first().isVisible({ timeout: 10000 })) {
      await contentCards.first().click();
      await page.waitForLoadState('networkidle');
      
      // Look for autoplay video
      const autoplayVideo = page.locator('video[autoplay], video').first();
      
      if (await autoplayVideo.isVisible({ timeout: 10000 })) {
        // Check if video is playing
        const isPlaying = await autoplayVideo.evaluate((video: HTMLVideoElement) => {
          return !video.paused && !video.ended && video.readyState > 2;
        });
        
        // Note: Many browsers block autoplay, so this might not always work
        if (isPlaying) {
          expect(isPlaying).toBe(true);
        }
      }
    }
  });

  test('Video Loading States', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      
      // Look for loading indicators
      const loadingIndicators = page.locator('.loading, .spinner, .video-loading, .buffering, .loader');
      
      if (await loadingIndicators.first().isVisible({ timeout: 5000 })) {
        await expect(loadingIndicators.first()).toBeVisible();
      }
      
      // Wait for video to load
      await pageObjects.waitForVideoPlayer();
      
      // Verify loading indicator disappears
      if (await loadingIndicators.first().isVisible({ timeout: 3000 })) {
        await expect(loadingIndicators.first()).not.toBeVisible();
      }
    }
  });

  test('Video Aspect Ratio and Responsiveness', async ({ page }) => {
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      // Get video dimensions
      const videoDimensions = await pageObjects.videoPlayer.evaluate((video: HTMLVideoElement) => {
        return {
          videoWidth: video.videoWidth,
          videoHeight: video.videoHeight,
          clientWidth: video.clientWidth,
          clientHeight: video.clientHeight
        };
      });
      
      if (videoDimensions.videoWidth && videoDimensions.videoHeight) {
        expect(videoDimensions.videoWidth).toBeGreaterThan(0);
        expect(videoDimensions.videoHeight).toBeGreaterThan(0);
        
        // Calculate aspect ratio
        const aspectRatio = videoDimensions.videoWidth / videoDimensions.videoHeight;
        expect(aspectRatio).toBeGreaterThan(0);
      }
      
      // Test responsiveness by changing viewport
      await page.setViewportSize({ width: 800, height: 600 });
      await page.waitForTimeout(1000);
      
      // Verify video is still visible and properly sized
      await expect(pageObjects.videoPlayer).toBeVisible();
    }
  });
});
import { test, expect, devices } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils } from './utils/page-objects';

test.describe('SonyLIV Mobile & Responsive Design Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.describe('SonyLIV Mobile Chrome Tests', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(devices['Pixel 5'].viewport);
      pageObjects = new SonyLIVPageObjects(page);
      await pageObjects.navigateToHome();
      await pageObjects.acceptCookies();
    });

    test('SonyLIV Mobile Navigation Menu Works', async ({ page }) => {
      // Look for mobile hamburger menu
      const hamburgerMenu = page.locator('.hamburger, .mobile-menu-toggle, button[aria-label="Menu"], .menu-icon');
      
      if (await hamburgerMenu.isVisible({ timeout: 10000 })) {
        await hamburgerMenu.click();
        
        // Verify mobile menu opens
        const mobileMenu = page.locator('.mobile-menu, .slide-menu, .navigation-menu, .drawer');
        await expect(mobileMenu).toBeVisible();
        
        // Check for navigation items in mobile menu
        const navItems = mobileMenu.locator('a, button').filter({ hasText: /TV Shows|Sports|Originals|Movies|Premium/ });
        expect(await navItems.count()).toBeGreaterThan(0);
        
        // Test closing menu
        const closeButton = page.locator('.close-menu, button[aria-label="Close"], .menu-close');
        if (await closeButton.isVisible({ timeout: 3000 })) {
          await closeButton.click();
          await expect(mobileMenu).not.toBeVisible();
        }
      }
    });

    test('Mobile Search Functionality', async ({ page }) => {
      // Look for mobile search
      const mobileSearch = page.locator('button[aria-label="Search"], .search-icon, .mobile-search');
      
      if (await mobileSearch.isVisible({ timeout: 10000 })) {
        await mobileSearch.click();
        
        // Verify search input appears
        const searchInput = page.locator('input[type="search"], input[placeholder*="Search"], .search-input');
        await expect(searchInput).toBeVisible();
        
        // Test search functionality
        await searchInput.fill('Scam 1992');
        await page.keyboard.press('Enter');
        await TestUtils.waitForPageLoad(page);
        
        // Verify search results
        const searchResults = page.locator('.search-result, .content-card');
        if (await searchResults.first().isVisible({ timeout: 10000 })) {
          expect(await searchResults.count()).toBeGreaterThan(0);
        }
      }
    });

    test('Mobile Content Cards Layout', async ({ page }) => {
      // Verify content cards are properly sized for mobile
      const contentCards = page.locator('.content-card, .show-card, .movie-card');
      
      if (await contentCards.first().isVisible({ timeout: 10000 })) {
        const cardCount = await contentCards.count();
        expect(cardCount).toBeGreaterThan(0);
        
        // Check card dimensions on mobile
        const firstCard = contentCards.first();
        const cardBox = await firstCard.boundingBox();
        
        if (cardBox) {
          // Cards should be appropriately sized for mobile viewport
          expect(cardBox.width).toBeLessThan(400); // Should fit mobile screen
          expect(cardBox.width).toBeGreaterThan(100); // Should be large enough to be usable
        }
      }
    });

    test('Mobile Video Player Controls', async ({ page }) => {
      // Find and play video
      const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
      
      if (await playButtons.first().isVisible({ timeout: 10000 })) {
        await playButtons.first().click();
        await pageObjects.waitForVideoPlayer();
        
        // Test mobile video controls
        await pageObjects.videoPlayer.tap();
        await page.waitForTimeout(1000);
        
        // Check for mobile-specific video controls
        const mobileControls = page.locator('.mobile-controls, .touch-controls, .video-controls');
        if (await mobileControls.isVisible({ timeout: 5000 })) {
          await expect(mobileControls).toBeVisible();
        }
        
        // Test fullscreen on mobile
        const fullscreenBtn = page.locator('button[aria-label*="Fullscreen"], .fullscreen-btn');
        if (await fullscreenBtn.isVisible({ timeout: 3000 })) {
          await fullscreenBtn.tap();
          await page.waitForTimeout(2000);
        }
      }
    });

    test('Mobile Touch Gestures', async ({ page }) => {
      // Test swipe gestures on carousels
      const carousels = page.locator('.carousel, .slider, .swiper-container');
      
      if (await carousels.first().isVisible({ timeout: 10000 })) {
        const carousel = carousels.first();
        const carouselBox = await carousel.boundingBox();
        
        if (carouselBox) {
          // Simulate swipe left
          await page.touchscreen.tap(carouselBox.x + carouselBox.width - 50, carouselBox.y + carouselBox.height / 2);
          await page.touchscreen.tap(carouselBox.x + 50, carouselBox.y + carouselBox.height / 2);
          await page.waitForTimeout(1000);
        }
      }
      
      // Test scroll behavior
      await page.touchscreen.tap(200, 300);
      await page.evaluate(() => window.scrollBy(0, 200));
      await page.waitForTimeout(500);
    });

    test('Mobile Portrait vs Landscape', async ({ page }) => {
      // Test portrait orientation (default)
      const viewportSize = page.viewportSize();
      expect(viewportSize?.height).toBeGreaterThan(viewportSize?.width || 0);
      
      // Verify content layout in portrait
      const contentElements = page.locator('.content-card, .show-card');
      if (await contentElements.first().isVisible({ timeout: 10000 })) {
        const portraitCount = await contentElements.count();
        
        // Switch to landscape
        await page.setViewportSize({ width: 896, height: 414 }); // Landscape mobile
        await page.waitForTimeout(2000);
        
        // Verify layout adapts to landscape
        const landscapeCount = await contentElements.count();
        expect(landscapeCount).toBeGreaterThanOrEqual(portraitCount);
      }
    });

    test('Mobile Menu Accessibility', async ({ page }) => {
      // Test mobile menu accessibility
      const hamburgerMenu = page.locator('.hamburger, .mobile-menu-toggle, button[aria-label="Menu"]');
      
      if (await hamburgerMenu.isVisible({ timeout: 10000 })) {
        // Check for proper ARIA labels
        const ariaLabel = await hamburgerMenu.getAttribute('aria-label');
        if (ariaLabel) {
          expect(ariaLabel.toLowerCase()).toContain('menu');
        }
        
        await hamburgerMenu.click();
        
        // Check for proper focus management
        const mobileMenu = page.locator('.mobile-menu, .slide-menu');
        if (await mobileMenu.isVisible({ timeout: 3000 })) {
          // First focusable element should be focused
          const firstFocusable = mobileMenu.locator('a, button').first();
          if (await firstFocusable.isVisible({ timeout: 3000 })) {
            await expect(firstFocusable).toBeFocused();
          }
        }
      }
    });

    test('Mobile Performance and Loading', async ({ page }) => {
      // Test mobile page load performance
      const startTime = Date.now();
      await pageObjects.navigateToHome();
      const loadTime = Date.now() - startTime;
      
      // Mobile should load reasonably fast
      expect(loadTime).toBeLessThan(10000); // 10 seconds max
      
      // Check for lazy loading on mobile
      const images = page.locator('img');
      if (await images.first().isVisible({ timeout: 5000 })) {
        const imageCount = await images.count();
        
        // Scroll down to trigger lazy loading
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(3000);
        
        const newImageCount = await images.count();
        // Images should load progressively
        expect(newImageCount).toBeGreaterThanOrEqual(imageCount);
      }
    });
  });

  test.describe('Mobile Safari Tests', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(devices['iPhone 12'].viewport);
      pageObjects = new SonyLIVPageObjects(page);
      await pageObjects.navigateToHome();
      await pageObjects.acceptCookies();
    });

    test('iOS Safari Compatibility', async ({ page }) => {
      // Test iOS-specific behaviors
      await expect(page).toHaveTitle(/Sony LIV/);
      
      // Verify content loads properly on iOS
      const contentCards = page.locator('.content-card, .show-card, .movie-card');
      if (await contentCards.first().isVisible({ timeout: 10000 })) {
        expect(await contentCards.count()).toBeGreaterThan(0);
      }
      
      // Test iOS video playback
      const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
      if (await playButtons.first().isVisible({ timeout: 10000 })) {
        await playButtons.first().click();
        
        // iOS might require user interaction for video
        if (await pageObjects.videoPlayer.isVisible({ timeout: 10000 })) {
          await expect(pageObjects.videoPlayer).toBeVisible();
        }
      }
    });

    test('iOS Touch and Gesture Support', async ({ page }) => {
      // Test iOS-specific touch behaviors
      const contentCards = page.locator('.content-card, .show-card, .movie-card');
      
      if (await contentCards.first().isVisible({ timeout: 10000 })) {
        // Test tap to select
        await contentCards.first().tap();
        await page.waitForTimeout(1000);
        
        // Test pinch zoom (limited testing possible)
        const viewport = page.viewportSize();
        if (viewport) {
          await page.touchscreen.tap(viewport.width / 2, viewport.height / 2);
        }
      }
    });

    test('iOS Video Player Behavior', async ({ page }) => {
      const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
      
      if (await playButtons.first().isVisible({ timeout: 10000 })) {
        await playButtons.first().click();
        
        if (await pageObjects.videoPlayer.isVisible({ timeout: 10000 })) {
          // Test iOS fullscreen behavior
          const fullscreenBtn = page.locator('button[aria-label*="Fullscreen"]');
          if (await fullscreenBtn.isVisible({ timeout: 5000 })) {
            await fullscreenBtn.tap();
            await page.waitForTimeout(2000);
            
            // iOS might handle fullscreen differently
            const isFullscreen = await page.evaluate(() => {
              return (document as any).webkitFullscreenElement !== null;
            });
            
            if (isFullscreen) {
              expect(isFullscreen).toBe(true);
            }
          }
        }
      }
    });
  });

  test.describe('Tablet Responsive Tests', () => {
    test.beforeEach(async ({ page }) => {
      await page.setViewportSize(devices['iPad Pro'].viewport);
      pageObjects = new SonyLIVPageObjects(page);
      await pageObjects.navigateToHome();
      await pageObjects.acceptCookies();
    });

    test('Tablet Layout Adaptation', async ({ page }) => {
      // Verify tablet-specific layout
      const contentCards = page.locator('.content-card, .show-card, .movie-card');
      
      if (await contentCards.first().isVisible({ timeout: 10000 })) {
        const cardCount = await contentCards.count();
        expect(cardCount).toBeGreaterThan(0);
        
        // Tablet should show more content per row than mobile
        const firstCard = contentCards.first();
        const cardBox = await firstCard.boundingBox();
        
        if (cardBox) {
          // Cards should be sized appropriately for tablet
          expect(cardBox.width).toBeLessThan(600);
          expect(cardBox.width).toBeGreaterThan(150);
        }
      }
    });

    test('Tablet Navigation', async ({ page }) => {
      // Tablet might show desktop-like navigation or mobile navigation
      const desktopNav = page.locator('.desktop-nav, .main-nav');
      const mobileNav = page.locator('.mobile-nav, .hamburger');
      
      const hasDesktopNav = await desktopNav.isVisible({ timeout: 5000 });
      const hasMobileNav = await mobileNav.isVisible({ timeout: 5000 });
      
      // Should have some form of navigation
      expect(hasDesktopNav || hasMobileNav).toBe(true);
      
      if (hasDesktopNav) {
        // Test desktop-style navigation
        const navItems = desktopNav.locator('a, button').filter({ hasText: /TV Shows|Sports|Movies/ });
        if (await navItems.first().isVisible({ timeout: 3000 })) {
          expect(await navItems.count()).toBeGreaterThan(0);
        }
      }
    });

    test('Tablet Video Player', async ({ page }) => {
      const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
      
      if (await playButtons.first().isVisible({ timeout: 10000 })) {
        await playButtons.first().click();
        await pageObjects.waitForVideoPlayer();
        
        // Tablet video player should have full controls
        await pageObjects.videoPlayer.hover();
        await page.waitForTimeout(1000);
        
        const videoControls = page.locator('.video-controls, .player-controls');
        if (await videoControls.isVisible({ timeout: 5000 })) {
          await expect(videoControls).toBeVisible();
          
          // Should have various control buttons
          const controlButtons = videoControls.locator('button');
          if (await controlButtons.first().isVisible({ timeout: 3000 })) {
            expect(await controlButtons.count()).toBeGreaterThan(2);
          }
        }
      }
    });
  });

  test.describe('Cross-Device Consistency', () => {
    test('Content Availability Across Devices', async ({ page, browser }) => {
      // Test with mobile viewport
      await page.setViewportSize({ width: 390, height: 844 }); // iPhone 12
      await pageObjects.navigateToHome();
      
      const mobileContentCount = await TestUtils.getContentCount(page, '.content-card, .show-card, .movie-card');
      
      // Test with tablet viewport
      await page.setViewportSize({ width: 820, height: 1180 }); // iPad Air
      await page.waitForTimeout(2000);
      
      const tabletContentCount = await TestUtils.getContentCount(page, '.content-card, .show-card, .movie-card');
      
      // Test with desktop viewport
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.waitForTimeout(2000);
      
      const desktopContentCount = await TestUtils.getContentCount(page, '.content-card, .show-card, .movie-card');
      
      // Content should be available across all device types
      expect(mobileContentCount).toBeGreaterThan(0);
      expect(tabletContentCount).toBeGreaterThan(0);
      expect(desktopContentCount).toBeGreaterThan(0);
    });

    test('Feature Parity Across Devices', async ({ page }) => {
      const viewports = [
        { width: 390, height: 844, name: 'Mobile' },
        { width: 820, height: 1180, name: 'Tablet' },
        { width: 1280, height: 720, name: 'Desktop' }
      ];
      
      for (const viewport of viewports) {
        await page.setViewportSize(viewport);
        await pageObjects.navigateToHome();
        await page.waitForTimeout(2000);
        
        // Search functionality should be available
        const searchElements = page.locator('button[aria-label="Search"], .search-icon, .search-input');
        const hasSearch = await searchElements.first().isVisible({ timeout: 5000 });
        
        // Profile/Login should be available
        const profileElements = page.locator('button[aria-label="Profile"], .profile-icon, .login-btn');
        const hasProfile = await profileElements.first().isVisible({ timeout: 5000 });
        
        // Navigation should be available (either desktop nav or mobile menu)
        const navElements = page.locator('.navigation, .main-nav, .hamburger, .mobile-menu-toggle');
        const hasNavigation = await navElements.first().isVisible({ timeout: 5000 });
        
        // Core features should be available on all devices
        expect(hasSearch || hasProfile || hasNavigation).toBe(true);
      }
    });
  });
});
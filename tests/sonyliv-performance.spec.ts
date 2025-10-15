import { test, expect } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils } from './utils/page-objects';

test.describe('SonyLIV Performance & Speed Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.beforeEach(async ({ page }) => {
    pageObjects = new SonyLIVPageObjects(page);
  });

  test('SonyLIV Homepage Load Performance is Acceptable', async ({ page }) => {
    const startTime = Date.now();
    
    // Navigate to homepage and measure load time
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    const loadTime = Date.now() - startTime;
    
    // Homepage should load within reasonable time
    expect(loadTime).toBeLessThan(10000); // 10 seconds max
    console.log(`Homepage load time: ${loadTime}ms`);
    
    // Check for Core Web Vitals
    const vitals = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const vitals: any = {};
          
          entries.forEach((entry) => {
            if (entry.entryType === 'largest-contentful-paint') {
              vitals.lcp = entry.startTime;
            }
            if (entry.entryType === 'first-input') {
              vitals.fid = (entry as any).processingStart - entry.startTime;
            }
            if (entry.entryType === 'layout-shift') {
              vitals.cls = (vitals.cls || 0) + (entry as any).value;
            }
          });
          
          resolve(vitals);
        }).observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
        
        // Fallback timeout
        setTimeout(() => resolve({}), 5000);
      });
    });
    
    console.log('Web Vitals:', vitals);
  });

  test('Navigation Performance', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    // Test navigation performance across different sections
    const categories = ['TV Shows', 'Sports', 'Originals', 'Movies', 'Premium'];
    
    for (const category of categories) {
      const startTime = Date.now();
      
      await pageObjects.clickNavigation(category);
      await page.waitForLoadState('networkidle');
      
      const navigationTime = Date.now() - startTime;
      expect(navigationTime).toBeLessThan(8000); // 8 seconds max for navigation
      
      console.log(`${category} navigation time: ${navigationTime}ms`);
      
      // Go back to home for next test
      await pageObjects.navigateToHome();
    }
  });

  test('Search Performance', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    const searchTerms = ['Scam 1992', 'KBC', 'Cricket'];
    
    for (const searchTerm of searchTerms) {
      const startTime = Date.now();
      
      await pageObjects.searchForContent(searchTerm);
      
      const searchTime = Date.now() - startTime;
      expect(searchTime).toBeLessThan(6000); // 6 seconds max for search
      
      console.log(`Search for "${searchTerm}" time: ${searchTime}ms`);
      
      // Verify search results loaded
      const searchResults = page.locator('.search-result, .content-card');
      if (await searchResults.first().isVisible({ timeout: 5000 })) {
        expect(await searchResults.count()).toBeGreaterThan(0);
      }
      
      await pageObjects.navigateToHome();
    }
  });

  test('Image Loading Performance', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    // Monitor image loading
    const imageLoadTimes: number[] = [];
    
    page.on('response', (response) => {
      if (response.url().includes('.jpg') || response.url().includes('.png') || response.url().includes('.webp')) {
        // For Playwright, we'll measure response time differently
        const startTime = Date.now();
        response.finished().then(() => {
          imageLoadTimes.push(Date.now() - startTime);
        }).catch(() => {
          // Ignore errors
        });
      }
    });
    
    // Scroll to load more images
    await TestUtils.scrollAndWait(page);
    await TestUtils.scrollAndWait(page);
    await TestUtils.scrollAndWait(page);
    
    await page.waitForTimeout(3000);
    
    // Check image loading performance
    if (imageLoadTimes.length > 0) {
      const avgImageLoadTime = imageLoadTimes.reduce((a, b) => a + b, 0) / imageLoadTimes.length;
      expect(avgImageLoadTime).toBeLessThan(3000); // 3 seconds average
      
      console.log(`Average image load time: ${avgImageLoadTime}ms`);
      console.log(`Total images loaded: ${imageLoadTimes.length}`);
    }
  });

  test('Video Player Performance', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    const playButtons = page.locator('button:has-text("Play"), button:has-text("Play Now")');
    
    if (await playButtons.first().isVisible({ timeout: 10000 })) {
      const startTime = Date.now();
      
      await playButtons.first().click();
      await pageObjects.waitForVideoPlayer();
      
      const videoLoadTime = Date.now() - startTime;
      expect(videoLoadTime).toBeLessThan(15000); // 15 seconds max for video to start
      
      console.log(`Video player load time: ${videoLoadTime}ms`);
      
      // Test video buffer health
      const bufferHealth = await pageObjects.videoPlayer.evaluate((video: HTMLVideoElement) => {
        if (video.buffered.length > 0) {
          return {
            bufferedEnd: video.buffered.end(video.buffered.length - 1),
            currentTime: video.currentTime,
            duration: video.duration
          };
        }
        return null;
      });
      
      if (bufferHealth) {
        console.log('Video buffer health:', bufferHealth);
        expect(bufferHealth.bufferedEnd).toBeGreaterThan(bufferHealth.currentTime);
      }
    }
  });

  test('Memory Usage Monitoring', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    // Get initial memory usage
    const initialMemory = await page.evaluate(() => {
      return (performance as any).memory ? {
        usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
        totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
        jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit
      } : null;
    });
    
    if (initialMemory) {
      console.log('Initial memory usage:', initialMemory);
      
      // Browse through different sections
      const categories = ['TV Shows', 'Sports', 'Movies'];
      for (const category of categories) {
        await pageObjects.clickNavigation(category);
        await TestUtils.waitForPageLoad(page);
        await pageObjects.navigateToHome();
      }
      
      // Get final memory usage
      const finalMemory = await page.evaluate(() => {
        return (performance as any).memory ? {
          usedJSHeapSize: (performance as any).memory.usedJSHeapSize,
          totalJSHeapSize: (performance as any).memory.totalJSHeapSize,
          jsHeapSizeLimit: (performance as any).memory.jsHeapSizeLimit
        } : null;
      });
      
      if (finalMemory) {
        console.log('Final memory usage:', finalMemory);
        
        const memoryIncrease = finalMemory.usedJSHeapSize - initialMemory.usedJSHeapSize;
        console.log(`Memory increase: ${memoryIncrease} bytes`);
        
        // Memory shouldn't increase dramatically
        expect(memoryIncrease).toBeLessThan(50 * 1024 * 1024); // 50MB increase max
      }
    }
  });

  test('Network Performance', async ({ page }) => {
    const requestTimes: number[] = [];
    const requestSizes: number[] = [];
    
    // Monitor network requests
    page.on('response', (response) => {
      const startTime = Date.now();
      response.finished().then(() => {
        requestTimes.push(Date.now() - startTime);
      }).catch(() => {
        // Ignore errors for monitoring
      });
      
      response.body().then((body) => {
        requestSizes.push(body.length);
      }).catch(() => {
        // Ignore errors for monitoring
      });
    });
    
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    // Wait for network activity to settle
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
    
    if (requestTimes.length > 0) {
      const avgRequestTime = requestTimes.reduce((a, b) => a + b, 0) / requestTimes.length;
      const totalRequestSize = requestSizes.reduce((a, b) => a + b, 0);
      
      console.log(`Average request time: ${avgRequestTime}ms`);
      console.log(`Total requests: ${requestTimes.length}`);
      console.log(`Total data transferred: ${(totalRequestSize / 1024 / 1024).toFixed(2)} MB`);
      
      expect(avgRequestTime).toBeLessThan(5000); // 5 seconds average
      expect(totalRequestSize).toBeLessThan(50 * 1024 * 1024); // 50MB total
    }
  });

  test('Scroll Performance', async ({ page }) => {
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    
    // Measure scroll performance
    const scrollStartTime = Date.now();
    
    // Perform multiple scrolls
    for (let i = 0; i < 5; i++) {
      await page.evaluate(() => {
        window.scrollBy(0, window.innerHeight);
      });
      await page.waitForTimeout(500);
    }
    
    const scrollTime = Date.now() - scrollStartTime;
    console.log(`Total scroll time for 5 scrolls: ${scrollTime}ms`);
    
    // Scroll should be smooth and responsive
    expect(scrollTime).toBeLessThan(10000); // 10 seconds max for 5 scrolls
    
    // Check for scroll-triggered content loading
    const contentAfterScroll = await TestUtils.getContentCount(page, '.content-card, .show-card, .movie-card');
    expect(contentAfterScroll).toBeGreaterThan(0);
  });

  test('Resource Loading Efficiency', async ({ page }) => {
    const resourceTypes: Record<string, number> = {
      'document': 0,
      'stylesheet': 0,
      'script': 0,
      'image': 0,
      'font': 0,
      'xhr': 0,
      'fetch': 0
    };
    
    page.on('request', (request) => {
      const resourceType = request.resourceType();
      if (resourceTypes.hasOwnProperty(resourceType)) {
        resourceTypes[resourceType]++;
      }
    });
    
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    await page.waitForLoadState('networkidle');
    
    console.log('Resource breakdown:', resourceTypes);
    
    // Verify reasonable resource usage
    expect(resourceTypes.script).toBeLessThan(50); // Shouldn't load too many scripts
    expect(resourceTypes.stylesheet).toBeLessThan(20); // Reasonable CSS files
    expect(resourceTypes.image).toBeGreaterThan(5); // Should have some images
  });

  test('Responsive Performance', async ({ page }) => {
    const viewports = [
      { width: 390, height: 844, name: 'Mobile' },
      { width: 768, height: 1024, name: 'Tablet' },
      { width: 1280, height: 720, name: 'Desktop' }
    ];
    
    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      
      const startTime = Date.now();
      await pageObjects.navigateToHome();
      await pageObjects.acceptCookies();
      await page.waitForLoadState('networkidle');
      
      const loadTime = Date.now() - startTime;
      console.log(`${viewport.name} (${viewport.width}x${viewport.height}) load time: ${loadTime}ms`);
      
      // Performance should be consistent across viewports
      expect(loadTime).toBeLessThan(12000); // 12 seconds max
      
      // Verify content is still accessible
      const contentVisible = await page.locator('.content-card, .show-card, .movie-card').first().isVisible({ timeout: 5000 });
      expect(contentVisible).toBe(true);
    }
  });

  test('Third-party Script Performance', async ({ page }) => {
    const thirdPartyDomains = new Set<string>();
    const thirdPartyRequests: { domain: string; time: number }[] = [];
    
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (!url.hostname.includes('sonyliv.com')) {
        thirdPartyDomains.add(url.hostname);
        
        const startTime = Date.now();
        request.response().then(() => {
          thirdPartyRequests.push({
            domain: url.hostname,
            time: Date.now() - startTime
          });
        }).catch(() => {
          // Ignore errors
        });
      }
    });
    
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
    await page.waitForLoadState('networkidle');
    
    console.log('Third-party domains:', Array.from(thirdPartyDomains));
    console.log('Third-party requests:', thirdPartyRequests.length);
    
    if (thirdPartyRequests.length > 0) {
      const avgThirdPartyTime = thirdPartyRequests.reduce((a, b) => a + b.time, 0) / thirdPartyRequests.length;
      console.log(`Average third-party request time: ${avgThirdPartyTime}ms`);
      
      // Third-party requests shouldn't significantly impact performance
      expect(avgThirdPartyTime).toBeLessThan(5000);
    }
    
    // Shouldn't have too many third-party domains
    expect(thirdPartyDomains.size).toBeLessThan(20);
  });
});
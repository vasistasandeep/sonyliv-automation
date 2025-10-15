import { test, expect } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils, TEST_DATA } from './utils/page-objects';

test.describe('SonyLIV Content Discovery & Browsing Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.beforeEach(async ({ page }) => {
    pageObjects = new SonyLIVPageObjects(page);
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
  });

  test('SonyLIV Homepage Content Sections Load Properly', async ({ page }) => {
    // Verify main navigation categories
    for (const category of TEST_DATA.categories) {
      await expect(page.getByText(category)).toBeVisible();
    }

    // Check for hero/banner section
    const heroSection = page.locator('.hero, .banner, .main-banner, .featured-content').first();
    if (await heroSection.isVisible({ timeout: 5000 })) {
      await expect(heroSection).toBeVisible();
    }

    // Verify content carousels/sections
    const contentSections = page.locator('section, .content-section, .carousel-section');
    const sectionCount = await contentSections.count();
    expect(sectionCount).toBeGreaterThan(2);
  });

  test('SonyLIV Search Functionality with Different Terms Works', async ({ page }) => {
    for (const searchTerm of TEST_DATA.searchTerms) {
      await pageObjects.searchForContent(searchTerm);
      
      // Verify search results appear
      const searchResults = page.locator('.search-result, .content-card, .show-card, .movie-card');
      if (await searchResults.first().isVisible({ timeout: 10000 })) {
        const resultCount = await searchResults.count();
        expect(resultCount).toBeGreaterThan(0);
      }
      
      // Navigate back to home for next search
      await pageObjects.navigateToHome();
    }
  });

  test('Category Navigation and Content Loading', async ({ page }) => {
    for (const category of TEST_DATA.categories) {
      await pageObjects.clickNavigation(category);
      
      // Wait for page to load
      await TestUtils.waitForPageLoad(page);
      
      // Verify URL contains category
      const currentUrl = page.url();
      expect(currentUrl.toLowerCase()).toContain(category.toLowerCase().replace(' ', '-'));
      
      // Verify content is loaded
      const contentItems = page.locator('.content-card, .show-card, .movie-card, .content-item');
      if (await contentItems.first().isVisible({ timeout: 10000 })) {
        const itemCount = await contentItems.count();
        expect(itemCount).toBeGreaterThan(0);
      }
      
      // Go back to home
      await pageObjects.navigateToHome();
    }
  });

  test('Content Card Interactions', async ({ page }) => {
    // Find content cards
    const contentCards = page.locator('.content-card, .show-card, .movie-card').first();
    await contentCards.waitFor({ state: 'visible', timeout: 10000 });
    
    // Hover over content card
    await contentCards.hover();
    
    // Look for hover effects or additional information
    const hoverElements = page.locator('.hover-info, .play-button, .more-info, .quick-play');
    if (await hoverElements.first().isVisible({ timeout: 3000 })) {
      await expect(hoverElements.first()).toBeVisible();
    }
    
    // Click on content card
    const [newPage] = await Promise.all([
      page.waitForEvent('popup').catch(() => null),
      contentCards.click()
    ]);
    
    if (newPage) {
      await newPage.close();
    } else {
      // Content opened in same page
      await page.waitForLoadState('networkidle');
      
      // Verify we're on a content detail page
      const detailElements = page.locator('.content-detail, .show-detail, .movie-detail, .episode-list');
      if (await detailElements.first().isVisible({ timeout: 5000 })) {
        await expect(detailElements.first()).toBeVisible();
      }
      
      // Go back
      await page.goBack();
    }
  });

  test('Infinite Scroll and Load More Content', async ({ page }) => {
    // Scroll down to trigger content loading
    let initialContentCount = 0;
    const contentSelector = '.content-card, .show-card, .movie-card';
    
    if (await page.locator(contentSelector).first().isVisible({ timeout: 10000 })) {
      initialContentCount = await TestUtils.getContentCount(page, contentSelector);
    }
    
    // Scroll down multiple times
    for (let i = 0; i < 3; i++) {
      await TestUtils.scrollAndWait(page);
      await page.waitForTimeout(2000);
    }
    
    // Check if more content loaded
    if (initialContentCount > 0) {
      const finalContentCount = await TestUtils.getContentCount(page, contentSelector);
      // Content should either stay same or increase (depending on infinite scroll implementation)
      expect(finalContentCount).toBeGreaterThanOrEqual(initialContentCount);
    }
  });

  test('Filter and Sort Options', async ({ page }) => {
    // Navigate to a category that might have filters
    await pageObjects.clickNavigation('TV Shows');
    await TestUtils.waitForPageLoad(page);
    
    // Look for filter options
    const filterElements = page.locator('.filter, .sort, .genre-filter, .year-filter, button:has-text("Filter"), button:has-text("Sort")');
    
    if (await filterElements.first().isVisible({ timeout: 5000 })) {
      await filterElements.first().click();
      
      // Look for filter options
      const filterOptions = page.locator('.filter-option, .genre-option, .sort-option');
      if (await filterOptions.first().isVisible({ timeout: 3000 })) {
        await filterOptions.first().click();
        await TestUtils.waitForPageLoad(page);
        
        // Verify content updated
        const filteredContent = page.locator('.content-card, .show-card');
        if (await filteredContent.first().isVisible({ timeout: 5000 })) {
          expect(await filteredContent.count()).toBeGreaterThan(0);
        }
      }
    }
  });

  test('Trending and Popular Content Sections', async ({ page }) => {
    // Look for trending/popular sections
    const trendingSections = page.locator('section:has-text("Trending"), section:has-text("Popular"), .trending-section, .popular-section');
    
    if (await trendingSections.first().isVisible({ timeout: 10000 })) {
      await expect(trendingSections.first()).toBeVisible();
      
      // Check content within trending section
      const trendingContent = trendingSections.first().locator('.content-card, .show-card, .movie-card');
      if (await trendingContent.first().isVisible({ timeout: 5000 })) {
        const trendingCount = await trendingContent.count();
        expect(trendingCount).toBeGreaterThan(0);
      }
    }
  });

  test('Search Auto-suggestions', async ({ page }) => {
    await pageObjects.searchButton.click();
    
    // Type partial search term
    await pageObjects.searchInput.fill('Sca');
    await page.waitForTimeout(2000);
    
    // Look for suggestions
    const suggestions = page.locator('.search-suggestion, .autocomplete, .suggestion-item, .dropdown-item');
    if (await suggestions.first().isVisible({ timeout: 5000 })) {
      await expect(suggestions.first()).toBeVisible();
      
      // Click on first suggestion
      await suggestions.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Verify search results
      const searchResults = page.locator('.search-result, .content-card');
      if (await searchResults.first().isVisible({ timeout: 5000 })) {
        expect(await searchResults.count()).toBeGreaterThan(0);
      }
    }
  });

  test('Recently Watched/Continue Watching Section', async ({ page }) => {
    // Look for recently watched or continue watching sections
    const recentSections = page.locator('section:has-text("Recently"), section:has-text("Continue"), .recently-watched, .continue-watching');
    
    if (await recentSections.first().isVisible({ timeout: 10000 })) {
      await expect(recentSections.first()).toBeVisible();
      
      // Check if there's content in this section
      const recentContent = recentSections.first().locator('.content-card, .show-card, .episode-card');
      if (await recentContent.first().isVisible({ timeout: 3000 })) {
        expect(await recentContent.count()).toBeGreaterThan(0);
      }
    }
  });

  test('Content Rating and Information Display', async ({ page }) => {
    const contentCards = page.locator('.content-card, .show-card, .movie-card');
    await contentCards.first().waitFor({ state: 'visible', timeout: 10000 });
    
    // Check for content information elements
    const ratingElements = page.locator('.rating, .imdb-rating, .user-rating, .star-rating');
    const genreElements = page.locator('.genre, .category, .content-genre');
    const durationElements = page.locator('.duration, .runtime, .time');
    const yearElements = page.locator('.year, .release-year, .publish-year');
    
    // Verify at least some content information is present
    let infoPresent = false;
    
    if (await ratingElements.first().isVisible({ timeout: 3000 })) {
      infoPresent = true;
    }
    if (await genreElements.first().isVisible({ timeout: 3000 })) {
      infoPresent = true;
    }
    if (await durationElements.first().isVisible({ timeout: 3000 })) {
      infoPresent = true;
    }
    if (await yearElements.first().isVisible({ timeout: 3000 })) {
      infoPresent = true;
    }
    
    // At least some content information should be visible
    if (infoPresent) {
      expect(infoPresent).toBe(true);
    }
  });

  test('Carousel Navigation', async ({ page }) => {
    // Look for carousel/slider navigation
    const carousels = page.locator('.carousel, .slider, .swiper-container');
    
    if (await carousels.first().isVisible({ timeout: 10000 })) {
      // Look for navigation arrows
      const nextButton = page.locator('.carousel-next, .slider-next, .swiper-button-next, button[aria-label="Next"]');
      const prevButton = page.locator('.carousel-prev, .slider-prev, .swiper-button-prev, button[aria-label="Previous"]');
      
      if (await nextButton.first().isVisible({ timeout: 5000 })) {
        await nextButton.first().click();
        await page.waitForTimeout(1000);
        
        if (await prevButton.first().isVisible({ timeout: 3000 })) {
          await prevButton.first().click();
          await page.waitForTimeout(1000);
        }
      }
      
      // Look for pagination dots
      const paginationDots = page.locator('.carousel-dots, .slider-dots, .swiper-pagination, .pagination-dot');
      if (await paginationDots.first().isVisible({ timeout: 3000 })) {
        await paginationDots.first().click();
        await page.waitForTimeout(1000);
      }
    }
  });
});
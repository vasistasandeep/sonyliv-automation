import { test, expect } from '@playwright/test';

test.describe('SonyLIV Smoke Tests - Quick Validation', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to SonyLIV homepage
    await page.goto('https://www.sonyliv.com', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForTimeout(2000); // Wait for page to settle
  });

  test('SonyLIV Homepage Loads Successfully', async ({ page }) => {
    // Verify page title contains Sony LIV (with or without space)
    await expect(page).toHaveTitle(/Sony.*LIV/i);
    
    // Verify page URL
    expect(page.url()).toContain('sonyliv.com');
    
    console.log('✓ Homepage loaded successfully');
  });

  test('SonyLIV Logo is Visible', async ({ page }) => {
    // Try multiple logo selectors
    const logo = page.locator('img[alt*="SonyLIV"], img[alt*="Sony"], .logo, [class*="logo"]').first();
    
    await expect(logo).toBeVisible({ timeout: 10000 });
    
    console.log('✓ SonyLIV logo is visible');
  });

  test('Navigation Menu is Present', async ({ page }) => {
    // Check for navigation menu (exists but might be hidden/sticky)
    const nav = page.locator('nav, header, [role="navigation"]').first();
    
    // Just verify it exists in the DOM (not necessarily visible)
    await expect(nav).toBeAttached({ timeout: 10000 });
    
    console.log('✓ Navigation menu is present');
  });

  test('Search Functionality is Available', async ({ page }) => {
    // Look for search button or input
    const searchElement = page.locator('button[aria-label*="Search"], input[placeholder*="Search"], [class*="search"]').first();
    
    await expect(searchElement).toBeVisible({ timeout: 10000 });
    
    console.log('✓ Search functionality is available');
  });

  test('Content Cards are Displayed', async ({ page }) => {
    // Wait for content to load
    await page.waitForTimeout(3000);
    
    // Look for content cards/thumbnails
    const contentCards = page.locator('img[src*="sonyliv"], img[loading="lazy"], [class*="card"], [class*="thumbnail"]');
    
    // Verify at least one content card is visible
    await expect(contentCards.first()).toBeVisible({ timeout: 15000 });
    
    const count = await contentCards.count();
    expect(count).toBeGreaterThan(0);
    
    console.log(`✓ Found ${count} content cards`);
  });
});

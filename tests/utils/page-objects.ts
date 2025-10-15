import { Page, expect } from '@playwright/test';

export class SonyLIVPageObjects {
  constructor(public page: Page) {}

  // Navigation selectors
  get homeLink() { return this.page.locator('a[href="/"]'); }
  get tvShowsLink() { return this.page.getByText('TV Shows'); }
  get sportsLink() { return this.page.getByText('Sports'); }
  get originalsLink() { return this.page.getByText('Originals'); }
  get moviesLink() { return this.page.getByText('Movies'); }
  get premiumLink() { return this.page.getByText('Premium'); }

  // Search functionality
  get searchButton() { return this.page.locator('button[aria-label="Search"]'); }
  get searchInput() { return this.page.getByPlaceholder('Search'); }
  get searchResults() { return this.page.locator('.searchResults__searchResultsCategory'); }

  // User account
  get profileButton() { return this.page.locator('button[aria-label="Profile"]'); }
  get signInButton() { return this.page.locator('text=Sign In'); }
  get signUpButton() { return this.page.locator('text=Sign Up'); }
  get emailInput() { return this.page.locator('input[type="email"]'); }
  get passwordInput() { return this.page.locator('input[type="password"]'); }
  get loginSubmitButton() { return this.page.locator('button[type="submit"]'); }

  // Content elements
  get heroSection() { return this.page.locator('.hero-section, .banner-section'); }
  get playButton() { return this.page.locator('button:has-text("Play"), button:has-text("Play Now")'); }
  get videoPlayer() { return this.page.locator('video'); }
  get contentCards() { return this.page.locator('.content-card, .show-card, .movie-card'); }
  get trendingSection() { return this.page.locator('section:has-text("Trending")'); }

  // Video player controls
  get playPauseButton() { return this.page.locator('.video-controls .play-pause, button[aria-label="Play"], button[aria-label="Pause"]'); }
  get volumeButton() { return this.page.locator('.volume-control, button[aria-label="Mute"], button[aria-label="Unmute"]'); }
  get fullscreenButton() { return this.page.locator('.fullscreen-btn, button[aria-label="Fullscreen"]'); }
  get qualityButton() { return this.page.locator('.quality-selector, button:has-text("Quality")'); }

  // Footer elements
  get footerLinks() { return this.page.locator('footer a'); }
  get termsLink() { return this.page.getByRole('link', { name: 'Terms of Use' }); }
  get privacyLink() { return this.page.getByRole('link', { name: 'Privacy Policy' }); }
  get faqLink() { return this.page.getByRole('link', { name: 'FAQs' }); }
  get contactLink() { return this.page.getByRole('link', { name: 'Contact Us' }); }

  // Methods
  async navigateToHome() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
  }

  async searchForContent(searchTerm: string) {
    await this.searchButton.click();
    await this.searchInput.fill(searchTerm);
    await this.page.keyboard.press('Enter');
    await this.page.waitForLoadState('networkidle');
  }

  async clickNavigation(category: string) {
    await this.page.getByText(category).click();
    await this.page.waitForLoadState('networkidle');
  }

  async waitForVideoPlayer() {
    await this.videoPlayer.waitFor({ state: 'visible', timeout: 15000 });
  }

  async scrollToBottom() {
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });
    await this.page.waitForTimeout(2000);
  }

  async acceptCookies() {
    try {
      const cookieButton = this.page.locator('button:has-text("Accept"), button:has-text("I Accept"), button:has-text("OK")');
      if (await cookieButton.isVisible({ timeout: 5000 })) {
        await cookieButton.click();
      }
    } catch (error) {
      // Cookie banner not present, continue
    }
  }
}

export class TestUtils {
  static async waitForPageLoad(page: Page) {
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
  }

  static async takeScreenshot(page: Page, name: string) {
    await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
  }

  static async getContentCount(page: Page, selector: string): Promise<number> {
    await page.waitForSelector(selector, { timeout: 10000 });
    return await page.locator(selector).count();
  }

  static async scrollAndWait(page: Page, direction: 'up' | 'down' = 'down') {
    if (direction === 'down') {
      await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    } else {
      await page.evaluate(() => window.scrollBy(0, -window.innerHeight));
    }
    await page.waitForTimeout(1000);
  }

  static generateRandomEmail(): string {
    const randomString = Math.random().toString(36).substring(2, 15);
    return `test.${randomString}@example.com`;
  }

  static generateRandomPassword(): string {
    return Math.random().toString(36).substring(2, 15) + 'A1!';
  }
}

export const SONYLIV_URLS = {
  home: '/',
  tvShows: '/tv-shows',
  sports: '/sports',
  originals: '/originals',
  movies: '/movies',
  premium: '/premium',
  login: '/signin',
  signup: '/signup'
};

export const TEST_DATA = {
  searchTerms: ['Scam 1992', 'KBC', 'Cricket', 'Shark Tank', 'The Kapil Sharma Show'],
  categories: ['TV Shows', 'Sports', 'Originals', 'Movies', 'Premium'],
  validEmails: ['test@example.com', 'user@test.com'],
  invalidEmails: ['invalid-email', 'test@', '@example.com'],
  passwords: ['TestPass123!', 'SecurePassword456#']
};
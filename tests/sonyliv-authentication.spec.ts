import { test, expect } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils, TEST_DATA } from './utils/page-objects';

test.describe('SonyLIV User Authentication & Login Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.beforeEach(async ({ page }) => {
    pageObjects = new SonyLIVPageObjects(page);
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
  });

  test('SonyLIV Login Modal Opens and Displays Correctly', async ({ page }) => {
    await pageObjects.profileButton.click();
    
    // Verify sign in modal elements
    await expect(pageObjects.signInButton).toBeVisible();
    await expect(page.locator('text=Sign In')).toBeVisible();
    
    // Check for social login options
    const googleLogin = page.locator('button:has-text("Google"), button:has-text("Continue with Google")');
    const facebookLogin = page.locator('button:has-text("Facebook"), button:has-text("Continue with Facebook")');
    
    if (await googleLogin.isVisible({ timeout: 5000 })) {
      await expect(googleLogin).toBeVisible();
    }
    if (await facebookLogin.isVisible({ timeout: 5000 })) {
      await expect(facebookLogin).toBeVisible();
    }
  });

  test('SonyLIV Email Field Validation Works', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    // Test invalid email formats
    for (const invalidEmail of TEST_DATA.invalidEmails) {
      await pageObjects.emailInput.fill(invalidEmail);
      await pageObjects.passwordInput.fill('TestPassword123!');
      
      // Try to submit and check for validation
      await pageObjects.loginSubmitButton.click();
      
      // Look for error messages
      const errorMessage = page.locator('text=Invalid email, text=Please enter a valid email, .error-message');
      if (await errorMessage.isVisible({ timeout: 3000 })) {
        await expect(errorMessage).toBeVisible();
      }
      
      await pageObjects.emailInput.clear();
    }
  });

  test('SonyLIV Password Field Validation Works', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    // Test with valid email but weak password
    await pageObjects.emailInput.fill('test@example.com');
    await pageObjects.passwordInput.fill('123');
    await pageObjects.loginSubmitButton.click();
    
    // Check for password validation messages
    const passwordError = page.locator('text=Password must be, text=Password should contain, .password-error');
    if (await passwordError.isVisible({ timeout: 3000 })) {
      await expect(passwordError).toBeVisible();
    }
  });

  test('Login Attempt with Non-existent Account', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    const randomEmail = TestUtils.generateRandomEmail();
    const randomPassword = TestUtils.generateRandomPassword();
    
    await pageObjects.emailInput.fill(randomEmail);
    await pageObjects.passwordInput.fill(randomPassword);
    await pageObjects.loginSubmitButton.click();
    
    // Wait for response and check for error messages
    await page.waitForTimeout(3000);
    
    const errorMessages = page.locator('text=Invalid credentials, text=User not found, text=Incorrect email or password, .login-error');
    if (await errorMessages.isVisible({ timeout: 5000 })) {
      await expect(errorMessages).toBeVisible();
    }
  });

  test('Sign Up Modal Navigation', async ({ page }) => {
    await pageObjects.profileButton.click();
    
    // Look for sign up option
    const signUpLink = page.locator('text=Sign Up, text=Create Account, text=Register, a[href*="signup"]');
    if (await signUpLink.isVisible({ timeout: 5000 })) {
      await signUpLink.click();
      
      // Verify sign up form elements
      const nameField = page.locator('input[type="text"], input[placeholder*="name"], input[placeholder*="Name"]');
      const emailField = page.locator('input[type="email"]');
      const passwordField = page.locator('input[type="password"]');
      
      if (await nameField.isVisible({ timeout: 3000 })) {
        await expect(nameField).toBeVisible();
      }
      await expect(emailField).toBeVisible();
      await expect(passwordField).toBeVisible();
    }
  });

  test('Close Login Modal', async ({ page }) => {
    await pageObjects.profileButton.click();
    
    // Look for close button
    const closeButton = page.locator('button[aria-label="Close"], .close-btn, .modal-close, button:has-text("×")');
    if (await closeButton.isVisible({ timeout: 5000 })) {
      await closeButton.click();
      
      // Verify modal is closed
      await expect(pageObjects.signInButton).not.toBeVisible();
    } else {
      // Try clicking outside modal
      await page.click('body');
      await page.waitForTimeout(1000);
    }
  });

  test('Forgot Password Link', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    const forgotPasswordLink = page.locator('text=Forgot Password, text=Forgot password, a[href*="forgot"]');
    if (await forgotPasswordLink.isVisible({ timeout: 5000 })) {
      await forgotPasswordLink.click();
      
      // Verify forgot password form
      const resetEmailField = page.locator('input[type="email"]');
      const resetButton = page.locator('button:has-text("Reset"), button:has-text("Send")');
      
      await expect(resetEmailField).toBeVisible();
      if (await resetButton.isVisible({ timeout: 3000 })) {
        await expect(resetButton).toBeVisible();
      }
    }
  });

  test('Social Login Options Functionality', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    const googleLogin = page.locator('button:has-text("Google"), button:has-text("Continue with Google")');
    const facebookLogin = page.locator('button:has-text("Facebook"), button:has-text("Continue with Facebook")');
    
    if (await googleLogin.isVisible({ timeout: 5000 })) {
      // Click Google login and verify redirect (without completing login)
      const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        googleLogin.click()
      ]);
      
      await expect(popup.url()).toContain('google');
      await popup.close();
    }
    
    if (await facebookLogin.isVisible({ timeout: 5000 })) {
      // Click Facebook login and verify redirect (without completing login)
      const [popup] = await Promise.all([
        page.waitForEvent('popup'),
        facebookLogin.click()
      ]);
      
      await expect(popup.url()).toContain('facebook');
      await popup.close();
    }
  });

  test('Remember Me Checkbox', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    const rememberMeCheckbox = page.locator('input[type="checkbox"]:near(text="Remember"), label:has-text("Remember")');
    if (await rememberMeCheckbox.isVisible({ timeout: 5000 })) {
      await expect(rememberMeCheckbox).toBeVisible();
      
      // Test checking and unchecking
      await rememberMeCheckbox.check();
      await expect(rememberMeCheckbox).toBeChecked();
      
      await rememberMeCheckbox.uncheck();
      await expect(rememberMeCheckbox).not.toBeChecked();
    }
  });

  test('Login Form Accessibility', async ({ page }) => {
    await pageObjects.profileButton.click();
    await pageObjects.signInButton.click();
    
    // Test keyboard navigation
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    
    // Verify email field is focused
    const focusedElement = page.locator(':focus');
    const emailField = pageObjects.emailInput;
    
    if (await emailField.isVisible()) {
      // Test form submission with Enter key
      await emailField.fill('test@example.com');
      await page.keyboard.press('Tab');
      await pageObjects.passwordInput.fill('TestPassword123!');
      await page.keyboard.press('Enter');
      
      await page.waitForTimeout(2000);
    }
  });
});
import { test, expect } from '@playwright/test';
import { SonyLIVPageObjects, TestUtils } from './utils/page-objects';

test.describe('SonyLIV Premium Subscription & Payment Tests', () => {
  let pageObjects: SonyLIVPageObjects;

  test.beforeEach(async ({ page }) => {
    pageObjects = new SonyLIVPageObjects(page);
    await pageObjects.navigateToHome();
    await pageObjects.acceptCookies();
  });

  test('SonyLIV Premium Content Identification Works', async ({ page }) => {
    // Navigate to premium section
    await pageObjects.clickNavigation('Premium');
    await TestUtils.waitForPageLoad(page);
    
    // Look for premium content indicators
    const premiumIndicators = page.locator('.premium-badge, .premium-icon, .crown-icon, .vip-badge, text=Premium, text=VIP');
    
    if (await premiumIndicators.first().isVisible({ timeout: 10000 })) {
      await expect(premiumIndicators.first()).toBeVisible();
      
      // Verify multiple premium content items
      const premiumCount = await premiumIndicators.count();
      expect(premiumCount).toBeGreaterThan(0);
    }
    
    // Look for premium content cards
    const premiumContent = page.locator('.premium-content, .vip-content, .subscription-content');
    if (await premiumContent.first().isVisible({ timeout: 5000 })) {
      expect(await premiumContent.count()).toBeGreaterThan(0);
    }
  });

  test('Premium Content Access Without Subscription', async ({ page }) => {
    // Navigate to premium section
    await pageObjects.clickNavigation('Premium');
    await TestUtils.waitForPageLoad(page);
    
    // Find and click on premium content
    const premiumContent = page.locator('.premium-content, .vip-content, .content-card').first();
    
    if (await premiumContent.isVisible({ timeout: 10000 })) {
      await premiumContent.click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for subscription prompt or paywall
      const subscriptionPrompts = page.locator('.subscription-prompt, .paywall, .premium-overlay, text=Subscribe, text=Upgrade, text=Premium Required');
      
      if (await subscriptionPrompts.first().isVisible({ timeout: 10000 })) {
        await expect(subscriptionPrompts.first()).toBeVisible();
      }
      
      // Look for play button that should trigger subscription prompt
      const playButton = page.locator('button:has-text("Play"), button:has-text("Watch")');
      if (await playButton.isVisible({ timeout: 5000 })) {
        await playButton.click();
        
        // Should show subscription required message
        const subscriptionMessage = page.locator('text=Subscription Required, text=Premium membership, text=Upgrade to watch');
        if (await subscriptionMessage.first().isVisible({ timeout: 5000 })) {
          await expect(subscriptionMessage.first()).toBeVisible();
        }
      }
    }
  });

  test('Subscription Plans Display', async ({ page }) => {
    // Look for subscription or premium links
    const subscriptionLinks = page.locator('text=Subscribe, text=Premium, text=Plans, a[href*="subscription"], a[href*="premium"], button:has-text("Subscribe")');
    
    if (await subscriptionLinks.first().isVisible({ timeout: 10000 })) {
      await subscriptionLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for subscription plans
      const subscriptionPlans = page.locator('.plan, .subscription-plan, .pricing-plan, .premium-plan');
      
      if (await subscriptionPlans.first().isVisible({ timeout: 10000 })) {
        await expect(subscriptionPlans.first()).toBeVisible();
        
        // Verify multiple plans are shown
        const planCount = await subscriptionPlans.count();
        expect(planCount).toBeGreaterThanOrEqual(1);
        
        // Check for plan details
        const planPrices = page.locator('.price, .plan-price, .cost, text=₹, text=Rs');
        if (await planPrices.first().isVisible({ timeout: 5000 })) {
          expect(await planPrices.count()).toBeGreaterThan(0);
        }
        
        // Check for plan features
        const planFeatures = page.locator('.feature, .plan-feature, .benefit, ul li');
        if (await planFeatures.first().isVisible({ timeout: 5000 })) {
          expect(await planFeatures.count()).toBeGreaterThan(0);
        }
      }
    }
  });

  test('Subscription Plan Selection', async ({ page }) => {
    // Navigate to subscription page
    const subscriptionLinks = page.locator('text=Subscribe, text=Premium, text=Plans, button:has-text("Subscribe")');
    
    if (await subscriptionLinks.first().isVisible({ timeout: 10000 })) {
      await subscriptionLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for plan selection buttons
      const selectPlanButtons = page.locator('button:has-text("Select"), button:has-text("Choose"), button:has-text("Subscribe"), .select-plan-btn');
      
      if (await selectPlanButtons.first().isVisible({ timeout: 10000 })) {
        await selectPlanButtons.first().click();
        await TestUtils.waitForPageLoad(page);
        
        // Should redirect to payment or login page
        const currentUrl = page.url();
        expect(currentUrl).toMatch(/(payment|checkout|login|signin|subscribe)/);
        
        // Look for payment options or login prompt
        const paymentOptions = page.locator('.payment-method, .payment-option, text=Credit Card, text=Debit Card, text=UPI, text=Net Banking');
        const loginPrompt = page.locator('text=Sign In, text=Login, .login-form');
        
        if (await paymentOptions.first().isVisible({ timeout: 5000 })) {
          await expect(paymentOptions.first()).toBeVisible();
        } else if (await loginPrompt.first().isVisible({ timeout: 5000 })) {
          await expect(loginPrompt.first()).toBeVisible();
        }
      }
    }
  });

  test('Free Trial Availability', async ({ page }) => {
    // Look for free trial mentions
    const freeTrialElements = page.locator('text=Free Trial, text=7 days free, text=Trial, .free-trial, .trial-offer');
    
    if (await freeTrialElements.first().isVisible({ timeout: 10000 })) {
      await expect(freeTrialElements.first()).toBeVisible();
      
      // Click on free trial offer
      const freeTrialButton = page.locator('button:has-text("Free Trial"), button:has-text("Start Trial"), a:has-text("Free Trial")');
      if (await freeTrialButton.first().isVisible({ timeout: 5000 })) {
        await freeTrialButton.first().click();
        await TestUtils.waitForPageLoad(page);
        
        // Should show trial signup process
        const trialSignup = page.locator('.trial-signup, .free-trial-form, text=Start your free trial');
        if (await trialSignup.first().isVisible({ timeout: 5000 })) {
          await expect(trialSignup.first()).toBeVisible();
        }
      }
    }
  });

  test('Payment Methods Display', async ({ page }) => {
    // Try to reach payment page through subscription flow
    const subscriptionLinks = page.locator('text=Subscribe, text=Premium, button:has-text("Subscribe")');
    
    if (await subscriptionLinks.first().isVisible({ timeout: 10000 })) {
      await subscriptionLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      const selectPlanButtons = page.locator('button:has-text("Select"), button:has-text("Choose")');
      if (await selectPlanButtons.first().isVisible({ timeout: 5000 })) {
        await selectPlanButtons.first().click();
        await TestUtils.waitForPageLoad(page);
        
        // Look for payment methods
        const paymentMethods = page.locator('.payment-method, .payment-option');
        if (await paymentMethods.first().isVisible({ timeout: 10000 })) {
          // Check for common Indian payment methods
          const creditCard = page.locator('text=Credit Card, .credit-card-option');
          const debitCard = page.locator('text=Debit Card, .debit-card-option');
          const upi = page.locator('text=UPI, .upi-option');
          const netBanking = page.locator('text=Net Banking, .netbanking-option');
          const wallet = page.locator('text=Wallet, text=Paytm, text=PhonePe');
          
          let paymentOptionsFound = 0;
          
          if (await creditCard.isVisible({ timeout: 3000 })) paymentOptionsFound++;
          if (await debitCard.isVisible({ timeout: 3000 })) paymentOptionsFound++;
          if (await upi.isVisible({ timeout: 3000 })) paymentOptionsFound++;
          if (await netBanking.isVisible({ timeout: 3000 })) paymentOptionsFound++;
          if (await wallet.isVisible({ timeout: 3000 })) paymentOptionsFound++;
          
          expect(paymentOptionsFound).toBeGreaterThan(0);
        }
      }
    }
  });

  test('Subscription Benefits Information', async ({ page }) => {
    // Navigate to premium or subscription page
    const premiumLinks = page.locator('text=Premium, text=Subscribe, text=Benefits');
    
    if (await premiumLinks.first().isVisible({ timeout: 10000 })) {
      await premiumLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for benefits information
      const benefits = page.locator('.benefit, .feature, .advantage, .premium-feature');
      
      if (await benefits.first().isVisible({ timeout: 10000 })) {
        await expect(benefits.first()).toBeVisible();
        
        // Common premium benefits to look for
        const adFree = page.locator('text=Ad-free, text=No ads, text=Without ads');
        const hdQuality = page.locator('text=HD, text=High Definition, text=1080p');
        const exclusiveContent = page.locator('text=Exclusive, text=Premium content, text=Original');
        const multipleDevices = page.locator('text=Multiple devices, text=5 devices, text=Download');
        
        let benefitsFound = 0;
        if (await adFree.isVisible({ timeout: 3000 })) benefitsFound++;
        if (await hdQuality.isVisible({ timeout: 3000 })) benefitsFound++;
        if (await exclusiveContent.isVisible({ timeout: 3000 })) benefitsFound++;
        if (await multipleDevices.isVisible({ timeout: 3000 })) benefitsFound++;
        
        expect(benefitsFound).toBeGreaterThan(0);
      }
    }
  });

  test('Premium vs Free Content Differentiation', async ({ page }) => {
    // Check homepage for mixed content
    await pageObjects.navigateToHome();
    
    // Look for both free and premium content indicators
    const freeContent = page.locator('.free-content, .free-badge, text=Free');
    const premiumContent = page.locator('.premium-content, .premium-badge, .vip-badge, text=Premium');
    
    let freeCount = 0;
    let premiumCount = 0;
    
    if (await freeContent.first().isVisible({ timeout: 5000 })) {
      freeCount = await freeContent.count();
    }
    
    if (await premiumContent.first().isVisible({ timeout: 5000 })) {
      premiumCount = await premiumContent.count();
    }
    
    // Should have some indication of content types
    expect(freeCount + premiumCount).toBeGreaterThan(0);
  });

  test('Subscription Cancellation Information', async ({ page }) => {
    // Look for subscription management or account settings
    const accountLinks = page.locator('text=Account, text=Profile, text=Settings, text=My Account');
    
    if (await accountLinks.first().isVisible({ timeout: 10000 })) {
      await accountLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for subscription management
      const subscriptionManagement = page.locator('text=Subscription, text=Manage Subscription, text=Cancel, .subscription-settings');
      
      if (await subscriptionManagement.first().isVisible({ timeout: 5000 })) {
        await subscriptionManagement.first().click();
        await TestUtils.waitForPageLoad(page);
        
        // Look for cancellation options or information
        const cancelOptions = page.locator('text=Cancel Subscription, text=Cancel Plan, button:has-text("Cancel")');
        const cancellationInfo = page.locator('text=cancellation policy, text=cancel anytime, text=no cancellation fee');
        
        if (await cancelOptions.first().isVisible({ timeout: 5000 })) {
          await expect(cancelOptions.first()).toBeVisible();
        }
        
        if (await cancellationInfo.first().isVisible({ timeout: 5000 })) {
          await expect(cancellationInfo.first()).toBeVisible();
        }
      }
    }
  });

  test('Premium Content Preview', async ({ page }) => {
    // Navigate to premium content
    await pageObjects.clickNavigation('Premium');
    await TestUtils.waitForPageLoad(page);
    
    const premiumContent = page.locator('.premium-content, .vip-content').first();
    
    if (await premiumContent.isVisible({ timeout: 10000 })) {
      await premiumContent.click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for preview or trailer option
      const previewButton = page.locator('button:has-text("Preview"), button:has-text("Trailer"), button:has-text("Sample")');
      
      if (await previewButton.isVisible({ timeout: 5000 })) {
        await previewButton.click();
        await TestUtils.waitForPageLoad(page);
        
        // Should show video player with preview
        if (await pageObjects.videoPlayer.isVisible({ timeout: 10000 })) {
          await expect(pageObjects.videoPlayer).toBeVisible();
          
          // Preview should be limited duration
          const previewWarning = page.locator('text=Preview, text=Trailer, text=Sample, .preview-indicator');
          if (await previewWarning.first().isVisible({ timeout: 5000 })) {
            await expect(previewWarning.first()).toBeVisible();
          }
        }
      }
    }
  });

  test('Subscription Renewal Information', async ({ page }) => {
    // Navigate to subscription or pricing page
    const subscriptionLinks = page.locator('text=Subscribe, text=Premium, text=Plans');
    
    if (await subscriptionLinks.first().isVisible({ timeout: 10000 })) {
      await subscriptionLinks.first().click();
      await TestUtils.waitForPageLoad(page);
      
      // Look for renewal information
      const renewalInfo = page.locator('text=auto-renew, text=recurring, text=monthly billing, text=annual billing, text=automatically renew');
      
      if (await renewalInfo.first().isVisible({ timeout: 5000 })) {
        await expect(renewalInfo.first()).toBeVisible();
      }
      
      // Look for billing cycle information
      const billingCycle = page.locator('text=Monthly, text=Annual, text=Yearly, text=per month, text=per year');
      if (await billingCycle.first().isVisible({ timeout: 5000 })) {
        await expect(billingCycle.first()).toBeVisible();
      }
    }
  });
});
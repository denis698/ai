import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('Homepage Tests', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
    await page.waitForLoadState('domcontentloaded');
  });

  test('should display main content sections', async () => {
    // Verify page has loaded
    await expect(homePage.page.locator('body')).toBeVisible();

    // Check for any text content
    const bodyText = await homePage.page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    expect(bodyText!.length).toBeGreaterThan(100);
  });

  test('should have working navigation links', async () => {
    // Check that navigation elements are visible
    expect(await homePage.isContactUsVisible()).toBe(true);
    expect(await homePage.isLondonOfficeVisible()).toBe(true);
  });

  test('should display booking search functionality', async () => {
    // Verify booking search section is available
    expect(await homePage.isBookingSearchVisible()).toBe(true);
  });

  test('should navigate to plans page', async () => {
    // Click on "See all plans" and verify navigation
    await homePage.clickSeeAllPlans();
    await expect(homePage.page).toHaveURL(/checkout\/tariffs/);
  });

  test('should navigate to events page', async () => {
    // Click on "See all events" and verify navigation
    await homePage.clickSeeAllEvents();
    await expect(homePage.page).toHaveURL(/events/);
  });

  test('should load page within reasonable time', async ({ page }) => {
    const startTime = Date.now();
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    const loadTime = Date.now() - startTime;
    expect(loadTime).toBeLessThan(5000); // Should load within 5 seconds
  });

  test('should be responsive on different viewports', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await homePage.goto();
    expect(await homePage.isMainHeadingVisible()).toBe(true);

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await homePage.goto();
    expect(await homePage.isMainHeadingVisible()).toBe(true);

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });
    await homePage.goto();
    expect(await homePage.isMainHeadingVisible()).toBe(true);
  });
});
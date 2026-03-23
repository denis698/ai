import { test, expect } from '@playwright/test';

test('homepage loads and displays main content', async ({ page }) => {
  await page.goto('/');

  // Wait for page to load
  await page.waitForLoadState('networkidle');

  // Check if the page has some expected text
  await expect(page.locator('body')).toContainText('workspaces');

  // Check for any heading
  const headings = page.locator('h1, h2, h3, h4, h5, h6');
  await expect(headings.first()).toBeVisible();
});

test('navigation to plans page', async ({ page }) => {
  await page.goto('/');

  // Click on "See all plans" link (use first one)
  await page.getByRole('link', { name: 'See all plans' }).first().click();

  // Should navigate to checkout/tariffs
  await expect(page).toHaveURL(/checkout\/tariffs/);

  // Check if plans are displayed
  await expect(page.locator('text=PLAN 01 - Full-time Dedicated Desk')).toBeVisible();
});

test('booking search functionality', async ({ page }) => {
  await page.goto('/');

  // Check the booking search form elements
  await expect(page.locator('text=Book a meeting room')).toBeVisible();
  await expect(page.locator('text=Search')).toBeVisible();

  // Check if there's a select or input for "What would you like to do?"
  const select = page.locator('select').or(page.locator('input[name*="What"]'));
  if (await select.isVisible()) {
    // If present, it's a form
    await expect(page.locator('button').filter({ hasText: 'Search' })).toBeVisible();
  }
});

test('events page navigation', async ({ page }) => {
  await page.goto('/');

  // Click on "See all events" (use first one)
  await page.getByRole('link', { name: 'See all events' }).first().click();

  // Should navigate to events page
  await expect(page).toHaveURL(/events$/);

  // Check if events are listed
  await expect(page.locator('text=01 Event connected to a resource')).toBeVisible();
});

test('locations and booking links', async ({ page }) => {
  await page.goto('/');

  // Check location links
  await expect(page.locator('text=Denis Gershengoren [London Office]')).toBeVisible();

  // Check booking links in navigation
  await expect(page.locator('text=Bookings')).toBeVisible();
  await expect(page.locator('text=Day offices')).toBeVisible();
});

test('contact and services links', async ({ page }) => {
  await page.goto('/');

  // Check contact link
  await expect(page.locator('text=Contact us')).toBeVisible();

  // Check services links
  await expect(page.locator('text=Join a plan')).toBeVisible();
  await expect(page.locator('text=Events')).toBeVisible();
});
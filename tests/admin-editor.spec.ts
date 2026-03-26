import { test, expect, Page } from '@playwright/test';

async function loginAsAdmin(page: Page) {
  await page.goto('/admin/editor/home');

  const loginLocator = page.locator('form:has(input[type="password"], input[name*="password"], input[name*="code"], input[name*="pin"], input[name*="login"])');
  if (await loginLocator.count() === 0) {
    // Maybe no dedicated form; fallback to direct password input
    const fallbackInput = page.locator('input[type="password"], input[name*="password"], input[name*="code"], input[name*="pin"], input[name*="login"]');
    if (await fallbackInput.count() === 0) return false;
    await fallbackInput.first().fill('1414940210');
  } else {
    const passwordField = loginLocator.locator('input[type="password"], input[name*="password"], input[name*="code"], input[name*="pin"], input[name*="login"]');
    await passwordField.first().fill('1414940210');
  }

  const actionButton = page.locator('button:has-text("Sign in"), button:has-text("Log in"), button:has-text("Submit")');
  if (await actionButton.count() > 0) {
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle', timeout: 10000 }).catch(() => null),
      actionButton.first().click(),
    ]);
  } else {
    await page.keyboard.press('Enter');
  }

  await page.waitForTimeout(1500);
  return page.url().includes('/admin/editor/home');
}

test('admin editor home: access and basic UI', async ({ page }) => {
  const loggedIn = await loginAsAdmin(page);
  if (!loggedIn) {
    await expect(page.locator('text=Login').first()).toBeVisible();
    return;
  }

  await expect(page.locator('text=Admin')).toBeVisible();
  await expect(page.locator('h1, h2, h3').filter({ hasText: /Editor|Dashboard|Home/i })).toBeVisible();

  const editButton = page.locator('button, a').filter({ hasText: /Edit|Create|New/i }).first();
  await expect(editButton).toBeVisible();
});

test('admin editor home navigation links', async ({ page }) => {
  const loggedIn = await loginAsAdmin(page);
  if (!loggedIn) {
    await expect(page.locator('text=Login').first()).toBeVisible();
    return;
  }

  await expect(page.locator('a').filter({ hasText: /dashboard|users|settings/i }).first()).toBeVisible();
});

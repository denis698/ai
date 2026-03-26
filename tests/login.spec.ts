import { test, expect, type Locator, type Page } from '@playwright/test';

const memberEmail =
  process.env.NEXUDUS_MEMBER_EMAIL ??
  process.env.NEXUDUS_LOGIN_EMAIL ??
  process.env.NEXUDUS_EMAIL;

const memberPassword =
  process.env.NEXUDUS_MEMBER_PASSWORD ??
  process.env.NEXUDUS_LOGIN_PASSWORD ??
  process.env.NEXUDUS_PASSWORD;

async function findFirstVisibleLocator(locators: Locator[]): Promise<Locator | null> {
  for (const locator of locators) {
    if (await locator.count()) {
      const first = locator.first();
      if (await first.isVisible().catch(() => false)) {
        return first;
      }
    }
  }

  return null;
}

async function assertLoginPageIsHealthy(page: Page) {
  const networkErrorMessage = page.getByText('We run into a problem').or(page.getByText('Network Error'));
  if (await networkErrorMessage.first().isVisible().catch(() => false)) {
    throw new Error(
      'The Nexudus login page is rendering its Network Error fallback instead of the sign-in form. ' +
      'The site currently appears unhealthy, so the login flow cannot be exercised.'
    );
  }
}

test.describe('Member login', () => {
  test('member can sign in from the login page', async ({ page }) => {
    test.skip(
      !memberEmail || !memberPassword,
      'Set NEXUDUS_MEMBER_EMAIL and NEXUDUS_MEMBER_PASSWORD to run the live login test.'
    );

    await page.goto('/login', { waitUntil: 'domcontentloaded' });
    await page.waitForLoadState('networkidle');

    await assertLoginPageIsHealthy(page);

    const emailField = await findFirstVisibleLocator([
      page.getByLabel(/email/i),
      page.getByPlaceholder(/email/i),
      page.locator('input[type="email"]'),
      page.locator('input[name*="email" i]'),
      page.locator('input[autocomplete="username"]'),
    ]);

    const passwordField = await findFirstVisibleLocator([
      page.getByLabel(/password/i),
      page.getByPlaceholder(/password/i),
      page.locator('input[type="password"]'),
      page.locator('input[name*="password" i]'),
      page.locator('input[autocomplete="current-password"]'),
    ]);

    expect(emailField, 'Expected the Nexudus login page to render an email field.').not.toBeNull();
    expect(passwordField, 'Expected the Nexudus login page to render a password field.').not.toBeNull();

    await emailField!.fill(memberEmail!);
    await passwordField!.fill(memberPassword!);

    const submitButton = await findFirstVisibleLocator([
      page.getByRole('button', { name: /sign in|log in|login/i }),
      page.locator('button[type="submit"]'),
      page.locator('input[type="submit"]'),
    ]);

    expect(submitButton, 'Expected the Nexudus login page to render a submit action.').not.toBeNull();

    await Promise.all([
      page.waitForLoadState('networkidle').catch(() => null),
      submitButton!.click(),
    ]);

    await assertLoginPageIsHealthy(page);

    await expect(page).not.toHaveURL(/\/login(?:[/?#]|$)/);
    await expect(
      page.getByRole('link', { name: /log out|logout|sign out|my account|account/i }).first()
    ).toBeVisible({ timeout: 15000 });
  });
});

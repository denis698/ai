# Playwright Testing Framework for Denis690 Coworking Site

This framework provides automated testing for the coworking space management site at https://denis690.nexudus.site/denis690 using Playwright.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode (visible browser): `npm run test:headed`
- Run tests with UI mode: `npm run test:ui`
- Debug tests: `npm run test:debug`
- View test report: `npm run report`
- Run the member login test: set `NEXUDUS_MEMBER_EMAIL` and `NEXUDUS_MEMBER_PASSWORD`, then run `npx playwright test tests/login.spec.ts`

## Project Structure

```
playwright-ai-framework/
├── pages/                 # Page Object Model classes
│   └── HomePage.ts       # Homepage page object
├── tests/                 # Test files
│   ├── homepage.spec.ts  # Homepage tests using POM
│   └── example.spec.ts   # Additional tests
├── playwright.config.ts   # Playwright configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies and scripts
```

## Page Object Model

The framework uses the Page Object Model pattern for better maintainability:

- **HomePage.ts**: Encapsulates homepage elements and actions
- Methods for checking visibility and performing actions
- Centralized locators for easy maintenance

## Writing Tests

Tests are located in the `tests/` directory. Use TypeScript for writing test files.

Example using Page Object Model:
```typescript
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('example test', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  expect(await homePage.isMainHeadingVisible()).toBe(true);
});
```

## Configuration

The `playwright.config.ts` file contains the test configuration. You can modify:
- Test directory
- Browsers to test against
- Parallel execution settings
- Base URL for tests

## CI/CD

This framework is ready for CI/CD integration. The configuration includes:
- Parallel test execution
- Retry logic for CI
- HTML reporting

## Contributing

Add new test files to the `tests/` directory following the naming convention `*.spec.ts`.

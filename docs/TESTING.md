# Testing Guide

## Unit & Integration Tests (Vitest)

Fast, Vite-powered tests.

### Commands

```bash
npm test                    # Watch mode
npm run test:ui             # Browser UI
npm run test:coverage       # Coverage report
npm run coverage            # Run + coverage
```

### Config

[vitest.config.ts](vitest.config.ts):
- Environment: jsdom
- Globals: true
- Setup: [src/test/setup.ts](src/test/setup.ts)
- Include: `test/**/*.{test,spec}.{ts,tsx}`
- Coverage: v8, reporters: text/json/html

### Utilities

- [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/)
- [test-utils.tsx](src/test/test-utils.tsx)

Example: [test/app/page.test.tsx](test/app/page.test.tsx)

## E2E Tests (Playwright)

Browser automation.

### Commands

```bash
# Install browsers
npx playwright install

# Run tests (start `npm run dev` first)
npx playwright test

# UI mode
npx playwright test --ui

# Headed
npx playwright test --headed

# Report
npx playwright show-report
```

### Config

[playwright.config.ts](playwright.config.ts):
- baseURL: http://localhost:3000
- Projects: chromium
- Reporter: html

Tests: [e2e/nav.spec.ts](e2e/nav.spec.ts)

## Coverage

HTML reports in `coverage/`. Aim for >80%.

## Best Practices

- Unit: Small, pure functions/components
- Integration: Forms, hooks
- E2E: User flows, navigation
- Mock external (API, speech)

Run before PR: `npm run lint && npm test && npm run build`","parameter name="line_count">58
# SauceDemo Playwright Framework

![Playwright Tests](https://github.com/Ajay-Mudiraju/saucedemo-playwright-framework/actions/workflows/playwright.yml/badge.svg)

End-to-end test automation framework for [SauceDemo](https://www.saucedemo.com), built with **Playwright**, **TypeScript** and the **Page Object Model**, with a **GitHub Actions** CI/CD pipeline that runs every test on Chromium, Firefox and WebKit.

## Highlights

- 10 automated tests covering login, inventory, cart and the full checkout flow
- Positive, negative and data-driven scenarios
- Page Object Model with reusable Playwright fixtures
- Centralised test data
- Cross-browser CI/CD (3 browsers in parallel) on every push and pull request
- HTML reports uploaded as build artifacts, with screenshots and videos on failure

## Tech stack

| Area | Tool |
|---|---|
| Test framework | Playwright Test |
| Language | TypeScript |
| Design pattern | Page Object Model, fixtures |
| Version control | Git and GitHub |
| CI/CD | GitHub Actions |

## Test scenarios

| Area | Scenarios |
|---|---|
| Login | Valid login |
| Login (negative) | Locked-out user, wrong password, empty username, empty password |
| Inventory | Product count, sort by price (low to high) |
| Cart | Remove a product, cart badge disappears when empty |
| Checkout | Full purchase of two products, from login to order confirmation |

## Project structure

```
.github/workflows/   CI/CD pipeline
fixtures/            Playwright fixtures (page objects, logged-in state)
pages/               Page Object classes
test-data/           Shared test data
tests/               Test specs
playwright.config.ts Framework configuration
```

## Getting started

```bash
git clone https://github.com/Ajay-Mudiraju/saucedemo-playwright-framework.git
cd saucedemo-playwright-framework
npm ci
npx playwright install --with-deps
```

## Running the tests

```bash
npm test                  # all browsers
npm run test:chromium     # Chromium only
npm run test:headed       # watch the browser
npm run report            # open the HTML report
```

## CI/CD

The workflow in `.github/workflows/playwright.yml` runs on every push and pull request to `main`, and can also be started manually. It runs the suite on Chromium, Firefox and WebKit in parallel and uploads an HTML report for each browser.

## Author

**Ajay Mudiraju**
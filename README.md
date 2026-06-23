# Jones – Automation Exercise

End-to-end test for the **"Request a call back"** form at
`https://test.netlify.app/`, built with [Playwright](https://playwright.dev/).

The test fills in every field (including the bonus *Number of Employees*),
captures a full-page screenshot before submitting, submits the form, and
verifies the thank-you page is shown. It runs across Chromium, Firefox, and
WebKit.

## Structure

```
pages/RequestCallbackPage.js   Page Object – all locators & actions for the form
tests/automation.spec.js       The test flow (fill → screenshot → submit → verify)
tests/test-data.js             Test data, kept separate from the logic
playwright.config.js           Playwright configuration
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18+

## Setup

```bash
npm install
npx playwright install
```

## Run

```bash
npx playwright test            # run all tests (headless)
npx playwright test --headed   # watch it run in a browser
npx playwright test --ui       # interactive UI mode
```

## View the report

```bash
npx playwright show-report
```



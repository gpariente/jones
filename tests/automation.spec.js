import { test, expect } from '@playwright/test';
import { RequestCallbackPage } from '../pages/RequestCallbackPage';
import { validLead } from './test-data';

test.describe('Request a call back form', () => {
  /** @type {RequestCallbackPage} */
  let form;

  test.beforeEach(async ({ page }) => {
    form = new RequestCallbackPage(page);
    await form.goto();
  });

  test('submits successfully and reaches the thank you page', async ({ page }, testInfo) => {
    await test.step('Fill in all fields (incl. Number of Employees bonus)', async () => {
      await form.fillForm(validLead);
    });

    await test.step('Capture a screenshot before submitting', async () => {
      const screenshot = await page.screenshot({ fullPage: true });
      await testInfo.attach('before-callback', { body: screenshot, contentType: 'image/png' });
    });

    await test.step('Submit the form', async () => {
      await form.submit();
    });

    await test.step('Verify the thank you page is shown', async () => {
      await expect(form.thankYouMessage).toBeVisible();
      console.log('Reached the thank you page.');
    });
  });

});

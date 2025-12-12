const { test, expect } = require('@playwright/test');

test.describe('Visual tests - demo', () => {
  test('homepage - baseline', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveScreenshot('homepage.png', { fullPage: true });
  });

  test('homepage - with visual bug (should fail compared to baseline)', async ({ page }) => {
    await page.goto('/');
    // simulate a visual regression by changing header background
    await page.addStyleTag({ content: 'header { background: rgb(220,20,60) !important }' });
    await expect(page).toHaveScreenshot('homepage.png', { fullPage: true });
  });
});

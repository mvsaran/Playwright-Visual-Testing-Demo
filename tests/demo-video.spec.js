const { test } = require('@playwright/test');

// This test performs a short interaction and is intended to be run with video recording enabled.
test('demo video - record UI flow', async ({ page }) => {
  await page.goto('/');
  // wait a moment to show baseline
  await page.waitForTimeout(500);
  // click the toggle to change layout (shows UI change)
  await page.click('#toggle-grid');
  await page.waitForTimeout(700);
  // inject a visual bug (red header) so the video shows the regression
  await page.addStyleTag({ content: 'header { background: rgb(220,20,60) !important }' });
  await page.waitForTimeout(1000);
});

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { toHaveScreenshot: { threshold: 0.02 } },
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
    viewport: { width: 1200, height: 800 },
    // Enable video recording so demo test can produce a short clip
    video: 'on',
    actionTimeout: 10_000,
    navigationTimeout: 20_000,
    screenshot: 'only-on-failure'
  },
  webServer: {
    command: 'npm start',
    port: 3000,
    reuseExistingServer: false,
    timeout: 20_000
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ]
});

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  testMatch: '**/api_pet.spec.js',
  projects: [{ name: 'api' }],
  workers: 1,
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  outputDir: 'test-results-api',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report-api', open: 'never' }],
    ['json', { outputFile: 'test-results-api/results.json' }],
  ],
  use: {
    // Relative requests use "pet", without a leading slash, to retain /v2/.
    baseURL: 'https://petstore.swagger.io/v2/',
    extraHTTPHeaders: { Accept: 'application/json' },
    ...(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {}),
  },
});

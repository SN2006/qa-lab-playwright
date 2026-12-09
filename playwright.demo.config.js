const base = require('./playwright.api.config');
module.exports = {
  ...base,
  testDir: './experiments',
  testMatch: '**/api_pet_visible.spec.js',
  outputDir: 'test-results-demo',
  reporter: [['list'], ['json', { outputFile: 'test-results-demo/results.json' }]],
};

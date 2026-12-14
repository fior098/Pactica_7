import { defineConfig, devices } from '@playwright/test';
import { BASE_URL } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  globalSetup: './global-setup.ts',

  // Тесты независимы: каждый получает чистый context.
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0, // повторы маскируют нестабильность — для ПР7 они не нужны
  workers: process.env.CI ? 1 : undefined,
  timeout: 30_000,
  expect: { timeout: 7_000 },

  reporter: [
    ['list'],
    [
    'html',
    {
      open: 'never',
      outputFolder: process.env.PW_HTML_REPORT_DIR || 'playwright-report',
    },
    ],
    ['json', { outputFile: 'test-results/results.json' }], // для подсчёта passed/failed/skipped (участник 5)
  ],

  use: {
    baseURL: BASE_URL,
    browserName: 'chromium',
    locale: 'en-US',
    viewport: { width: 1440, height: 900 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'off',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
    },
  ],
});

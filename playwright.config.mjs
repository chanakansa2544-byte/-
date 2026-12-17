import fs from 'node:fs';
import { defineConfig } from '@playwright/test';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const hasSystemChrome = fs.existsSync(chromePath);

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 7_000,
  },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [['list']],
  use: {
    headless: true,
    ignoreHTTPSErrors: true,
    launchOptions: hasSystemChrome
      ? {
          executablePath: chromePath,
          args: ['--no-sandbox', '--disable-gpu'],
        }
      : {},
  },
  outputDir: 'test-results',
});

import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'http://uitestingplayground.com',
    ignoreHTTPSErrors: true,
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
   reporter: 'html'
});
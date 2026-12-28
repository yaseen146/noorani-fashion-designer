import { defineConfig } from '@playwright/test'
export default defineConfig({
  workers: 2,
  testDir: 'tests/e2e',
  use: {
    baseURL: 'http://127.0.0.1:4193',
    browserName:
      process.env.REVIEW_BROWSER === 'firefox'
        ? 'firefox'
        : process.env.REVIEW_BROWSER === 'webkit'
          ? 'webkit'
          : 'chromium',
    channel:
      !process.env.REVIEW_BROWSER && process.platform === 'win32'
        ? 'msedge'
        : undefined,
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4193 --strictPort',
    url: 'http://127.0.0.1:4193',
  },
})

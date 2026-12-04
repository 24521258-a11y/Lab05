import { defineConfig } from '@playwright/test'

const apiMode = process.env.VITE_REELS_API === 'true'
const port = process.env.PLAYWRIGHT_PORT ?? '4317'
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './tests',
  testMatch: apiMode ? '**/*.api.spec.js' : '**/*.spec.js',
  testIgnore: apiMode ? [] : '**/*.api.spec.js',
  use: {
    baseURL,
    browserName: 'chromium',
    launchOptions: {
      executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    },
  },
  webServer: {
    command: `node ./node_modules/vite/bin/vite.js --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    gracefulShutdown: { signal: 'SIGTERM', timeout: 5000 },
  },
})

import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/browser",
  workers: 1,
  timeout: 120000,
  use: {
    baseURL: "http://127.0.0.1:3171",
    channel: process.env.PW_CHANNEL || undefined,
    trace: "off",
    actionTimeout: 15000,
  },
  webServer: {
    command: "npm run start -- -p 3171",
    url: "http://127.0.0.1:3171",
    timeout: 120000,
    reuseExistingServer: !process.env.CI,
  },
});

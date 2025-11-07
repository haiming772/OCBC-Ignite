import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright configuration for AccessPilot demo flows.
 * TODO: Wire API mocks so tests run without external dependencies.
 */
export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  expect: {
    timeout: 10_000
  },
  use: {
    baseURL: process.env.BASE_URL ?? "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] }
    }
  ],
  webServer: {
    command: "pnpm --dir ../../ dev:web",
    port: 3000,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});

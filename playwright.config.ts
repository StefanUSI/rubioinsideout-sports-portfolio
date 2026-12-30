import { existsSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// Some sandboxes ship a browser at a fixed path; everywhere else Playwright's own is used.
const preinstalled = "/opt/pw-browsers/chromium";
const launchOptions = existsSync(preinstalled) ? { executablePath: preinstalled } : {};

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL: "http://localhost:4321", launchOptions, trace: "retain-on-failure" },
  webServer: { command: "node tests/server.mjs", url: "http://localhost:4321", reuseExistingServer: !process.env.CI },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 }, launchOptions } },
    // The built files do not depend on the device, so site.spec.ts runs once.
    { name: "phone", testIgnore: /site\.spec/, use: { ...devices["Pixel 7"], launchOptions } },
    // Safari's engine is not available in every sandbox, so the iPhone runs in CI. It cannot report transfer sizes.
    ...(process.env.CI ? [{ name: "iphone", testIgnore: /site\.spec/, grepInvert: /PERF/, use: devices["iPhone 15"] }] : []),
  ],
});

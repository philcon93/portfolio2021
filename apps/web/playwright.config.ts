import { defineConfig, devices } from "@playwright/test";

// Its own port, so tests never meet a dev server or an old build on 3000.
const port = 3100;
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`;
// Optional: point at a local Chromium when Playwright's own download isn't available.
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_PATH || undefined;

// Test machines have no graphics card, so WebGL is drawn in software for the painting on Home.
const args = ["--enable-unsafe-swiftshader"];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL, trace: "on-first-retry", launchOptions: { executablePath, args } },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  // Against a deployed preview, set PLAYWRIGHT_BASE_URL and no local server starts.
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : { command: `pnpm start -p ${port}`, url: baseURL, reuseExistingServer: false },
});

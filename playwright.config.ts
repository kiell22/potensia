import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./scripts",
  fullyParallel: false,   // Sequential untuk PDF export
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: "line",
  timeout: 60000,
  use: {
    baseURL: "http://localhost:3000",
    trace: "off",
    screenshot: "off",  // Kita handle manual
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  // Tidak auto-start server — jalankan npm run dev terpisah
});

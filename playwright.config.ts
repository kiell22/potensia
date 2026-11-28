import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./scripts",
  timeout: 60000,
  use: {
    headless: true,
  },
  reporter: "list",
});

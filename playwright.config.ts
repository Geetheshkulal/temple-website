import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 2,
  use: { baseURL: "http://127.0.0.1:4279", reducedMotion: "reduce" },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4279 --strictPort",
    url: "http://127.0.0.1:4279",
    reuseExistingServer: false,
  },
});

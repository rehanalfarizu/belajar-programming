import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './uji-browser',
  workers: 1,
});

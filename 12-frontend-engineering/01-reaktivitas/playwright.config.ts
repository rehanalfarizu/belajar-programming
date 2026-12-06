import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './uji-browser',
  use: { baseURL: 'http://127.0.0.1:4183' },
  webServer: {
    command: 'npm run dev -- --strictPort --port 4183',
    url: 'http://127.0.0.1:4183',
    reuseExistingServer: false,
  },
});

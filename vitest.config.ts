// 網站測試設定（Python 系統的測試在 pyproject.toml）
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/site/**/*.test.ts'],
    testTimeout: 60_000,
    hookTimeout: 30_000,
  },
});

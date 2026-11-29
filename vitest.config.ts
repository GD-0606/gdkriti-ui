import { vitestConfig } from '@gdkriti/config/vitest';
import react from '@vitejs/plugin-react';
import { defineConfig, mergeConfig } from 'vitest/config';

export default mergeConfig(
  vitestConfig,
  defineConfig({
    plugins: [react()],
    test: {
      setupFiles: ['./src/test/setup.ts'],
    },
  }),
);

import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

/**
 * Library mode build.
 *
 * - Two entries: `@gdkriti/ui` (styled components) and `@gdkriti/ui/core` (headless hooks).
 * - `preserveModules` keeps one output file per source file, so apps only bundle what they import.
 * - React is external: the app provides it (peerDependency), so we never ship a second copy.
 * - CSS is built separately by the Tailwind CLI (`pnpm build:css`), so the JS has no side effects.
 * - Type declarations come from `tsc -p tsconfig.build.json`.
 */
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    minify: false,
    lib: {
      entry: {
        index: resolve(root, 'src/index.ts'),
        'core/index': resolve(root, 'src/core/index.ts'),
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', /^@gdkriti\/tokens/],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
      },
    },
  },
});

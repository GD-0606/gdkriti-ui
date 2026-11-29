import { reactConfig } from '@gdkriti/config/eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  reactConfig,
  {
    // Architecture rule: headless hooks never depend on looks.
    files: ['src/core/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/components', '**/components/**', '@gdkriti/ui', '@gdkriti/ui/*'],
              message: 'src/core holds headless hooks only. It must not import styled components.',
            },
            {
              group: ['*.css', '@gdkriti/tokens', '@gdkriti/tokens/*'],
              message: 'src/core holds headless hooks only. It must not import styles or tokens.',
            },
          ],
        },
      ],
    },
  },
  {
    // Storybook's CSF format and main/preview files require `export default`.
    files: ['**/*.stories.tsx', '.storybook/**'],
    rules: { 'no-restricted-syntax': 'off' },
  },
);

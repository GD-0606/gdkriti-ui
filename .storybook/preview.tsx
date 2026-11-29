import '@gdkriti/tokens/tokens.css';
import '../src/styles.css';
import './preview.css';

import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview } from '@storybook/react-vite';

const preview: Preview = {
  decorators: [
    // Sets data-theme on <html>, which is the selector @gdkriti/tokens/tokens.css uses.
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    controls: { expanded: true },
    a11y: {
      // Show a11y violations as errors, not just warnings.
      test: 'error',
    },
  },
};

export default preview;

import { tailwindPreset } from '@gdkriti/tokens/tailwind-preset';
import type { Config } from 'tailwindcss';

/**
 * Every colour, spacing, radius, font and shadow comes from the @gdkriti/tokens preset,
 * so components follow the active theme (`data-theme="light" | "dark"`).
 */
export default {
  presets: [tailwindPreset],
  content: ['./src/**/*.{ts,tsx}'],
  corePlugins: {
    // A library must not reset the host app's global styles. Apps bring their own reset.
    preflight: false,
  },
} satisfies Config;

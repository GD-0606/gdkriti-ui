import axe from 'axe-core';
import { expect } from 'vitest';

/**
 * Runs axe on a rendered container and fails with a readable list of violations.
 *
 * `color-contrast` is skipped because jsdom has no real layout or colours.
 * Contrast is checked in Storybook by the a11y addon instead.
 */
export async function expectNoA11yViolations(container: Element): Promise<void> {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  const violations = results.violations.map(
    (violation) => `${violation.id}: ${violation.help} (${String(violation.nodes.length)} nodes)`,
  );
  expect(violations).toEqual([]);
}

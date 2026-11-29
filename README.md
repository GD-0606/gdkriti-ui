# @gdkriti/ui

Accessible, enterprise-grade React components built with TypeScript and Tailwind.
Headless hooks live in `@gdkriti/ui/core`, and the styled components are built on top of them.

Part of the GDkriti polyrepo: `gdkriti-config` → `gdkriti-tokens` → **`gdkriti-ui`** → `gdkriti-docs`.

## Install

```powershell
pnpm add @gdkriti/ui @gdkriti/tokens
```

`react`, `react-dom` (18 or 19) and `@gdkriti/tokens` are **peer dependencies**. Your app installs
them, so there is only ever one copy of React and one set of theme variables.

## Use

Import the CSS once, at your app's entry point:

```ts
import '@gdkriti/tokens/tokens.css'; // theme variables (--gd-*)
import '@gdkriti/ui/styles.css'; // component styles
```

```tsx
import { Button } from '@gdkriti/ui';

export function SaveBar({ saving }: { saving: boolean }) {
  return (
    <Button variant="primary" loading={saving}>
      Save
    </Button>
  );
}
```

Your app does **not** need Tailwind. `styles.css` is already compiled. It does not include a
global CSS reset, so it will not change your app's existing styles.

### Theming

Set `data-theme` on `<html>` (or any parent element):

```html
<html data-theme="dark"></html>
```

If you don't set `data-theme`, the theme follows the OS setting (`prefers-color-scheme`).

### Headless hooks (`@gdkriti/ui/core`)

The same behaviour without any styles, for building your own look:

```tsx
import { useButton } from '@gdkriti/ui/core';

function MyButton({ loading, onClick }: { loading: boolean; onClick: () => void }) {
  const { buttonProps } = useButton({ loading, onClick });
  return (
    <button {...buttonProps} className="my-button">
      Save
    </button>
  );
}
```

## Components

| Component | Hook        | Notes                                                                            |
| --------- | ----------- | -------------------------------------------------------------------------------- |
| `Button`  | `useButton` | Variants `primary` `secondary` `ghost` `danger`, sizes `sm` `md` `lg`, `loading` |

## Develop

Needs Node 22 and pnpm.

```powershell
pnpm install
pnpm storybook        # http://localhost:6006, with light/dark switcher and a11y panel
pnpm test:watch       # Vitest + Testing Library + axe
pnpm check            # build, typecheck, lint, format check, tests (same as CI)
pnpm changeset        # describe your change for the next release
```

### Folder structure

```
src/
  core/          headless hooks → @gdkriti/ui/core (no styles, enforced by ESLint)
  components/    styled components → @gdkriti/ui
  test/          test setup and the axe helper
  styles.css     Tailwind entry, compiled to dist/styles.css
.storybook/      Storybook config (theme switcher, a11y addon)
```

New component checklist: hook in `src/core/<name>/useName.ts`, component in
`src/components/<Name>/<Name>.tsx`, a story, tests (including an axe check), and exports in
`src/core/index.ts`, `src/components/index.ts` and `src/index.ts`. Use token classes only
(`bg-primary`, `text-foreground`, `px-4`), never raw colours.

### Test locally in another repo

Use [yalc](https://github.com/wclr/yalc), not `npm link`:

```powershell
pnpm build; yalc publish        # in gdkriti-ui
yalc add @gdkriti/ui            # in gdkriti-docs
```

## Release

Releases go through Changesets and CI. Merging the "Version Packages" PR publishes to npm.

## License

MIT

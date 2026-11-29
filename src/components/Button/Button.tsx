import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { useButton, type ButtonType } from '../../core';
import { cx } from '../utils/cx';

/** Visual style of a {@link Button}. */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

/** Size of a {@link Button}. */
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Props for {@link Button}. All native `<button>` props are supported too. */
export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /**
   * Visual style.
   * @default 'primary'
   */
  variant?: ButtonVariant;
  /**
   * Height, padding and font size.
   * @default 'md'
   */
  size?: ButtonSize;
  /**
   * Shows a spinner and ignores clicks, but stays focusable and announces "busy".
   * @default false
   */
  loading?: boolean;
  /**
   * Native button type. Defaults to `"button"` so it never submits a form by accident.
   * @default 'button'
   */
  type?: ButtonType;
}

const base = cx(
  'inline-flex items-center justify-center gap-2 rounded-md font-sans font-medium',
  'border border-transparent transition-colors',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
  'focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'aria-disabled:cursor-not-allowed aria-disabled:opacity-50',
);

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary-hover',
  secondary: 'border-border bg-surface text-foreground hover:bg-muted',
  ghost: 'bg-transparent text-foreground hover:bg-muted',
  danger: 'bg-danger text-danger-foreground hover:opacity-90',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-base',
};

/**
 * A styled button built on the headless {@link useButton} hook.
 *
 * @example
 * <Button variant="secondary" onClick={save}>Save</Button>
 * <Button loading>Saving…</Button>
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled,
    type,
    onClick,
    className,
    children,
    ...rest
  },
  ref,
) {
  const { buttonProps } = useButton({ disabled, loading, type, onClick });

  return (
    <button
      ref={ref}
      {...rest}
      {...buttonProps}
      className={cx(base, variants[variant], sizes[size], className)}
    >
      {loading && (
        <span
          aria-hidden="true"
          data-testid="button-spinner"
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {children}
    </button>
  );
});

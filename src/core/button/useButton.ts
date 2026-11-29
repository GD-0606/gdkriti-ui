import { useCallback, type MouseEvent } from 'react';

/** Native button `type`. */
export type ButtonType = 'button' | 'submit' | 'reset';

/** Options for {@link useButton}. */
export interface UseButtonOptions {
  /**
   * Turns the button off. Uses the native `disabled` attribute, so the button
   * is skipped by Tab and ignores clicks.
   * @default false
   */
  disabled?: boolean;
  /**
   * Shows that work is in progress. The button **stays focusable** (so screen readers
   * can still find it and hear "busy"), but clicks are ignored.
   * @default false
   */
  loading?: boolean;
  /**
   * Native button type. Defaults to `"button"` so a button inside a `<form>`
   * never submits it by accident.
   * @default 'button'
   */
  type?: ButtonType;
  /** Called on click, unless the button is disabled or loading. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Props to spread on a `<button>` element. */
export interface UseButtonProps {
  type: ButtonType;
  disabled: boolean | undefined;
  'aria-disabled': true | undefined;
  'aria-busy': true | undefined;
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

/** Return value of {@link useButton}. */
export interface UseButtonResult {
  /** Spread these on your `<button>`. */
  buttonProps: UseButtonProps;
  /** `true` when the button cannot be pressed (disabled or loading). */
  isInert: boolean;
}

/**
 * Headless button behaviour: safe default `type`, disabled and loading states,
 * and the matching ARIA attributes. It renders nothing and has no styles.
 *
 * @example
 * const { buttonProps } = useButton({ loading, onClick: save });
 * return <button {...buttonProps}>Save</button>;
 */
export function useButton({
  disabled = false,
  loading = false,
  type = 'button',
  onClick,
}: UseButtonOptions = {}): UseButtonResult {
  const isInert = disabled || loading;

  const handleClick = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (isInert) {
        // Also stops a loading submit button from submitting its form.
        event.preventDefault();
        return;
      }
      onClick?.(event);
    },
    [isInert, onClick],
  );

  return {
    isInert,
    buttonProps: {
      type,
      disabled: disabled || undefined,
      // Loading keeps focus, so tell assistive tech it is unavailable and busy.
      'aria-disabled': !disabled && loading ? true : undefined,
      'aria-busy': loading ? true : undefined,
      onClick: handleClick,
    },
  };
}

import { render, renderHook, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { SyntheticEvent } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { useButton, type UseButtonOptions } from './useButton';

function HookButton(props: UseButtonOptions) {
  const { buttonProps } = useButton(props);
  return <button {...buttonProps}>Press</button>;
}

describe('useButton', () => {
  it('defaults type to "button" so forms are not submitted by accident', () => {
    const { result } = renderHook(() => useButton());
    expect(result.current.buttonProps.type).toBe('button');
    expect(result.current.isInert).toBe(false);
  });

  it('calls onClick when enabled', async () => {
    const onClick = vi.fn();
    render(<HookButton onClick={onClick} />);
    await userEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('uses native disabled when disabled', () => {
    const { result } = renderHook(() => useButton({ disabled: true }));
    expect(result.current.buttonProps.disabled).toBe(true);
    expect(result.current.buttonProps['aria-disabled']).toBeUndefined();
    expect(result.current.isInert).toBe(true);
  });

  it('stays focusable but blocks clicks while loading', async () => {
    const onClick = vi.fn();
    render(<HookButton loading onClick={onClick} />);
    const button = screen.getByRole('button');

    expect(button).not.toBeDisabled();
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAttribute('aria-busy', 'true');

    await userEvent.tab();
    expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('does not submit a form while loading', async () => {
    const onSubmit = vi.fn((event: SyntheticEvent<HTMLFormElement>) => {
      event.preventDefault();
    });
    render(
      <form onSubmit={onSubmit}>
        <HookButton type="submit" loading />
      </form>,
    );
    await userEvent.click(screen.getByRole('button'));
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

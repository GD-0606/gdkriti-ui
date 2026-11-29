import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { expectNoA11yViolations } from '../../test/axe';
import { Button, type ButtonVariant } from './Button';

describe('Button', () => {
  it('renders an accessible button with its label', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveAttribute('type', 'button');
  });

  it('forwards the ref to the <button> element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it('can be pressed with Enter and Space', async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await userEvent.tab();
    expect(screen.getByRole('button')).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('is skipped by Tab and ignores clicks when disabled', async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();

    await userEvent.tab();
    expect(button).not.toHaveFocus();
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('shows a hidden spinner and announces busy while loading', () => {
    render(<Button loading>Saving</Button>);
    const button = screen.getByRole('button', { name: 'Saving' });
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(screen.getByTestId('button-spinner')).toHaveAttribute('aria-hidden', 'true');
  });

  it('merges a custom className and passes through native props', () => {
    render(
      <Button className="w-full" aria-describedby="hint">
        Save
      </Button>,
    );
    const button = screen.getByRole('button');
    expect(button).toHaveClass('w-full', 'bg-primary');
    expect(button).toHaveAttribute('aria-describedby', 'hint');
  });

  const variants: ButtonVariant[] = ['primary', 'secondary', 'ghost', 'danger'];

  it.each(variants)('has no axe violations (%s)', async (variant) => {
    const { container } = render(<Button variant={variant}>Save</Button>);
    await expectNoA11yViolations(container);
  });

  it('has no axe violations when loading or disabled', async () => {
    const { container } = render(
      <div>
        <Button loading>Saving</Button>
        <Button disabled>Save</Button>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

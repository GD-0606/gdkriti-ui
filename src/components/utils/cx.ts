/** A class name, or a falsy value to skip it (handy for conditions). */
export type ClassValue = string | false | null | undefined;

/**
 * Joins class names and drops falsy values.
 *
 * @example
 * cx('px-4', isActive && 'bg-primary', className);
 */
export function cx(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}

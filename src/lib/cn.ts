import clsx, { type ClassValue } from 'clsx';

/** دمج أسماء الأصناف بشكل مشروط. */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Standard className merger combining clsx condition handling with tailwind-merge deduping
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

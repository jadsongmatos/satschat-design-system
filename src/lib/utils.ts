import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { ClassValue } from 'clsx'

/* Export cn usado por: ./utils.test.ts */
export function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs))
}

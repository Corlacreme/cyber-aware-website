import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 *  * cn - Conditional class name merger using clsx and twMerge.
 *  * Utility for Tailwind CSS class composition.
 *  *
 *  * @param inputs - ClassValue[] from clsx
 *  * @returns Merged Tailwind class string
 *  * @example cn("p-2", isActive && "bg-blue-500")
 *  */

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

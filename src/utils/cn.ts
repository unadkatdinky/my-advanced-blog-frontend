// ─────────────────────────────────────────────
// utils/cn.ts  —  class merging utility
// Usage: cn('base-class', condition && 'conditional', 'other')
// ─────────────────────────────────────────────

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs))
}
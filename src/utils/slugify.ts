// ─────────────────────────────────────────────
// utils/slugify.ts
// ─────────────────────────────────────────────

/**
 * Converts a string to a URL-safe slug.
 * e.g. "Hello World! It's Great" → "hello-world-its-great"
 */
export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/['']/g, '')           // remove apostrophes
        .replace(/[^a-z0-9\s-]/g, '')  // remove non-alphanumeric
        .trim()
        .replace(/\s+/g, '-')           // spaces to hyphens
        .replace(/-+/g, '-')            // collapse multiple hyphens
}

/**
 * Truncates text to a given length, adding ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text
    return text.slice(0, maxLength).trimEnd() + '…'
}

/**
 * Capitalises the first letter of a string.
 */
export function capitalize(text: string): string {
    if (!text) return ''
    return text.charAt(0).toUpperCase() + text.slice(1)
}

/**
 * Returns initials from a full name.
 * e.g. "Aryan Mehta" → "AM"
 */
export function getInitials(name: string): string {
    return name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('')
}

/**
 * Formats a large number into compact notation.
 * e.g. 1840 → "1.8K", 1200000 → "1.2M"
 */
export function formatCount(n: number): string {
    if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
    if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
    return String(n)
}
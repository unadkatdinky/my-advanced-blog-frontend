// ─────────────────────────────────────────────
// utils/readingTime.ts
// ─────────────────────────────────────────────

const WORDS_PER_MINUTE = 200

/**
 * Estimates reading time from HTML or plain text.
 * Strips HTML tags before counting words.
 */
export function calculateReadingTime(content: string): number {
    // Strip HTML tags
    const plainText = content.replace(/<[^>]*>/g, ' ')
    // Count words (split on whitespace, filter empties)
    const wordCount = plainText.split(/\s+/).filter(Boolean).length
    // Round up to nearest minute, minimum 1
    return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE))
}

/**
 * Formats reading time as a human string.
 * e.g. 1 → "1 min read", 5 → "5 min read"
 */
export function formatReadingTime(minutes: number): string {
    return `${minutes} min read`
}
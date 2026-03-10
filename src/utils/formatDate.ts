// ─────────────────────────────────────────────
// utils/formatDate.ts
// ─────────────────────────────────────────────

/**
 * Returns a human-readable relative time string.
 * e.g. "2 hours ago", "3 days ago", "just now"
 * Falls back to absolute date for older dates.
 */
export function formatRelativeDate(dateString: string): string {
    const date = new Date(dateString)
    const now = new Date()
    const diffMs = now.getTime() - date.getTime()
    const diffSec = Math.floor(diffMs / 1000)
    const diffMin = Math.floor(diffSec / 60)
    const diffHour = Math.floor(diffMin / 60)
    const diffDay = Math.floor(diffHour / 24)
    const diffWeek = Math.floor(diffDay / 7)
    const diffMon = Math.floor(diffDay / 30)

    if (diffSec < 60) return 'just now'
    if (diffMin < 60) return `${diffMin} minute${diffMin === 1 ? '' : 's'} ago`
    if (diffHour < 24) return `${diffHour} hour${diffHour === 1 ? '' : 's'} ago`
    if (diffDay < 7) return `${diffDay} day${diffDay === 1 ? '' : 's'} ago`
    if (diffWeek < 5) return `${diffWeek} week${diffWeek === 1 ? '' : 's'} ago`
    if (diffMon < 12) return `${diffMon} month${diffMon === 1 ? '' : 's'} ago`

    return formatAbsoluteDate(dateString)
}

/**
 * Returns a formatted absolute date string.
 * e.g. "March 1, 2026"
 */
export function formatAbsoluteDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}

/**
 * Returns a short date string.
 * e.g. "Mar 1, 2026"
 */
export function formatShortDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    })
}

/**
 * Returns an ISO date string for <time> element datetime attribute.
 */
export function toISODate(dateString: string): string {
    return new Date(dateString).toISOString()
}
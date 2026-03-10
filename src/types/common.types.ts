// ─────────────────────────────────────────────
// common.types.ts  —  shared primitive types
// ─────────────────────────────────────────────

export type ID = string

export type ISODateString = string   // "2026-03-01T10:05:00Z"

export type SortOrder = 'asc' | 'desc'

export type SortBy = 'newest' | 'oldest' | 'popular' | 'trending'

export type ViewMode = 'grid' | 'list'

export type ThemeMode = 'dark' | 'light'

export type UserRole = 'admin' | 'author' | 'reader'

export type BlogStatus = 'draft' | 'published'

export interface SocialLinks {
    twitter?: string
    github?: string
    linkedin?: string
    website?: string
}

export interface PaginationMeta {
    page: number
    pageSize: number
    total: number
    totalPages: number
}

export interface ApiResponse<T> {
    data: T
    message: string
    success: boolean
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: PaginationMeta
}

export interface SelectOption {
    value: string
    label: string
    color?: string
    icon?: string
}
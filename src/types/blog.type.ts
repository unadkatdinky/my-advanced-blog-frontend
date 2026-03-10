// ─────────────────────────────────────────────
// blog.types.ts
// ─────────────────────────────────────────────

import type { ID, ISODateString, BlogStatus, SortBy } from './common.types'
import type { UserPreview } from './user.types'

// ── Taxonomy ──────────────────────────────────

export interface Tag {
    id: ID
    name: string
    slug: string
    color: string       // hex e.g. "#6c8cff"
    postsCount: number
}

export interface Category {
    id: ID
    name: string
    slug: string
    icon: string      // Lucide icon name
    color: string      // hex
    description: string
    postsCount: number
}

// ── Blog ──────────────────────────────────────

export interface Blog {
    id: ID
    title: string
    slug: string
    excerpt: string
    content: string      // HTML string from TipTap
    coverImage: string      // URL
    author: UserPreview
    tags: Tag[]
    category: Category
    readingTime: number      // minutes
    views: number
    likes: number
    isFeatured: boolean
    publishedAt: ISODateString
    updatedAt: ISODateString
    status: BlogStatus
}

// Used in card/list views — lighter weight
export type BlogSummary = Omit<Blog, 'content'>

// ── Comments ──────────────────────────────────

export interface Comment {
    id: ID
    blogId: ID
    author: UserPreview
    content: string
    parentId: ID | null     // null = top-level
    likes: number
    createdAt: ISODateString
    replies?: Comment[]     // populated client-side
}

// ── Forms ─────────────────────────────────────

export interface BlogCreateFormValues {
    title: string
    excerpt: string
    content: string        // TipTap HTML output
    coverImage: string        // URL or base64 preview
    tagIds: ID[]
    categoryId: ID
    status: BlogStatus
}

// ── Filters ───────────────────────────────────

export interface BlogFilters {
    search: string
    categoryId: ID | 'all'
    tagIds: ID[]
    sortBy: SortBy
}

// ── Component Props (shared across blog components) ──

export interface BlogCardProps {
    blog: BlogSummary
    variant?: 'default' | 'compact' | 'featured' | 'horizontal'
    className?: string
}

export interface BlogDetailProps {
    blog: Blog
}
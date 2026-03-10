'use client'
// ─────────────────────────────────────────────
// hooks/useBlog.ts
// All blog data access goes through this hook.
// When the Go API is ready, only this file changes.
// ─────────────────────────────────────────────

import { useState, useCallback, useMemo } from 'react'
import type { Blog, BlogSummary, BlogFilters, BlogCreateFormValues } from '@/types'
import {
    MOCK_BLOGS,
    getFeaturedBlogs,
    getPublishedBlogs,
    getBlogBySlug,
    getBlogsByCategory,
    getRelatedBlogs,
    getTrendingBlogs,
} from '@/data/blogs'
import { slugify } from '@/utils/slugify'

// ── Read operations ──────────────────────────────────────────────────

export function useBlogList(filters?: Partial<BlogFilters>) {
    const [isLoading] = useState(false)

    const blogs = useMemo<BlogSummary[]>(() => {
        let result = getPublishedBlogs()

        if (filters?.search) {
            const q = filters.search.toLowerCase()
            result = result.filter(
                (b) =>
                    b.title.toLowerCase().includes(q) ||
                    b.excerpt.toLowerCase().includes(q) ||
                    b.author.name.toLowerCase().includes(q) ||
                    b.tags.some((t) => t.name.toLowerCase().includes(q))
            )
        }

        if (filters?.categoryId && filters.categoryId !== 'all') {
            result = result.filter((b) => b.category.id === filters.categoryId)
        }

        if (filters?.tagIds && filters.tagIds.length > 0) {
            result = result.filter((b) =>
                filters.tagIds!.some((tagId) => b.tags.some((t) => t.id === tagId))
            )
        }

        switch (filters?.sortBy) {
            case 'popular':
                return [...result].sort((a, b) => b.likes - a.likes)
            case 'trending':
                return [...result].sort((a, b) => b.views - a.views)
            case 'oldest':
                return [...result].sort(
                    (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
                )
            case 'newest':
            default:
                return [...result].sort(
                    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
                )
        }
    }, [filters])

    // Strip `content` field for list views (lighter payload)
    const blogSummaries: BlogSummary[] = blogs.map(({ content: _content, ...rest }) => rest as BlogSummary)

    return { blogs: blogSummaries, isLoading, total: blogSummaries.length }
}

export function useBlogDetail(slug: string) {
    const blog = getBlogBySlug(slug) ?? null
    return { blog, isLoading: false, notFound: !blog }
}

export function useFeaturedBlogs() {
    return { blogs: getFeaturedBlogs(), isLoading: false }
}

export function useTrendingBlogs(limit = 5) {
    return { blogs: getTrendingBlogs(limit), isLoading: false }
}

export function useRelatedBlogs(blog: Blog | null, limit = 3) {
    if (!blog) return { blogs: [], isLoading: false }
    return { blogs: getRelatedBlogs(blog, limit), isLoading: false }
}

export function useBlogsByCategory(categorySlug: string) {
    return { blogs: getBlogsByCategory(categorySlug), isLoading: false }
}

// ── Write operations (mock — will call Go API later) ─────────────────

export function useBlogMutations() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const createBlog = useCallback(async (values: BlogCreateFormValues): Promise<Blog | null> => {
        setIsSubmitting(true)
        setError(null)

        // Simulate network delay
        await new Promise((r) => setTimeout(r, 1200))

        try {
            // Mock response — real implementation calls POST /api/blogs
            const newBlog: Blog = {
                id: `blog-${Date.now()}`,
                title: values.title,
                slug: slugify(values.title),
                excerpt: values.excerpt,
                content: values.content,
                coverImage: values.coverImage || 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&q=80',
                author: { id: 'user-1', name: 'Aryan Mehta', username: 'aryanmehta', avatar: 'https://api.dicebear.com/9.x/notionists/svg?seed=aryan&backgroundColor=6c8cff', role: 'admin' },
                tags: MOCK_BLOGS[0].tags.filter((t) => values.tagIds.includes(t.id)),
                category: MOCK_BLOGS.find((b) => b.category.id === values.categoryId)?.category ?? MOCK_BLOGS[0].category,
                readingTime: Math.max(1, Math.ceil(values.content.replace(/<[^>]*>/g, '').split(/\s+/).length / 200)),
                views: 0,
                likes: 0,
                isFeatured: false,
                publishedAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                status: values.status,
            }
            return newBlog
        } catch {
            setError('Failed to create blog. Please try again.')
            return null
        } finally {
            setIsSubmitting(false)
        }
    }, [])

    const likeBlog = useCallback(async (_blogId: string): Promise<void> => {
        // Mock — will call POST /api/blogs/:id/like
        await new Promise((r) => setTimeout(r, 300))
    }, [])

    return { createBlog, likeBlog, isSubmitting, error }
}
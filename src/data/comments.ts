// ─────────────────────────────────────────────
// data/comments.ts  —  mock threaded comments
// ─────────────────────────────────────────────

import type { Comment } from '@/types'
import { USER_PREVIEWS } from './users'

const U = USER_PREVIEWS

export const MOCK_COMMENTS: Comment[] = [
    // blog-1 comments
    {
        id: 'comment-1', blogId: 'blog-1', author: U['user-2'],
        content: 'This is exactly the architecture I\'ve been looking for. The Go + Next.js combination is unbeatable for this use case. Did you have to deal with CORS issues when the domains differ?',
        parentId: null, likes: 24, createdAt: '2026-02-21T10:30:00Z',
    },
    {
        id: 'comment-2', blogId: 'blog-1', author: U['user-1'],
        content: 'Great question! Yes, CORS needs to be configured explicitly in the Go middleware. I use the `rs/cors` package — add `AllowedOrigins: []string{"https://yourdomain.com"}` and you\'re good.',
        parentId: 'comment-1', likes: 18, createdAt: '2026-02-21T11:00:00Z',
    },
    {
        id: 'comment-3', blogId: 'blog-1', author: U['user-3'],
        content: 'The performance results you shared are consistent with what I\'ve seen in production. Go\'s net/http is incredibly efficient. Have you benchmarked it against Fiber or Gin?',
        parentId: null, likes: 15, createdAt: '2026-02-22T08:00:00Z',
    },
    {
        id: 'comment-4', blogId: 'blog-1', author: U['user-4'],
        content: 'Really appreciate the detailed walkthrough. One thing I\'d add: using `pgxpool` for connection pooling makes a huge difference at scale. Single connections will bottleneck you fast.',
        parentId: null, likes: 31, createdAt: '2026-02-22T14:00:00Z',
    },
    {
        id: 'comment-5', blogId: 'blog-1', author: U['user-5'],
        content: 'Amazing post! Saved me hours of research.',
        parentId: null, likes: 8, createdAt: '2026-02-23T09:00:00Z',
    },

    // blog-2 comments
    {
        id: 'comment-6', blogId: 'blog-2', author: U['user-1'],
        content: 'The curb cut effect analogy is perfect. I\'m going to use this in my next presentation to convince the team that accessibility work is worth investing in upfront.',
        parentId: null, likes: 42, createdAt: '2026-02-19T11:00:00Z',
    },
    {
        id: 'comment-7', blogId: 'blog-2', author: U['user-3'],
        content: 'We tried implementing a design system last year and it died in Figma exactly as you described. This post is being shared in our design-eng Slack channel immediately.',
        parentId: null, likes: 29, createdAt: '2026-02-19T14:30:00Z',
    },
    {
        id: 'comment-8', blogId: 'blog-2', author: U['user-2'],
        content: 'Glad it\'s useful! The key insight we keep coming back to is: the system needs to solve real problems for engineers, not theoretical consistency problems. What was the biggest sticking point for your team?',
        parentId: 'comment-7', likes: 12, createdAt: '2026-02-20T09:00:00Z',
    },

    // blog-5 comments
    {
        id: 'comment-9', blogId: 'blog-5', author: U['user-3'],
        content: 'Finally someone wrote about what the React compiler actually changes in practice. The "useMemo everything" pattern has been cargo-culted for years. Great breakdown.',
        parentId: null, likes: 67, createdAt: '2026-02-11T10:00:00Z',
    },
    {
        id: 'comment-10', blogId: 'blog-5', author: U['user-4'],
        content: 'Worth mentioning that the compiler is still opt-in as of early 2026. Enable it per-directory first so you can roll it back if something breaks.',
        parentId: null, likes: 38, createdAt: '2026-02-11T14:00:00Z',
    },

    // blog-7 comments
    {
        id: 'comment-11', blogId: 'blog-7', author: U['user-1'],
        content: 'This is the clearest URL shortener system design I\'ve seen. Most explanations gloss over the base62 encoding choice. The tradeoff with random vs sequential IDs for cache locality is underappreciated.',
        parentId: null, likes: 55, createdAt: '2026-02-06T09:00:00Z',
    },
    {
        id: 'comment-12', blogId: 'blog-7', author: U['user-5'],
        content: 'How would you handle the case where someone guesses short URLs sequentially to scrape private links?',
        parentId: null, likes: 22, createdAt: '2026-02-06T16:00:00Z',
    },
    {
        id: 'comment-13', blogId: 'blog-7', author: U['user-3'],
        content: 'Good catch. You add a random component to the hash and optionally require authentication to create short URLs for sensitive content. The base62 space is large enough that random guessing is infeasible.',
        parentId: 'comment-12', likes: 31, createdAt: '2026-02-07T10:00:00Z',
    },
]

// Helpers
export const getCommentsByBlogId = (blogId: string): Comment[] => {
    const all = MOCK_COMMENTS.filter((c) => c.blogId === blogId)
    // Build threaded structure
    const topLevel = all.filter((c) => c.parentId === null)
    return topLevel.map((parent) => ({
        ...parent,
        replies: all.filter((c) => c.parentId === parent.id),
    }))
}
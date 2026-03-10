// ─────────────────────────────────────────────
// config/routes.ts
// All app routes as typed constants.
// Never hardcode route strings in components.
// ─────────────────────────────────────────────

export const ROUTES = {
    // Public
    HOME: '/',

    // Auth (group route — no navbar)
    LOGIN: '/login',
    SIGNUP: '/signup',

    // Blog
    BLOG: '/blog',
    BLOG_CREATE: '/blog/create',
    BLOG_DETAIL: (slug: string) => `/blog/${slug}`,

    // User
    PROFILE: (username: string) => `/u/${username}`,

    // Category
    CATEGORY: (slug: string) => `/blog?category=${slug}`,

    // Tag
    TAG: (slug: string) => `/blog?tag=${slug}`,
} as const
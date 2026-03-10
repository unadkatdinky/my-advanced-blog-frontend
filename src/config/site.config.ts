// ─────────────────────────────────────────────
// config/site.config.ts
// Single source of truth for site-wide metadata
// ─────────────────────────────────────────────

export const siteConfig = {
    name: 'Inkwell',
    tagline: 'Where developers write what matters.',
    description: 'An advanced blog platform for developers, designers, and thinkers. Deep dives, real code, and honest takes.',
    url: 'https://inkwell.dev',
    ogImage: 'https://inkwell.dev/og.png',
    author: {
        name: 'Aryan Mehta',
        twitter: '@aryanmehta',
    },
    links: {
        github: 'https://github.com/aryanmehta/inkwell',
        twitter: 'https://twitter.com/inkwelldev',
    },
    // Navigation items shown in the Navbar
    navLinks: [
        { label: 'Blog', href: '/blog' },
        { label: 'Topics', href: '/blog#categories' },
        { label: 'Authors', href: '/authors' },
    ],
    // Footer column links
    footerLinks: {
        product: [
            { label: 'Home', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: 'Write', href: '/blog/create' },
        ],
        company: [
            { label: 'About', href: '/about' },
            { label: 'GitHub', href: 'https://github.com' },
        ],
        legal: [
            { label: 'Privacy', href: '/privacy' },
            { label: 'Terms', href: '/terms' },
        ],
    },
} as const
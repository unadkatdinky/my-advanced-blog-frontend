// ─────────────────────────────────────────────
// data/categories.ts  —  mock category data
// ─────────────────────────────────────────────

import type { Category } from '@/types'

export const MOCK_CATEGORIES: Category[] = [
    {
        id: 'cat-1',
        name: 'Web Development',
        slug: 'web-development',
        icon: 'Globe',
        color: '#6c8cff',
        description: 'Frontend, backend, APIs, and everything in between.',
        postsCount: 42,
    },
    {
        id: 'cat-2',
        name: 'System Design',
        slug: 'system-design',
        icon: 'Network',
        color: '#00e5a0',
        description: 'Scalable architectures, distributed systems, and design patterns.',
        postsCount: 28,
    },
    {
        id: 'cat-3',
        name: 'DevOps & Cloud',
        slug: 'devops-cloud',
        icon: 'Cloud',
        color: '#ffb547',
        description: 'CI/CD, Docker, Kubernetes, AWS, and infrastructure as code.',
        postsCount: 35,
    },
    {
        id: 'cat-4',
        name: 'UI / UX Design',
        slug: 'ui-ux-design',
        icon: 'Paintbrush',
        color: '#ff6584',
        description: 'Design systems, accessibility, Figma, and beautiful interfaces.',
        postsCount: 22,
    },
    {
        id: 'cat-5',
        name: 'Go Language',
        slug: 'go-language',
        icon: 'Cpu',
        color: '#00bcd4',
        description: 'Go programming, concurrency, REST APIs, and idiomatic patterns.',
        postsCount: 19,
    },
    {
        id: 'cat-6',
        name: 'Career & Growth',
        slug: 'career-growth',
        icon: 'TrendingUp',
        color: '#c792ea',
        description: 'Developer career advice, productivity, and personal growth.',
        postsCount: 16,
    },
    {
        id: 'cat-7',
        name: 'Open Source',
        slug: 'open-source',
        icon: 'Github',
        color: '#a5d6a7',
        description: 'Contributing to open source, maintaining projects, and community.',
        postsCount: 11,
    },
]